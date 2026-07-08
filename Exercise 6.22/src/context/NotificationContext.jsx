import { 
  createContext, 
  useContext, 
  useReducer 
} from 'react'


const NotificationValueContext = createContext()

const NotificationDispatchContext = createContext()



const notificationReducer = (state, action) => {

  switch(action.type) {

    case 'SET':
      return action.payload

    case 'CLEAR':
      return ''

    default:
      return state
  }

}



export const NotificationContextProvider = ({ children }) => {

  const [
    notification,
    dispatch
  ] = useReducer(
    notificationReducer,
    ''
  )


  return (
    <NotificationValueContext.Provider value={notification}>

      <NotificationDispatchContext.Provider value={dispatch}>

        {children}

      </NotificationDispatchContext.Provider>

    </NotificationValueContext.Provider>
  )

}




// Used by Notification.jsx to read the message
export const useNotificationValue = () => {

  return useContext(NotificationValueContext)

}





// New custom hook for Exercise 6.22
export const useNotify = () => {

  const dispatch = useContext(NotificationDispatchContext)


  const notify = (message) => {


    dispatch({

      type: 'SET',

      payload: message

    })


    setTimeout(() => {


      dispatch({

        type: 'CLEAR'

      })


    }, 5000)

  }


  return notify

}