// stores/notifications.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { supabase } from '@/lib/supabase'

export const useNotificationsStore = defineStore('notifications', () => {
  const unread = ref(0)
  const notifications = ref([])

  const subscribeToProposals = () => {
    supabase
      .channel('proposals-channel')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'proposals' },
        (payload) => {
          unread.value++
          notifications.value.unshift({
            id: payload.new.id,
            message: `Nouvelle proposition: ${payload.new.make} ${payload.new.model} ${payload.new.year}`,
            time: new Date(),
            read: false
          })
        }
      )
      .subscribe()
  }

  const markAllRead = () => {
    unread.value = 0
    notifications.value.forEach(n => n.read = true)
  }

  return { unread, notifications, subscribeToProposals, markAllRead }
})
