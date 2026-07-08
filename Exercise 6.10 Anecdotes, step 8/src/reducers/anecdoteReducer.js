import { createSlice } from '@reduxjs/toolkit'
import anecdotes from '../anecdotes'

const initialState = anecdotes.map((content, index) => ({
  content,
  id: index + 1,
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
        id: state.length + 1,
        votes: 0,
      })
    },
  },
})

export const { voteAnecdote, createAnecdote } = anecdoteSlice.actions

export default anecdoteSlice.reducer