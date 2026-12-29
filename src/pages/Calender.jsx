
import { useState, useEffect } from 'react';

function Calender() {
  const today = new Date();

  // Current month and year
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  // Selected date
  const [selectedDate, setSelectedDate] = useState(
    formatDate(today)
  );

  // Events from LocalStorage
  const [events, setEvents] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('calendar_events')) || [];
    } catch {
      return [];
    }
  });

  // Event form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [eventDate, setEventDate] = useState(formatDate(today));
  const [editingId, setEditingId] = useState(null);

  // Save events in LocalStorage
  useEffect(() => {
    localStorage.setItem('calendar_events', JSON.stringify(events));
  }, [events]);

  // Format date as YYYY-MM-DD
  function formatDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');

    return `${y}-${m}-${d}`;
  }

  // Month navigation
  function previousMonth() {
    const date = new Date(year, month - 1, 1);

    setYear(date.getFullYear());
    setMonth(date.getMonth());
    setSelectedDate(formatDate(date));
  }

  function nextMonth() {
    const date = new Date(year, month + 1, 1);

    setYear(date.getFullYear());
    setMonth(date.getMonth());
    setSelectedDate(formatDate(date));
  }

  // Go to today's date
  function goToToday() {
    setYear(today.getFullYear());
    setMonth(today.getMonth());
    setSelectedDate(formatDate(today));
  }

  // Calendar calculations
  const monthName = new Date(year, month).toLocaleString(
    'default',
    { month: 'long' }
  );

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const firstDay = new Date(year, month, 1).getDay();

  const days = Array.from(
    { length: daysInMonth },
    (_, index) => index + 1
  );

  const calendarCells = [
    ...Array(firstDay).fill(null),
    ...days
  ];

  // Select a date
  function selectDate(day) {
    const date = new Date(year, month, day);
    setSelectedDate(formatDate(date));
    setEventDate(formatDate(date));
    cancelEdit();
  }

  // Add or update event
  function saveEvent(e) {
    e.preventDefault();

    if (!title.trim()) return;

    if (editingId) {
      setEvents(prevEvents =>
        prevEvents.map(event =>
          event.id === editingId
            ? {
                ...event,
                title: title.trim(),
                description: description.trim(),
                date: eventDate
              }
            : event
        )
      );
    } else {
      const newEvent = {
        id: Date.now().toString(),
        title: title.trim(),
        description: description.trim(),
        date: eventDate
      };

      setEvents(prevEvents => [...prevEvents, newEvent]);
    }

    setSelectedDate(eventDate);
    setTitle('');
    setDescription('');
    setEditingId(null);
  }

  // Edit event
  function editEvent(event) {
    setTitle(event.title);
    setDescription(event.description);
    setEventDate(event.date);
    setEditingId(event.id);
  }

  // Delete event
  function deleteEvent(id) {
    setEvents(prevEvents =>
      prevEvents.filter(event => event.id !== id)
    );

    if (editingId === id) {
      cancelEdit();
    }
  }

  // Cancel editing
  function cancelEdit() {
    setTitle('');
    setDescription('');
    setEventDate(selectedDate);
    setEditingId(null);
  }

  // Events of selected date
  const selectedEvents = events.filter(
    event => event.date === selectedDate
  );

  return (
    <section className="calendar">

      {/* Calendar heading */}
      <div className="calendar-top">
        <div>
          <h2>Calendar</h2>
          <p>Manage your schedule and upcoming events.</p>
        </div>

        <button className="today-btn" onClick={goToToday}>
          Today
        </button>
      </div>

      {/* Month navigation */}
      <div className="calendar-header">

        <button onClick={previousMonth}>
          &#8592;
        </button>

        <h3>{monthName} {year}</h3>

        <button onClick={nextMonth}>
          &#8594;
        </button>

      </div>

      {/* Calendar grid */}
      <div className="calendar-grid">

        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="calendar-weekday">
            {day}
          </div>
        ))}

        {calendarCells.map((day, index) => {

          if (day === null) {
            return (
              <div
                key={`empty-${index}`}
                className="calendar-empty"
              />
            );
          }

          const dateString = formatDate(
            new Date(year, month, day)
          );

          const isToday = dateString === formatDate(today);
          const isSelected = dateString === selectedDate;

          const hasEvent = events.some(
            event => event.date === dateString
          );

          return (
            <button
              key={day}
              className={`calendar-day
                ${isToday ? 'today' : ''}
                ${isSelected ? 'selected' : ''}
              `}
              onClick={() => selectDate(day)}
            >
              <span>{day}</span>

              {hasEvent && (
                <span className="event-dot"></span>
              )}
            </button>
          );
        })}

      </div>

      {/* Selected date events */}
      <div className="calendar-events">

        <h3>
          Events - {selectedDate}
        </h3>

        {selectedEvents.length === 0 ? (
          <p className="no-events">
            No events scheduled for this date.
          </p>
        ) : (

          <div className="events-list">

            {selectedEvents.map(event => (
              <div className="event-card" key={event.id}>

                <div className="event-info">
                  <h4>{event.title}</h4>

                  {event.description && (
                    <p>{event.description}</p>
                  )}
                </div>

                <div className="event-actions">

                  <button
                    className="edit-event"
                    onClick={() => editEvent(event)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-event"
                    onClick={() => deleteEvent(event.id)}
                  >
                    Delete
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

      {/* Add / Edit event form */}
      <div className="event-form">

        <h3>
          {editingId ? 'Edit Event' : 'Add New Event'}
        </h3>

        <form onSubmit={saveEvent}>

          <label>Event Title</label>

          <input
            type="text"
            placeholder="Enter event title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />

          <label>Description</label>

          <textarea
            placeholder="Enter event description"
            value={description}
            onChange={e => setDescription(e.target.value)}
          />

          <label>Event Date</label>

          <input
            type="date"
            value={eventDate}
            onChange={e => setEventDate(e.target.value)}
            required
          />

          <div className="form-actions">

            <button type="submit" className="save-event">
              {editingId ? 'Update Event' : 'Add Event'}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-event"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            )}

          </div>

        </form>

      </div>

    </section>
  );
}

export default Calender;
