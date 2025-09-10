import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

interface Note {
  note_id: string
  note_title: string
  note_content: string
  created_on: string
  last_update: string
  user_id: string
}

interface NotesState {
  notes: Note[]
  currentNote: Note | null
  isLoading: boolean
  error: string | null
}

const initialState: NotesState = {
  notes: [],
  currentNote: null,
  isLoading: false,
  error: null,
}

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('token')
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
}

// Async thunks
export const fetchNotes = createAsyncThunk(
  'notes/fetchNotes',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/notes`, getAuthHeaders())
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch notes')
    }
  }
)

export const createNote = createAsyncThunk(
  'notes/createNote',
  async (noteData: { note_title: string; note_content: string }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/notes`, noteData, getAuthHeaders())
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to create note')
    }
  }
)

export const updateNote = createAsyncThunk(
  'notes/updateNote',
  async ({ noteId, noteData }: { noteId: string; noteData: { note_title?: string; note_content?: string } }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_URL}/notes/${noteId}`, noteData, getAuthHeaders())
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to update note')
    }
  }
)

export const deleteNote = createAsyncThunk(
  'notes/deleteNote',
  async (noteId: string, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/notes/${noteId}`, getAuthHeaders())
      return noteId
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to delete note')
    }
  }
)

export const fetchNote = createAsyncThunk(
  'notes/fetchNote',
  async (noteId: string, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/notes/${noteId}`, getAuthHeaders())
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch note')
    }
  }
)

const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    setCurrentNote: (state, action: PayloadAction<Note | null>) => {
      state.currentNote = action.payload
    },
    clearCurrentNote: (state) => {
      state.currentNote = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch notes
      .addCase(fetchNotes.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchNotes.fulfilled, (state, action) => {
        state.isLoading = false
        state.notes = action.payload
        state.error = null
      })
      .addCase(fetchNotes.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Create note
      .addCase(createNote.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(createNote.fulfilled, (state, action) => {
        state.isLoading = false
        state.notes.unshift(action.payload)
        state.error = null
      })
      .addCase(createNote.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Update note
      .addCase(updateNote.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(updateNote.fulfilled, (state, action) => {
        state.isLoading = false
        const index = state.notes.findIndex(note => note.note_id === action.payload.note_id)
        if (index !== -1) {
          state.notes[index] = action.payload
        }
        if (state.currentNote?.note_id === action.payload.note_id) {
          state.currentNote = action.payload
        }
        state.error = null
      })
      .addCase(updateNote.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Delete note
      .addCase(deleteNote.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(deleteNote.fulfilled, (state, action) => {
        state.isLoading = false
        state.notes = state.notes.filter(note => note.note_id !== action.payload)
        if (state.currentNote?.note_id === action.payload) {
          state.currentNote = null
        }
        state.error = null
      })
      .addCase(deleteNote.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Fetch single note
      .addCase(fetchNote.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchNote.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentNote = action.payload
        state.error = null
      })
      .addCase(fetchNote.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
  },
})

export const { clearError, setCurrentNote, clearCurrentNote } = notesSlice.actions
export default notesSlice.reducer
