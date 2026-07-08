import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getAnecdotes,
  createAnecdote,
  updateAnecdote,
} from '../requests'

export const useAnecdotes = () => {
  const queryClient = useQueryClient()

  // Fetch anecdotes
  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: getAnecdotes,
    retry: false,
  })

  // Create anecdote
  const newAnecdoteMutation = useMutation({
    mutationFn: createAnecdote,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['anecdotes'],
      })
    },
  })

  // Vote anecdote
  const voteAnecdoteMutation = useMutation({
    mutationFn: updateAnecdote,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['anecdotes'],
      })
    },
  })

  const voteAnecdote = (anecdote) => {
    voteAnecdoteMutation.mutate({
      ...anecdote,
      votes: anecdote.votes + 1,
    })
  }

  const create = (content) => {
    newAnecdoteMutation.mutate(content)
  }

  return {
    anecdotes: result.data,
    isPending: result.isPending,
    isError: result.isError,
    createAnecdote: create,
    voteAnecdote,
  }
}