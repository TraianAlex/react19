/**
 * Note Dashboard API - Multiple async functions for parallel loading
 * Demonstrates EXAMPLE 3: Multiple Async Resources (Parallel Loading)
 */

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  category: string;
}

export interface NoteComment {
  id: string;
  noteId: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface NoteStats {
  noteId: string;
  views: number;
  likes: number;
  shares: number;
}

export interface RelatedNote {
  id: string;
  title: string;
  category: string;
}

const API_BASE_URL = `${import.meta.env.VITE_CF_API_URL}/api`;

/**
 * Fetch a single note by ID
 */
export async function fetchNote(id: string): Promise<Note> {
  const response = await fetch(`${API_BASE_URL}/notes/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch note with id: ${id}`);
  }
  const data = await response.json();
  return data;
}

/**
 * Fetch comments for a note
 */
export async function fetchNoteComments(
  noteId: string
): Promise<NoteComment[]> {
  const response = await fetch(`${API_BASE_URL}/notes/${noteId}/comments`);
  if (!response.ok) {
    throw new Error(`Failed to fetch comments for note ${noteId}`);
  }
  const data = await response.json();
  return Array.isArray(data) ? data : [];
}

/**
 * Fetch statistics for a note
 */
export async function fetchNoteStats(noteId: string): Promise<NoteStats> {
  const response = await fetch(`${API_BASE_URL}/notes/${noteId}/stats`);
  if (!response.ok) {
    throw new Error(`Failed to fetch stats for note ${noteId}`);
  }
  return response.json();
}

/**
 * Fetch related notes for a note
 */
export async function fetchRelatedNotes(noteId: string): Promise<RelatedNote[]> {
  const response = await fetch(`${API_BASE_URL}/notes/${noteId}/related`);
  if (!response.ok) {
    throw new Error(`Failed to fetch related notes`);
  }
  const data = await response.json();
  return Array.isArray(data) ? data : [];
}
