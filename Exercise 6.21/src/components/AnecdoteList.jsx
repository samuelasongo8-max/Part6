const AnecdoteList = ({ anecdotes, voteAnecdote }) => {
  return (
    <div>
      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>

          <div>
            has {anecdote.votes} votes
          </div>

          <button onClick={() => voteAnecdote(anecdote)}>
            vote
          </button>

          <br />
          <br />
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList