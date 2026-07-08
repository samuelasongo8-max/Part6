import { create } from 'zustand'

const initialAnecdotes = [
  {
    id: 1,
    content: 'If it hurts, do it more often',
    votes: 7,
  },
  {
    id: 2,
    content:
      'The first 90 percent of the code accounts for the first 90 percent of the development time... The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    votes: 4,
  },
  {
    id: 3,
    content: 'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    votes: 2,
  },
  {
    id: 4,
    content: 'Adding manpower to a late software project makes it later!',
    votes: 1,
  },
  {
    id: 5,
    content: 'Premature optimization is the root of all evil.',
    votes: 0,
  },
  {
    id: 6,
    content:
      'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    votes: 0,
  },
]

const useAnecdoteStore = create(set => ({
  anecdotes: initialAnecdotes,
  filter: '',

  vote: id =>
    set(state => ({
      anecdotes: state.anecdotes.map(anecdote =>
        anecdote.id === id
          ? { ...anecdote, votes: anecdote.votes + 1 }
          : anecdote
      ),
    })),

  create: content =>
    set(state => ({
      anecdotes: state.anecdotes.concat({ id: Date.now(), content, votes: 0 }),
    })),

  setFilter: value => set({ filter: value }),
}))

export const useAnecdotes = () => useAnecdoteStore(state => state.anecdotes)
export const useFilter = () => useAnecdoteStore(state => state.filter)
export const useVote = () => useAnecdoteStore(state => state.vote)
export const useCreate = () => useAnecdoteStore(state => state.create)
export const useSetFilter = () => useAnecdoteStore(state => state.setFilter)

export const useFilteredAnecdotes = () => {
  const anecdotes = useAnecdoteStore(state => state.anecdotes)
  const filter = useAnecdoteStore(state => state.filter)
  if (!filter) return anecdotes
  const f = filter.toLowerCase()
  return anecdotes.filter(a => a.content.toLowerCase().includes(f))
}
