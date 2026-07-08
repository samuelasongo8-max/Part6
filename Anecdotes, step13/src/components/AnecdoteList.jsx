import React from 'react'
import { useFilteredAnecdotes, useVote, useDelete } from '../store'

const AnecdoteList = () => {
  const anecdotes = useFilteredAnecdotes()
  const vote = useVote()
  const deleteAnecdote = useDelete()

  return (
    <div>
      {anecdotes.map(anecdote => (
        <div key={anecdote.id} className="anecdote-item">
          <p>{anecdote.content}</p>
          <p>has {anecdote.votes} votes</p>
          <button onClick={() => vote(anecdote.id)}>vote</button>
          {anecdote.votes === 0 && (
            <button onClick={() => deleteAnecdote(anecdote.id)}>delete</button>
          )}
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList
