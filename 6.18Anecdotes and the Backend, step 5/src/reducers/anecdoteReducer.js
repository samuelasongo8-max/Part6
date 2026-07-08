import { createSlice } from '@reduxjs/toolkit'
import anecdoteService from '../services/anecdotes'

const anecdoteSlice = createSlice({
  name: 'anecdotes',
  initialState: [],
  reducers: {
    setAnecdotes(state, action) {
      return action.payload
    },

    appendAnecdote(state, action) {
      state.push(action.payload)
    },

    replaceAnecdote(state, action) {
      const updatedAnecdote = action.payload

      return state.map(anecdote =>
        anecdote.id === updatedAnecdote.id
          ? updatedAnecdote
          : anecdote
      )
    },
  },
})

const {
  setAnecdotes,
  appendAnecdote,
  replaceAnecdote,
} = anecdoteSlice.actions

// Initialize anecdotes from the backend
export const initializeAnecdotes = () => {
  return async (dispatch) => {
    const anecdotes = await anecdoteService.getAll()
    dispatch(setAnecdotes(anecdotes))
  }
}

// Create a new anecdote
export const createAnecdote = (content) => {
  return async (dispatch) => {
    const newAnecdote = await anecdoteService.createNew(content)
    dispatch(appendAnecdote(newAnecdote))
  }
}

// Vote for an anecdote
export const voteAnecdote = (anecdote) => {
  return async (dispatch) => {
    const updatedAnecdote = {
      ...anecdote,
      votes: anecdote.votes + 1,
    }

    const returnedAnecdote = await anecdoteService.update(updatedAnecdote)

    dispatch(replaceAnecdote(returnedAnecdote))
  }
}

export default anecdoteSlice.reducer