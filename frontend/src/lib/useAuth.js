import { create } from 'zustand'

export const useAuth = create((set) => ({
  // --- STATE ---
  user: null,
  token: null,

  // --- ACTIONS ---
  login: ({ user, token }) =>
    set(() => {
      if (typeof window !== 'undefined' && token) {
        localStorage.setItem('token', token)
      }
      return { user, token }
    }),

  logout: () =>
    set(() => {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token')
      }
      return { user: null, token: null }
    }),
}))
