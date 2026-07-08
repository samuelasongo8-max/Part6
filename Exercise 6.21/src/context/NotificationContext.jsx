import { createContext, useContext, useReducer } from 'react'

const NotificationContext = createContext()
const NotificationDispatchContext = createContext()

const notificationReducer = (state, action) => {
  switch (action.type) {
    case 'SET':
      return action.payload

    case 'CLEAR':
      return ''

    default:
      return state
  }
}


export const NotificationContextProvider = ({ children }) => {
  const [notification, dispatch] = useReducer(
    notificationReducer,
    ''
  )

  return (
    <NotificationContext.Provider value={notification}>
      <NotificationDispatchContext.Provider value={dispatch}>
        {children}
      </NotificationDispatchContext.Provider>
    </NotificationContext.Provider>
  )
}


export const useNotificationValue = () => {
  return useContext(NotificationContext)
}


export const useNotificationDispatch = () => {
  return useContext(NotificationDispatchContext)
}