'use client'

import { useRouter } from 'next/navigation'
import { useAppDispatch } from '../store/hooks'
import { deleteNote } from '../store/slices/notesSlice'
import { motion } from 'framer-motion'

interface Note {
  note_id: string
  note_title: string
  note_content: string
  created_on: string
  last_update: string
  user_id: string
}

interface NotesGridProps {
  notes: Note[]
}

export default function NotesGrid({ notes }: NotesGridProps) {
  const router = useRouter()
  const dispatch = useAppDispatch()

  const handleNoteClick = (noteId: string) => {
    router.push(`/notes/${noteId}`)
  }

  const handleDeleteNote = (e: React.MouseEvent, noteId: string) => {
    e.stopPropagation()
    if (confirm('Are you sure you want to delete this note?')) {
      dispatch(deleteNote(noteId))
    }
  }

  const truncateContent = (content: string, maxLength: number = 150) => {
    const textContent = content.replace(/<[^>]*>/g, '')
    return textContent.length > maxLength 
      ? textContent.substring(0, maxLength) + '...' 
      : textContent
  }

  if (notes.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">📝</div>
        <h3 className="text-xl font-medium text-gray-600 mb-2">No notes yet</h3>
        <p className="text-gray-500 mb-6">Create your first note to get started</p>
        <button
          onClick={() => router.push('/notes/new')}
          className="btn-primary"
        >
          Create Note
        </button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {notes.map((note, index) => (
        <motion.div
          key={note.note_id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="note-card"
          onClick={() => handleNoteClick(note.note_id)}
        >
          <div className="flex justify-between items-start mb-3">
            <h3 className="font-semibold text-gray-900 truncate flex-1">
              {note.note_title}
            </h3>
            <button
              onClick={(e) => handleDeleteNote(e, note.note_id)}
              className="text-gray-400 hover:text-red-500 ml-2 p-1"
            >
              ✕
            </button>
          </div>
          
          <p className="text-gray-600 text-sm mb-4 line-clamp-3">
            {truncateContent(note.note_content)}
          </p>
          
          <div className="text-xs text-gray-400">
            {new Date(note.last_update).toLocaleDateString()}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
