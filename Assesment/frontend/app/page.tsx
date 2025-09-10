'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAppSelector, useAppDispatch } from '../store/hooks'
import { fetchNotes } from '../store/slices/notesSlice'
import { setCredentials } from '../store/slices/authSlice'
import NotesGrid from '../components/NotesGrid'
import Header from '../components/Header'
import LoadingSpinner from '../components/LoadingSpinner'

export default function HomePage() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { isAuthenticated, token } = useAppSelector((state) => state.auth)
  const { notes, isLoading } = useAppSelector((state) => state.notes)

  useEffect(() => {
    // Check for stored token on page load
    const storedToken = localStorage.getItem('token')
    if (storedToken) {
      dispatch(setCredentials({ token: storedToken }))
    } else if (!isAuthenticated) {
      router.push('/signin')
      return
    }
  }, [dispatch, isAuthenticated, router])

  useEffect(() => {
    // Fetch notes when authenticated
    if (isAuthenticated && token) {
      dispatch(fetchNotes())
    }
  }, [dispatch, isAuthenticated, token])

  if (!isAuthenticated) {
    return <LoadingSpinner />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Notes</h1>
          <p className="text-gray-600">Organize your thoughts and ideas</p>
        </div>
        
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <NotesGrid notes={notes} />
        )}
      </main>
    </div>
  )
}
