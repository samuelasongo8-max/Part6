import anecdotes from '../anecdotes'

const initialState = anecdotes.map((anecdote, index) => ({
  content: anecdote,
  id: index + 1,
  votes: 0,
}))

const anecdoteReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'VOTE': {
      const id = action.payload.id

      return state.map(anecdote =>
        anecdote.id === id
          ? { ...anecdote, votes: anecdote.votes + 1 }
          : anecdote
      )
    }

    case 'NEW_ANECDOTE': {
      const newAnecdote = {
        content: action.payload.content,
        votes: 0,
        id: state.length + 1,
      }

      return [...state, newAnecdote]
    }

    default:
      return state
  }
}

export const voteAnecdote = (id) => {
  return {
    type: 'VOTE',
    payload: {
      id,
    },
  }
}

export const createAnecdote = (content) => {
  return {
    type: 'NEW_ANECDOTE',
    payload: {
      content,
    },
  }
}

export default anecdoteReducer