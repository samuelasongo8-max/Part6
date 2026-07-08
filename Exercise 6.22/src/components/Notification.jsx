import { useNotificationValue } from '../context/NotificationContext'


const Notification = () => {


  const notification = useNotificationValue()



  if (!notification) {

    return null

  }



  const style = {

    border: 'solid',

    padding: 10,

    borderWidth: 1,

    marginBottom: 10,

    color: 'green',

    background: '#f5f5f5',

  }



  return (

    <div style={style}>

      {notification}

    </div>

  )

}


export default Notification