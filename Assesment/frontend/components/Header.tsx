'use client'

import { useAppDispatch, useAppSelector } from '../store/hooks'
import { logoutUser } from '../store/slices/authSlice'
import { useRouter } from 'next/navigation'

export default function Header() {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const { user } = useAppSelector((state) => state.auth)

  const handleLogout = () => {
    dispatch(logoutUser())
    router.push('/signin')
  }

  const handleNewNote = () => {
    router.push('/notes/new')
  }

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-bold text-primary-600">Notes App</h1>
            {user && (
              <span className="text-gray-600">Welcome, {user.user_name}</span>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={handleNewNote}
              className="btn-primary"
            >
              New Note
            </button>
            <button
              onClick={handleLogout}
              className="btn-secondary"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
