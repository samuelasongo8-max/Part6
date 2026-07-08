import Filter from './components/Filter'
import AnecdoteList from './components/AnecdoteList'
import AnecdoteForm from './components/AnecdoteForm'

const App = () => {
  return (
    <div className="app-container">
      <Filter />

      <h2>Anecdotes</h2>

      <AnecdoteList />

      <AnecdoteForm />
    </div>
  )
}

export default App
