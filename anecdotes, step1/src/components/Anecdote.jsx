const Anecdote = ({ anecdote, onVote }) => {
  return (
    <div className="anecdote-item">
      <p>{anecdote.content}</p>
      <p>has {anecdote.votes} votes</p>
      <button onClick={() => onVote(anecdote.id)}>vote</button>
    </div>
  )
}

export default Anecdote
