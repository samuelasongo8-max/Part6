import { useFilteredAnecdotes, useVote } from '../store'

const AnecdoteList = () => {
  const anecdotes = useFilteredAnecdotes()
  const vote = useVote()

  return (
    <div>
      {anecdotes.map(anecdote => (
        <div key={anecdote.id} className="anecdote-item">
          <p>{anecdote.content}</p>
          <p>has {anecdote.votes} votes</p>
          <button onClick={() => vote(anecdote.id)}>vote</button>
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList
