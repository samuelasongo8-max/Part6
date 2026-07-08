import { useAnecdotes, useVoteAnecdote } from './store'
import Anecdote from './components/Anecdote'

const App = () => {
  const anecdotes = useAnecdotes()
  const voteAnecdote = useVoteAnecdote()

  return (
    <div className="app-container">
      <h1>Anecdotes</h1>
      {anecdotes.map(anecdote => (
        <Anecdote key={anecdote.id} anecdote={anecdote} onVote={voteAnecdote} />
      ))}
      <div className="create-new">
        <button disabled>create</button>
      </div>
    </div>
  )
}

export default App
