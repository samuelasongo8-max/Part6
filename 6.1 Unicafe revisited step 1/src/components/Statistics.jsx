import StatisticLine from './StatisticLine'
import { useGood, useNeutral, useBad } from '../store'

const Statistics = () => {
  const good = useGood()
  const neutral = useNeutral()
  const bad = useBad()
  const all = good + neutral + bad

  if (all === 0) {
    return <p>No feedback given</p>
  }

  const average = ((good - bad) / all).toFixed(1)
  const positive = ((good / all) * 100).toFixed(1)

  return (
    <table className="statistics-table">
      <tbody>
        <StatisticLine text="good" value={good} />
        <StatisticLine text="neutral" value={neutral} />
        <StatisticLine text="bad" value={bad} />
        <StatisticLine text="all" value={all} />
        <StatisticLine text="average" value={average} />
        <StatisticLine text="positive" value={`${positive} %`} />
      </tbody>
    </table>
  )
}

export default Statistics
