import { useEffect } from 'react'
import Filter from './components/Filter'
import AnecdoteList from './components/AnecdoteList'
import AnecdoteForm from './components/AnecdoteForm'
import { useInitialize } from './store'

const App = () => {
  const initialize = useInitialize()

  useEffect(() => {
    initialize()
  }, [initialize])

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
