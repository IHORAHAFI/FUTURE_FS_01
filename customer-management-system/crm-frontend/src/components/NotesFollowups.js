import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { FaPlus, FaTrash, FaCalendarAlt, FaClock } from 'react-icons/fa';
import '../styles/NotesFollowups.css';

function NotesFollowups({ token, leadId, onRefresh }) {
  const [notes, setNotes] = useState([]);
  const [followups, setFollowups] = useState([]);
  const [newNote, setNewNote] = useState('');
  const [newFollowup, setNewFollowup] = useState({
    date: '',
    time: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('notes');

  useEffect(() => {
    fetchNotesAndFollowups();
  }, [leadId, token]);

  const fetchNotesAndFollowups = async () => {
    try {
      setLoading(true);
      // Fetch notes
      const notesResponse = await api.get(
        `/leads/${leadId}/notes`,
        { headers: { Authorization: `Bearer ${token}` } }
      ).catch(() => ({ data: [] }));
      const notesData = notesResponse.data;
      setNotes(Array.isArray(notesData) ? notesData : []);

      // Fetch followups
      const followupsResponse = await api.get(
        `/leads/${leadId}/followups`,
        { headers: { Authorization: `Bearer ${token}` } }
      ).catch(() => ({ data: [] }));
      setFollowups(followupsResponse.data);
    } catch (error) {
      console.error('Error fetching notes and followups:', error);
    } finally {
      setLoading(false);
    }
  };

  const addNote = async (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    try {
      await api.post(
        `/leads/${leadId}/notes`,
        { content: newNote },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewNote('');
      fetchNotesAndFollowups();
    } catch (error) {
      console.error('Error adding note:', error);
    }
  };

  const deleteNote = async (noteId) => {
    try {
      await api.delete(
        `/leads/${leadId}/notes/${noteId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchNotesAndFollowups();
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

  const addFollowup = async (e) => {
    e.preventDefault();
    if (!newFollowup.date || !newFollowup.time || !newFollowup.description.trim()) {
      alert('Please fill in all followup fields');
      return;
    }

    try {
      await api.post(
        `/leads/${leadId}/followups`,
        newFollowup,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewFollowup({ date: '', time: '', description: '' });
      fetchNotesAndFollowups();
    } catch (error) {
      console.error('Error adding followup:', error);
    }
  };

  const deleteFollowup = async (followupId) => {
    try {
      await api.delete(
        `/leads/${leadId}/followups/${followupId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchNotesAndFollowups();
    } catch (error) {
      console.error('Error deleting followup:', error);
    }
  };

  return (
    <div className="notes-followups-container">
      <div className="tabs">
        <button
          className={`tab ${activeTab === 'notes' ? 'active' : ''}`}
          onClick={() => setActiveTab('notes')}
        >
          Notes ({notes.length})
        </button>
        <button
          className={`tab ${activeTab === 'followups' ? 'active' : ''}`}
          onClick={() => setActiveTab('followups')}
        >
          Follow-ups ({followups.length})
        </button>
      </div>

      {activeTab === 'notes' && (
        <div className="tab-content">
          <form onSubmit={addNote} className="note-form">
            <textarea
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Add a note..."
              rows="3"
            />
            <button type="submit" className="btn-primary">
              <FaPlus /> Add Note
            </button>
          </form>

          <div className="notes-list">
            {notes.length === 0 ? (
              <p className="empty-message">No notes yet</p>
            ) : (
              notes.map(note => (
                <div key={note._id || note.id} className="note-item">
                  <p className="note-content">{note.content}</p>
                  <div className="note-footer">
                    <span className="note-date">
                      {new Date(note.createdAt).toLocaleString()}
                    </span>
                    <button
                      className="btn-delete-small"
                      onClick={() => deleteNote(note._id || note.id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === 'followups' && (
        <div className="tab-content">
          <form onSubmit={addFollowup} className="followup-form">
            <div className="form-row">
              <div className="form-group">
                <label><FaCalendarAlt /> Date</label>
                <input
                  type="date"
                  value={newFollowup.date}
                  onChange={(e) => setNewFollowup({
                    ...newFollowup,
                    date: e.target.value
                  })}
                  required
                />
              </div>
              <div className="form-group">
                <label><FaClock /> Time</label>
                <input
                  type="time"
                  value={newFollowup.time}
                  onChange={(e) => setNewFollowup({
                    ...newFollowup,
                    time: e.target.value
                  })}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={newFollowup.description}
                onChange={(e) => setNewFollowup({
                  ...newFollowup,
                  description: e.target.value
                })}
                placeholder="What's this follow-up about?"
                rows="2"
                required
              />
            </div>
            <button type="submit" className="btn-primary">
              <FaPlus /> Schedule Follow-up
            </button>
          </form>

          <div className="followups-list">
            {followups.length === 0 ? (
              <p className="empty-message">No follow-ups scheduled</p>
            ) : (
              followups.map(followup => (
                <div key={followup._id || followup.id} className="followup-item">
                  <div className="followup-header">
                    <span className="followup-datetime">
                      {new Date(followup.date).toLocaleDateString()} at {followup.time}
                    </span>
                    <button
                      className="btn-delete-small"
                      onClick={() => deleteFollowup(followup._id || followup.id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                  <p className="followup-description">{followup.description}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default NotesFollowups;
