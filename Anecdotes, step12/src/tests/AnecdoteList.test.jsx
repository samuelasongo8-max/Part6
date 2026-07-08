import { render, screen } from '@testing-library/react'
import { describe, test, expect } from 'vitest'
import AnecdoteList from '../components/AnecdoteList'
import useAnecdoteStore from '../store'


describe('AnecdoteList', () => {

  test('anecdotes are sorted by votes', () => {

    useAnecdoteStore.setState({
      anecdotes: [
        {
          id: 1,
          content: 'Anecdote with 5 votes',
          votes: 5
        },
        {
          id: 2,
          content: 'Anecdote with 10 votes',
          votes: 10
        },
        {
          id: 3,
          content: 'Anecdote with 2 votes',
          votes: 2
        }
      ],
      filter: ''
    })


    render(<AnecdoteList />)


    const anecdotes = screen.getAllByText(
      /Anecdote with/
    )


    expect(anecdotes[0])
      .toHaveTextContent('Anecdote with 10 votes')

    expect(anecdotes[1])
      .toHaveTextContent('Anecdote with 5 votes')

    expect(anecdotes[2])
      .toHaveTextContent('Anecdote with 2 votes')
  })

})