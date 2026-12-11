import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)
  const [authError, setAuthError] = useState('')
  const mounted = useRef(true)
  const verificationId = useRef(0)

  const checkAdmin = async (currentUser) => {
    const requestId = ++verificationId.current
    if (!currentUser || !supabase) {
      setIsAdmin(false)
      return false
    }

    try {
      const { data, error } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', currentUser.id)
        .maybeSingle()

      if (error) throw error
      const authorized = Boolean(data)
      if (mounted.current && requestId === verificationId.current) {
        setIsAdmin(authorized)
        setAuthError('')
      }
      return authorized
    } catch (error) {
      if (mounted.current && requestId === verificationId.current) {
        setIsAdmin(false)
        setAuthError(error.message || 'Administrator verification failed.')
      }
      return false
    }
  }

  useEffect(() => {
    mounted.current = true
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false)
      return () => { mounted.current = false }
    }

    let subscription
    const initialise = async () => {
      try {
        const { data, error } = await supabase.auth.getSession()
        if (error) throw error
        if (!mounted.current) return
        const currentUser = data.session?.user ?? null
        setUser(currentUser)
        await checkAdmin(currentUser)
      } catch (error) {
        if (mounted.current) {
          setUser(null)
          setIsAdmin(false)
          setAuthError(error.message || 'Unable to initialise authentication.')
        }
      } finally {
        if (mounted.current) setLoading(false)
      }
    }

    initialise()
    const result = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted.current) return
      const currentUser = session?.user ?? null
      setUser(currentUser)
      if (!currentUser) {
        verificationId.current += 1
        setIsAdmin(false)
        setAuthError('')
      } else if (['SIGNED_IN', 'TOKEN_REFRESHED', 'USER_UPDATED'].includes(event)) {
        setTimeout(() => mounted.current && checkAdmin(currentUser), 0)
      }
    })
    subscription = result.data.subscription

    return () => {
      mounted.current = false
      verificationId.current += 1
      subscription?.unsubscribe()
    }
  }, [])

  const login = async (email, password) => {
    if (!supabase) return { success: false, error: 'The Supabase backend is not configured. Add the environment variables from .env.example first.' }
    setAuthError('')
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) return { success: false, error: error.message }
      const authorized = await checkAdmin(data.user)
      if (!authorized) {
        await supabase.auth.signOut()
        return { success: false, error: 'This account is not authorised to access the admin dashboard.' }
      }
      setUser(data.user)
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message || 'Unable to sign in.' }
    }
  }

  const logout = async () => {
    if (!supabase) return { success: false, error: 'Supabase is not configured.' }
    const { error } = await supabase.auth.signOut()
    if (error) return { success: false, error: error.message }
    setUser(null)
    setIsAdmin(false)
    setAuthError('')
    return { success: true }
  }

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, authError, login, logout, checkAdmin }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
