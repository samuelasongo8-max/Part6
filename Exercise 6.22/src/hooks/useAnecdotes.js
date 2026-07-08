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


import { useNotify } from '../context/NotificationContext'



export const useAnecdotes = () => {


  const queryClient = useQueryClient()

  const notify = useNotify()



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


      notify(
        `You created '${newAnecdote.content}'`
      )

    },


    // Exercise 6.21 error handling
    onError: () => {


      notify(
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


      notify(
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