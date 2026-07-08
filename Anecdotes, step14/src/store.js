import { create } from 'zustand'
import requests from './requests'
import notificationStore from './notificationStore'

const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filter: '',

  initialize: async () => {
    const notes = await requests.getAll()
    set(() => ({ anecdotes: notes }))
  },

  create: async content => {
    const newAnecdote = await requests.createNew(content)
    set(state => ({ anecdotes: state.anecdotes.concat(newAnecdote) }))
    notificationStore.getState().setNotification(`You created '${content}'`)
    setTimeout(() => notificationStore.getState().clearNotification(), 5000)
  },

  vote: async id => {
    const note = get().anecdotes.find(a => a.id === id)
    const updated = await requests.update(id, { ...note, votes: note.votes + 1 })
    set(state => ({ anecdotes: state.anecdotes.map(a => (a.id === id ? updated : a)) }))
    notificationStore.getState().setNotification(`You voted '${updated.content}'`)
    setTimeout(() => notificationStore.getState().clearNotification(), 5000)
  },

  delete: async id => {
    await requests.remove(id)
    set(state => ({ anecdotes: state.anecdotes.filter(a => a.id !== id) }))
    notificationStore.getState().setNotification('Anecdote deleted')
    setTimeout(() => notificationStore.getState().clearNotification(), 5000)
  },

  setFilter: value => set(() => ({ filter: value })),
}))

export const useAnecdotes = () => useAnecdoteStore(state => state.anecdotes)
export const useFilter = () => useAnecdoteStore(state => state.filter)
export const useInitialize = () => useAnecdoteStore(state => state.initialize)
export const useCreate = () => useAnecdoteStore(state => state.create)
export const useVote = () => useAnecdoteStore(state => state.vote)
export const useDelete = () => useAnecdoteStore(state => state.delete)
export const useSetFilter = () => useAnecdoteStore(state => state.setFilter)

export const useFilteredAnecdotes = () => {
  const anecdotes = useAnecdoteStore(state => state.anecdotes)
  const filter = useAnecdoteStore(state => state.filter)
  if (!filter) return anecdotes
  const f = filter.toLowerCase()
  return anecdotes.filter(a => a.content.toLowerCase().includes(f))
}

export default useAnecdoteStore
