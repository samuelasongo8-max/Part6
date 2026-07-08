import Button from './components/Button'
import Statistics from './components/Statistics'
import { useIncreaseGood, useIncreaseNeutral, useIncreaseBad } from './store'

const App = () => {
  const increaseGood = useIncreaseGood()
  const increaseNeutral = useIncreaseNeutral()
  const increaseBad = useIncreaseBad()

  return (
    <div className="app-container">
      <h1>give feedback</h1>
      <div className="button-row">
        <Button handleClick={increaseGood} text="good" />
        <Button handleClick={increaseNeutral} text="neutral" />
        <Button handleClick={increaseBad} text="bad" />
      </div>
      <h1>statistics</h1>
      <Statistics />
    </div>
  )
}

export default App
