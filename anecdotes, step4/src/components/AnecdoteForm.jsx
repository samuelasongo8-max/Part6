import { useCreate } from '../store'

const AnecdoteForm = () => {
  const create = useCreate()

  const handleSubmit = e => {
    e.preventDefault()
    const content = e.target.anecdote.value.trim()
    if (!content) return
    create(content)
    e.target.anecdote.value = ''
  }

  return (
    <div className="create-new">
      <h3>create new</h3>
      <form onSubmit={handleSubmit}>
        <input name="anecdote" />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm
