import { useEffect, useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/habits'

function App() {
  const [habits, setHabits] = useState([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editingHabitId, setEditingHabitId] = useState(null)
  const [editTitle, setEditTitle] = useState('')

  const loadHabits = async () => {
    try {
      setLoading(true)
      const response = await fetch(API_URL)
      if (!response.ok) {
        throw new Error('Unable to load habits')
      }
      const data = await response.json()
      setHabits(data)
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadHabits()
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!title.trim()) {
      setError('Please enter a habit name')
      return
    }

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim() }),
      })

      if (!response.ok) {
        throw new Error('Could not add habit')
      }

      setTitle('')
      await loadHabits()
    } catch (err) {
      setError(err.message)
    }
  }

  const toggleHabit = async (habitId, completed) => {
    try {
      const response = await fetch(`${API_URL}/${habitId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !completed }),
      })

      if (!response.ok) {
        throw new Error('Could not update habit')
      }

      await loadHabits()
    } catch (err) {
      setError(err.message)
    }
  }

  const deleteHabit = async (habitId) => {
    try {
      const response = await fetch(`${API_URL}/${habitId}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Could not delete habit')
      }

      await loadHabits()
    } catch (err) {
      setError(err.message)
    }
  }

  const startEditing = (habit) => {
    setEditingHabitId(habit._id)
    setEditTitle(habit.title)
  }

  const cancelEditing = () => {
    setEditingHabitId(null)
    setEditTitle('')
  }

  const saveEditedHabit = async (habitId) => {
    if (!editTitle.trim()) {
      setError('Please enter a habit name')
      return
    }

    try {
      const response = await fetch(`${API_URL}/${habitId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: editTitle.trim() }),
      })

      if (!response.ok) {
        throw new Error('Could not update habit')
      }

      setEditingHabitId(null)
      setEditTitle('')
      await loadHabits()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="app-shell">
      <section className="hero-card">
        <div className="hero-copy">
          <p className="eyebrow">Welcome to Habit Garden</p>
          <h1>Grow your routine one habit at a time.</h1>
          <p className="hero-text">
            Add habits, track your progress, and keep your daily goals visible in one simple place.
          </p>
        </div>

        <form className="habit-form" onSubmit={handleSubmit}>
          <label htmlFor="habitTitle">New habit</label>
          <div className="form-row">
            <input
              id="habitTitle"
              type="text"
              placeholder="e.g. Drink water"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
            <button type="submit">Add</button>
          </div>
        </form>
      </section>

      <section className="habit-section">
        <div className="section-header">
          <h2>Your habits</h2>
          <span>{habits.length} total</span>
        </div>

        {error && <p className="error-message">{error}</p>}

        {loading ? (
          <p className="empty-state">Loading habits...</p>
        ) : habits.length === 0 ? (
          <p className="empty-state">No habits yet. Add your first one above.</p>
        ) : (
          <ul className="habit-list">
            {habits.map((habit) => (
              <li key={habit._id} className={`habit-item ${habit.completed ? 'completed' : ''}`}>
                {editingHabitId === habit._id ? (
                  <div className="edit-row">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(event) => setEditTitle(event.target.value)}
                      aria-label="Edit habit title"
                    />
                    <div className="inline-actions">
                      <button type="button" className="primary-btn" onClick={() => saveEditedHabit(habit._id)}>
                        Save
                      </button>
                      <button type="button" className="secondary-btn" onClick={cancelEditing}>
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <label className="habit-check">
                      <input
                        type="checkbox"
                        checked={Boolean(habit.completed)}
                        onChange={() => toggleHabit(habit._id, habit.completed)}
                      />
                      <span>{habit.title}</span>
                    </label>
                    <div className="inline-actions">
                      <button type="button" className="secondary-btn" onClick={() => startEditing(habit)}>
                        Edit
                      </button>
                      <button type="button" className="delete-btn" onClick={() => deleteHabit(habit._id)}>
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default App
