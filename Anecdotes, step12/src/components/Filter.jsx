import { useSetFilter } from '../store'
import React from 'react'
const Filter = () => {
  const setFilter = useSetFilter()

  const handleChange = event => {
    setFilter(event.target.value)
  }

  const style = {
    marginBottom: 10,
  }

  return (
    <div style={style}>
      filter <input onChange={handleChange} />
    </div>
  )
}

export default Filter
