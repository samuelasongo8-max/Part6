import { describe, it, expect, vi, beforeEach } from 'vitest'
import useAnecdoteStore from '../src/store'

const initialAnecdotes = [
  { id: 1, content: 'Test anecdote', votes: 0 },
  { id: 2, content: 'Another anecdote', votes: 5 },
]

describe('Anecdote store', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(initialAnecdotes),
      })
    )
  })

  it('initializes state with anecdotes from backend', async () => {
    const store = useAnecdoteStore
    await store.getState().initialize()

    expect(store.getState().anecdotes).toEqual(initialAnecdotes)
    expect(global.fetch).toHaveBeenCalledWith('http://localhost:3001/anecdotes')
  })
})
