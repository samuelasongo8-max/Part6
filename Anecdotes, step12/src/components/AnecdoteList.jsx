import { useFilteredAnecdotes, useVote, useDelete } from '../store'
import React from 'react'
const AnecdoteList = () => {
  const anecdotes = useFilteredAnecdotes()
  const vote = useVote()
  const deleteAnecdote = useDelete()

  const sortedAnecdotes = [...anecdotes].sort(
    (a, b) => b.votes - a.votes
  )

  return (
    <div>
      {sortedAnecdotes.map(anecdote => (
        <div key={anecdote.id} className="anecdote-item">

          <p>{anecdote.content}</p>

          <p>
            has {anecdote.votes} votes
          </p>

          <button onClick={() => vote(anecdote.id)}>
            vote
          </button>

          {anecdote.votes === 0 && (
            <button onClick={() => deleteAnecdote(anecdote.id)}>
              delete
            </button>
          )}

        </div>
      ))}
    </div>
  )
}

export default AnecdoteList