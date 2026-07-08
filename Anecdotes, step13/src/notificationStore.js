import { create } from 'zustand'

const useNotificationStore = create(set => ({
  notification: '',

  setNotification: message => {
    set(() => ({ notification: message }))
  },

  clearNotification: () => {
    set(() => ({ notification: '' }))
  },
}))

export const useNotification = () => useNotificationStore(state => state.notification)
export const useSetNotification = () => useNotificationStore(state => state.setNotification)
export const useClearNotification = () => useNotificationStore(state => state.clearNotification)

export default useNotificationStore
