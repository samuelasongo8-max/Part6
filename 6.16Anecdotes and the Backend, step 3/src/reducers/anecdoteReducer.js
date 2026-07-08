import { createSlice } from '@reduxjs/toolkit'
import anecdoteService from '../services/anecdotes'

const anecdoteSlice = createSlice({
  name: 'anecdotes',
  initialState: [],
  reducers: {
    setAnecdotes(state, action) {
      return action.payload
    },

    voteAnecdote(state, action) {
      const id = action.payload

      const anecdote = state.find(a => a.id === id)

      if (anecdote) {
        anecdote.votes += 1
      }
    },

    createAnecdote(state, action) {
      state.push(action.payload)
    },
  },
})

const { setAnecdotes } = anecdoteSlice.actions

export const initializeAnecdotes = () => {
  return async dispatch => {
    const anecdotes = await anecdoteService.getAll()
    dispatch(setAnecdotes(anecdotes))
  }
}

export const { voteAnecdote, createAnecdote } = anecdoteSlice.actions

export default anecdoteSlice.reducer