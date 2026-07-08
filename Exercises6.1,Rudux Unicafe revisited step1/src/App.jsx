import Button from './components/Button'
import Statistics from './components/Statistics'
import { useDispatch } from 'react-redux'

const App = () => {
  const dispatch = useDispatch()

  return (
    <div className="app-container">
      <h1>give feedback</h1>

      <div className="button-row">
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

        <Button
          handleClick={() => dispatch({ type: 'RESET' })}
          text="reset"
        />
      </div>

      <h1>statistics</h1>

      <Statistics />
    </div>
  )
}

export default App