import { useAnecdotes, useVoteAnecdote, useAddAnecdote } from './store'
import Anecdote from './components/Anecdote'

const App = () => {
  const anecdotes = useAnecdotes()
  const voteAnecdote = useVoteAnecdote()
  const addAnecdote = useAddAnecdote()

  const handleCreate = e => {
    e.preventDefault()
    const content = e.target.anecdote.value.trim()
    if (!content) return
    addAnecdote(content)
    e.target.anecdote.value = ''
  }

  return (
    <div className="app-container">
      <h1>Anecdotes</h1>
      {anecdotes.map(anecdote => (
        <Anecdote key={anecdote.id} anecdote={anecdote} onVote={voteAnecdote} />
      ))}
      <div className="create-new">
        <form onSubmit={handleCreate}>
          <input name="anecdote" />
          <button type="submit">create</button>
        </form>
      </div>
    </div>
  )
}

export default App
