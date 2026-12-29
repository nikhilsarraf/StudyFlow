
import { useState } from 'react';
import { useNotes } from '../context/NotesContext';
import './Notes.css';

function Notes() {
  const { notes, addNote, deleteNote, updateNote } = useNotes();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('React');

  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const [editingNoteId, setEditingNoteId] = useState(null);

  const categories = [
    'React',
    'JavaScript',
    'DBMS',
    'Personal',
    'Other'
  ];

  // Add or Update Note
  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !content.trim()) return;

    if (editingNoteId) {
      updateNote(editingNoteId, {
        title: title.trim(),
        content: content.trim(),
        category
      });
    } else {
      addNote(title.trim(), content.trim(), category);
    }

    resetForm();
  }

  // Reset Form
  function resetForm() {
    setTitle('');
    setContent('');
    setCategory('React');
    setEditingNoteId(null);
  }

  // Start Editing
  function handleEdit(note) {
    setTitle(note.title);
    setContent(note.content);
    setCategory(note.category);
    setEditingNoteId(note.id);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Search and Category Filter
  const filteredNotes = notes.filter(note => {
    const matchesSearch =
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      filterCategory === 'All' ||
      note.category === filterCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="notes-page">

      <div className="notes-heading">
        <div>
          <h2>My Notes</h2>
          <p>Organize your study notes and ideas.</p>
        </div>

        <span>{notes.length} Notes</span>
      </div>

      {/* Create / Edit Form */}

      <form className="note-form" onSubmit={handleSubmit}>
        <h3>
          {editingNoteId ? 'Edit Note' : 'Create New Note'}
        </h3>

        <input
          type="text"
          placeholder="Enter note title..."
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          {categories.map(item => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <textarea
          placeholder="Write your notes here..."
          value={content}
          onChange={e => setContent(e.target.value)}
          rows="5"
        />

        <div className="note-form-actions">
          <button type="submit">
            {editingNoteId ? 'Update Note' : 'Add Note'}
          </button>

          {editingNoteId && (
            <button
              type="button"
              className="cancel-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Search and Filter */}

      <div className="notes-toolbar">
        <input
          type="search"
          placeholder="Search notes..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={filterCategory}
          onChange={e => setFilterCategory(e.target.value)}
        >
          <option value="All">All Categories</option>

          {categories.map(item => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* Notes Display */}

      <div className="notes-grid">
        {filteredNotes.length > 0 ? (
          filteredNotes.map(note => (
            <article className="note-card" key={note.id}>

              <div className="note-card-header">
                <span className="note-category">
                  {note.category}
                </span>

                <small>
                  {new Date(note.createdAt).toLocaleDateString()}
                </small>
              </div>

              <h3>{note.title}</h3>

              <p>{note.content}</p>

              <div className="note-card-actions">
                <button onClick={() => handleEdit(note)}>
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteNote(note.id)}
                >
                  Delete
                </button>
              </div>

            </article>
          ))
        ) : (
          <div className="notes-empty">
            <h3>No Notes Found</h3>
            <p>Create a new note or try another search.</p>
          </div>
        )}
      </div>

    </section>
  );
}

export default Notes;
