import { useAnecdotes, useVote } from '../store'

const AnecdoteList = () => {
  const anecdotes = useAnecdotes()
  const vote = useVote()

  const sorted = anecdotes.toSorted((a, b) => b.votes - a.votes)

  return (
    <div>
      {sorted.map(anecdote => (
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
