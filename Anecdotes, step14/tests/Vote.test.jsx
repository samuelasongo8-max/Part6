import React from 'react'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import useAnecdoteStore from '../src/store'
import requests from '../src/requests'
import Filter from '../src/components/Filter'
import AnecdoteList from '../src/components/AnecdoteList'

const initialAnecdotes = [
  { id: 1, content: 'React is awesome', votes: 8 },
  { id: 2, content: 'JavaScript is powerful', votes: 5 },
  { id: 3, content: 'Learn Zustand', votes: 2 },
  { id: 4, content: 'React Hooks', votes: 1 },
]

describe('Voting behavior', () => {
  beforeEach(() => {
    useAnecdoteStore.setState({ anecdotes: initialAnecdotes, filter: '' })
    vi.spyOn(requests, 'update').mockResolvedValue({
      id: 1,
      content: 'React is awesome',
      votes: 9,
    })
  })

  it('increases the vote count by 1 when vote is clicked', async () => {
    render(
      <div>
        <Filter />
        <AnecdoteList />
      </div>
    )

    const anecdoteItem = screen.getByText('React is awesome').closest('.anecdote-item')
    const voteButton = within(anecdoteItem).getByText('vote')

    fireEvent.click(voteButton)

    expect(requests.update).toHaveBeenCalledWith(1, {
      id: 1,
      content: 'React is awesome',
      votes: 9,
    })

    expect(await screen.findByText('has 9 votes')).not.toBeNull()
  })
})
