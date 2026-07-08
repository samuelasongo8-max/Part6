import Button from './components/Button'
import Statistics from './components/Statistics'
import { useDispatch } from 'react-redux'

const App = () => {
  const dispatch = useDispatch()

  return (
    <div>
      <h1>give feedback</h1>

      <Button
        handleClick={() => dispatch({ type: 'GOOD' })}
        text="good"
      />

      <Button
        handleClick={() => dispatch({ type: 'OK' })}
        text="neutral"
      />

      <Button
        handleClick={() => dispatch({ type: 'BAD' })}
        text="bad"
      />

      <h1>statistics</h1>

      <Statistics />
    </div>
  )
}

export default App