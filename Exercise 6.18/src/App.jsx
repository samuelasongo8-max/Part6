import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getAnecdotes,
  createAnecdote,
  updateAnecdote,
} from './requests'

import AnecdoteList from './components/AnecdoteList'
import AnecdoteForm from './components/AnecdoteForm'

const App = () => {
  const queryClient = useQueryClient()

  // Fetch anecdotes
  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: getAnecdotes,
    retry: false,
  })

  // Create a new anecdote
  const newAnecdoteMutation = useMutation({
    mutationFn: createAnecdote,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['anecdotes'],
      })
    },
  })

  // Vote for an anecdote
  const voteAnecdoteMutation = useMutation({
    mutationFn: updateAnecdote,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['anecdotes'],
      })
    },
  })

  if (result.isPending) {
    return <div>loading data...</div>
  }

  if (result.isError) {
    return (
      <div>
        anecdote service not available due to problems in server
      </div>
    )
  }

  const voteAnecdote = (anecdote) => {
    voteAnecdoteMutation.mutate({
      ...anecdote,
      votes: anecdote.votes + 1,
    })
  }

  return (
    <div>
      <h2>Anecdotes</h2>

      <AnecdoteList
        anecdotes={result.data}
        voteAnecdote={voteAnecdote}
      />

      <AnecdoteForm
        createAnecdote={(content) =>
          newAnecdoteMutation.mutate(content)
        }
      />
    </div>
  )
}

export default App