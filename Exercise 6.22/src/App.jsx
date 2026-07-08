import AnecdoteList from './components/AnecdoteList'
import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import { useAnecdotes } from './hooks/useAnecdotes'


const App = () => {

  const {
    anecdotes,
    isPending,
    isError,
    createAnecdote,
    voteAnecdote,
  } = useAnecdotes()


  if (isPending) {
    return <div>loading data...</div>
  }


  if (isError) {
    return (
      <div>
        anecdote service not available due to problems in server
      </div>
    )
  }


  return (
    <div>

      <h2>Anecdotes</h2>

      <Notification />

      <AnecdoteList
        anecdotes={anecdotes}
        voteAnecdote={voteAnecdote}
      />


      <AnecdoteForm
        createAnecdote={createAnecdote}
      />

    </div>
  )
}


export default App