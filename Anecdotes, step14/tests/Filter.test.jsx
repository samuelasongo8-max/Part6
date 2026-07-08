import React from 'react'
import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import useAnecdoteStore from '../src/store'
import Filter from '../src/components/Filter'
import AnecdoteList from '../src/components/AnecdoteList'

const initialAnecdotes = [
  { id: 1, content: 'React is awesome', votes: 8 },
  { id: 2, content: 'JavaScript is powerful', votes: 5 },
  { id: 3, content: 'Learn Zustand', votes: 2 },
  { id: 4, content: 'React Hooks', votes: 1 },
]

describe('Filter behavior', () => {
  beforeEach(() => {
    useAnecdoteStore.setState({ anecdotes: initialAnecdotes, filter: '' })
  })

  it('passes a filtered anecdote list to AnecdoteList when filter is set', () => {
    render(
      <div>
        <Filter />
        <AnecdoteList />
      </div>
    )

    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: 'React' } })

    expect(screen.queryByText('React is awesome')).not.toBeNull()
    expect(screen.queryByText('React Hooks')).not.toBeNull()
    expect(screen.queryByText('JavaScript is powerful')).toBeNull()
    expect(screen.queryByText('Learn Zustand')).toBeNull()
  })
})
