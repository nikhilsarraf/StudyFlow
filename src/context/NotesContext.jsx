
import {createContext,useContext, useState,useEffect} from 'react';

const NotesContext = createContext();

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('studyflow_notes');
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  // Automatically save notes
  useEffect(() => {
    localStorage.setItem('studyflow_notes', JSON.stringify(notes));
  }, [notes]);

  // Add Note
  function addNote(title, content, category) {
    const newNote = {
      id: Date.now(),
      title,
      content,
      category,
      createdAt: Date.now()
    };

    setNotes(prevNotes => [...prevNotes, newNote]);
  }

  // Delete Note
  function deleteNote(noteId) {
    setNotes(prevNotes =>
      prevNotes.filter(note => note.id !== noteId)
    );
  }

  // Edit Note
  function updateNote(noteId, updatedData) {
    setNotes(prevNotes =>
      prevNotes.map(note =>
        note.id === noteId
          ? { ...note, ...updatedData }
          : note
      )
    );
  }

  return (
    <NotesContext.Provider
      value={{ notes, addNote, deleteNote, updateNote }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  return useContext(NotesContext);
}
