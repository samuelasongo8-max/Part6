import { 
  useQuery, 
  useMutation, 
  useQueryClient 
} from '@tanstack/react-query'


import {
  getAnecdotes,
  createAnecdote,
  updateAnecdote,
} from '../requests'


import { useNotificationDispatch } from '../context/NotificationContext'


export const useAnecdotes = () => {

  const queryClient = useQueryClient()

  const dispatch = useNotificationDispatch()



  const showNotification = (message) => {

    dispatch({
      type: 'SET',
      payload: message,
    })


    setTimeout(() => {

      dispatch({
        type: 'CLEAR',
      })

    }, 5000)

  }




  const result = useQuery({

    queryKey: ['anecdotes'],

    queryFn: getAnecdotes,

    retry: false,

  })





  const newAnecdoteMutation = useMutation({

    mutationFn: createAnecdote,


    onSuccess: (newAnecdote) => {


      queryClient.invalidateQueries({

        queryKey: ['anecdotes']

      })


      showNotification(
        `You created '${newAnecdote.content}'`
      )

    },


    // Exercise 6.21
    onError: () => {

      showNotification(
        'too short anecdote, must have length 5 or more'
      )

    }

  })






  const voteAnecdoteMutation = useMutation({

    mutationFn: updateAnecdote,


    onSuccess: (updatedAnecdote) => {


      queryClient.invalidateQueries({

        queryKey: ['anecdotes']

      })


      showNotification(
        `You voted '${updatedAnecdote.content}'`
      )

    }

  })





  const create = (content) => {

    newAnecdoteMutation.mutate(content)

  }





  const voteAnecdote = (anecdote) => {


    voteAnecdoteMutation.mutate({

      ...anecdote,

      votes: anecdote.votes + 1,

    })

  }




  return {

    anecdotes: result.data,

    isPending: result.isPending,

    isError: result.isError,

    createAnecdote: create,

    voteAnecdote,

  }

}