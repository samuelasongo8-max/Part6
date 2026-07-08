import { createSlice } from '@reduxjs/toolkit'
import anecdotes from '../anecdotes'

const generateId = () =>
  Number((Math.random() * 1000000).toFixed(0))

const initialState = anecdotes.map((content) => ({
  content,
  id: generateId(),
  votes: 0,
}))

const anecdoteSlice = createSlice({
  name: 'anecdotes',
  initialState,
  reducers: {
    voteAnecdote(state, action) {
      const id = action.payload

      const anecdote = state.find(a => a.id === id)

      if (anecdote) {
        anecdote.votes += 1
      }
    },

    createAnecdote(state, action) {
      state.push({
        content: action.payload,
        id: generateId(),
        votes: 0,
      })
    },
  },
})

export const { voteAnecdote, createAnecdote } = anecdoteSlice.actions

export default anecdoteSlice.reducer