import React, { useEffect } from 'react'
import Notification from './components/Notification'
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
      <h1>Anecdotes</h1>

      <Notification />

      <Filter />

      <AnecdoteList />

      <AnecdoteForm />
    </div>
  )
}

export default App