import React from 'react'
import { useNotification } from '../notificationStore'

const Notification = () => {
  const notification = useNotification()

  if (!notification) return null

  const style = {
    border: '1px solid #ccc',
    padding: 10,
    marginBottom: 20,
    backgroundColor: '#f4f4f4',
  }

  return <div style={style}>{notification}</div>
}

export default Notification
