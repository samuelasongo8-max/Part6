import { useSelector } from 'react-redux'

const Statistics = () => {
  const good = useSelector(state => state.good)
  const ok = useSelector(state => state.ok)
  const bad = useSelector(state => state.bad)

  return (
    <div>
      <div>good {good}</div>
      <div>neutral {ok}</div>
      <div>bad {bad}</div>
    </div>
  )
}

export default Statistics