'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { fetchNote, updateNote } from '../../../store/slices/notesSlice'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false })
import 'react-quill/dist/quill.snow.css'

export default function EditNotePage() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const dispatch = useAppDispatch()
  const router = useRouter()
  const params = useParams()
  const noteId = params.id as string
  const { currentNote, isLoading } = useAppSelector((state) => state.notes)

  useEffect(() => {
    if (noteId) {
      dispatch(fetchNote(noteId))
    }
  }, [dispatch, noteId])

  useEffect(() => {
    if (currentNote) {
      setTitle(currentNote.note_title)
      setContent(currentNote.note_content)
    }
  }, [currentNote])

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) {
      alert('Please fill in both title and content')
      return
    }

    const result = await dispatch(updateNote({
      noteId,
      noteData: {
        note_title: title,
        note_content: content
      }
    }))

    if (updateNote.fulfilled.match(result)) {
      setIsEditing(false)
    }
  }

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, false] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{'list': 'ordered'}, {'list': 'bullet'}, {'indent': '-1'}, {'indent': '+1'}],
      ['link', 'image'],
      ['clean']
    ],
  }

  if (!currentNote && !isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Note not found</h2>
          <button onClick={() => router.push('/')} className="btn-primary">
            Go back to notes
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <div className="mb-6 flex justify-between items-center">
            <div>
              <button
                onClick={() => router.back()}
                className="btn-secondary mb-4"
              >
                ← Back
              </button>
              <h1 className="text-3xl font-bold text-gray-900">
                {isEditing ? 'Edit Note' : 'View Note'}
              </h1>
            </div>
            <div className="space-x-2">
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="btn-primary"
                >
                  Edit
                </button>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setIsEditing(false)
                      if (currentNote) {
                        setTitle(currentNote.note_title)
                        setContent(currentNote.note_content)
                      }
                    }}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={isLoading}
                    className="btn-primary disabled:opacity-50"
                  >
                    {isLoading ? 'Saving...' : 'Save'}
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="card">
            {isEditing ? (
              <div className="space-y-6">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                    Note Title
                  </label>
                  <input
                    id="title"
                    type="text"
                    className="input-field"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Note Content
                  </label>
                  <ReactQuill
                    theme="snow"
                    value={content}
                    onChange={setContent}
                    modules={modules}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">{title}</h2>
                  <div className="text-sm text-gray-500 mb-6">
                    Created: {currentNote && new Date(currentNote.created_on).toLocaleString()}
                    {currentNote && currentNote.last_update !== currentNote.created_on && (
                      <span className="ml-4">
                        Last updated: {new Date(currentNote.last_update).toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>

                <div 
                  className="prose max-w-none"
                  dangerouslySetInnerHTML={{ __html: content }}
                />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
