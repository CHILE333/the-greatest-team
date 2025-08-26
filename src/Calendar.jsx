import React, { useState, useMemo } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import { FaPlus, FaPen, FaTrash, FaEye, FaTimes, FaArrowLeft, FaUser, FaHistory, FaDownload, FaCalendarDay, FaCalendarWeek, FaCalendarAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import jsPDF from 'jspdf';
import './Calendar.css';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import userprofile from './assets/images/the.png';
import placeholder from './assets/images/the.png';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

const localizer = momentLocalizer(moment);

function CalendarComponent() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([
    {
      id: uuidv4(),
      title: 'Game Launch Event',
      start: new Date(2025, 7, 20, 10, 0), // Current date: Aug 20, 2025
      end: new Date(2025, 7, 20, 12, 0),
      desc: 'Launching our new animation game.',
      media: [],
      progress: 75,
      timestamp: new Date().toLocaleString(),
      assignedTo: 'John Doe',
      priority: 'High',
      category: 'Gaming',
      status: 'In Progress',
      comments: [{ user: 'Jane Smith', text: 'Finalizing game trailer.', timestamp: new Date().toLocaleString() }],
      createdBy: 'Admin',
      location: 'Hyderabad, Telangana',
    },
    {
      id: uuidv4(),
      title: 'Animation Workshop',
      start: new Date(2025, 7, 21, 14, 0),
      end: new Date(2025, 7, 21, 16, 0),
      desc: 'Workshop on 3D animation techniques.',
      media: [],
      progress: 50,
      timestamp: new Date().toLocaleString(),
      assignedTo: 'Alice Johnson',
      priority: 'Medium',
      category: 'Education',
      status: 'Not Started',
      comments: [],
      createdBy: 'Admin',
      location: 'Online',
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [newEvent, setNewEvent] = useState({
    title: '',
    start: new Date(),
    end: new Date(),
    desc: '',
    media: [],
    progress: 0,
    assignedTo: '',
    priority: 'Low',
    category: 'General',
    status: 'Not Started',
    comments: [],
    createdBy: 'Current User',
    location: '',
  });
  const [newComment, setNewComment] = useState('');
  const [currentView, setCurrentView] = useState('month');

  const teamMembers = ['John Doe', 'Jane Smith', 'Alice Johnson', 'Bob Wilson'];
  const priorities = ['Low', 'Medium', 'High'];
  const categories = ['Gaming', 'Animation', 'Education', 'General'];
  const statuses = ['Not Started', 'In Progress', 'Completed'];

  const handleSelectSlot = ({ start, end }) => {
    setNewEvent({ ...newEvent, start, end });
    setShowAddModal(true);
  };

  const handleSelectEvent = (event) => {
    setCurrentEvent(event);
    setShowViewModal(true);
  };

  const handleAddEvent = () => {
    if (newEvent.title && newEvent.desc && newEvent.assignedTo && newEvent.location) {
      setEvents([...events, { ...newEvent, id: uuidv4(), timestamp: new Date().toLocaleString() }]);
      setShowAddModal(false);
      setNewEvent({
        title: '',
        start: new Date(),
        end: new Date(),
        desc: '',
        media: [],
        progress: 0,
        assignedTo: '',
        priority: 'Low',
        category: 'General',
        status: 'Not Started',
        comments: [],
        createdBy: 'Current User',
        location: '',
      });
    } else {
      alert('Please fill in all required fields: Title, Description, Assigned To, and Location.');
    }
  };

  const handleUpdateEvent = () => {
    if (currentEvent.title && currentEvent.desc && currentEvent.assignedTo && currentEvent.location) {
      setEvents(events.map(e => e.id === currentEvent.id ? { ...currentEvent, timestamp: new Date().toLocaleString() } : e));
      setShowEditModal(false);
      setCurrentEvent(null);
    } else {
      alert('Please fill in all required fields: Title, Description, Assigned To, and Location.');
    }
  };

  const handleDeleteEvent = (id) => {
    setEvents(events.filter(e => e.id !== id));
    setShowViewModal(false);
    setCurrentEvent(null);
  };

  const handleFileUpload = (e, isEdit = false) => {
    const files = Array.from(e.target.files).map(file => ({
      name: file.name,
      url: URL.createObjectURL(file),
      type: file.type,
    }));
    if (isEdit) {
      setCurrentEvent({ ...currentEvent, media: [...currentEvent.media, ...files] });
    } else {
      setNewEvent({ ...newEvent, media: [...newEvent.media, ...files] });
    }
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      setCurrentEvent({
        ...currentEvent,
        comments: [...currentEvent.comments, { user: 'Current User', text: newComment, timestamp: new Date().toLocaleString() }],
      });
      setNewComment('');
    }
  };

  const handleDownloadMedia = (file) => {
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    link.click();
  };

  const handleDownloadEventsPDF = async () => {
    const pdf = new jsPDF();
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(12);
    let yOffset = 20;

    pdf.text('THE GREATEST COMPANY Events', 20, yOffset);
    yOffset += 10;

    events.forEach((event, index) => {
      if (yOffset > 270) {
        pdf.addPage();
        yOffset = 20;
      }
      pdf.text(`Event ${index + 1}: ${event.title}`, 20, yOffset);
      yOffset += 7;
      pdf.text(`Description: ${event.desc}`, 20, yOffset);
      yOffset += 7;
      pdf.text(`Start: ${moment(event.start).format('MM/DD/YYYY HH:mm')}`, 20, yOffset);
      yOffset += 7;
      pdf.text(`End: ${moment(event.end).format('MM/DD/YYYY HH:mm')}`, 20, yOffset);
      yOffset += 7;
      pdf.text(`Location: ${event.location}`, 20, yOffset);
      yOffset += 7;
      pdf.text(`Progress: ${event.progress}%`, 20, yOffset);
      yOffset += 7;
      pdf.text(`Assigned To: ${event.assignedTo}`, 20, yOffset);
      yOffset += 7;
      pdf.text(`Priority: ${event.priority}`, 20, yOffset);
      yOffset += 7;
      pdf.text(`Category: ${event.category}`, 20, yOffset);
      yOffset += 7;
      pdf.text(`Status: ${event.status}`, 20, yOffset);
      yOffset += 7;
      pdf.text(`Timestamp: ${event.timestamp}`, 20, yOffset);
      yOffset += 7;
      pdf.text(`Created By: ${event.createdBy}`, 20, yOffset);
      yOffset += 10;
    });

    pdf.save('greatest_company_events.pdf');
  };


  const exportEventsToCSV = () => {
    const headers = ['ID', 'Title', 'Start', 'End', 'Description', 'Location', 'Progress', 'Assigned To', 'Priority', 'Category', 'Status', 'Timestamp', 'Created By'];
    const rows = events.map(event => [
      event.id,
      `"${event.title}"`,
      moment(event.start).format('MM/DD/YYYY HH:mm'),
      moment(event.end).format('MM/DD/YYYY HH:mm'),
      `"${event.desc}"`,
      `"${event.location}"`,
      event.progress,
      event.assignedTo,
      event.priority,
      event.category,
      event.status,
      event.timestamp,
      event.createdBy,
    ]);
    const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'greatest_company_events.csv';
    link.click();
  };

  const { defaultDate, formats } = useMemo(() => ({
    defaultDate: new Date(),
    formats: {
      dayFormat: (date, culture, localizer) => localizer.format(date, 'ddd MM/DD'),
      eventTimeRangeFormat: ({ start, end }, culture, localizer) =>
        `${localizer.format(start, 'HH:mm', culture)} - ${localizer.format(end, 'HH:mm', culture)}`,
    },
  }), []);

  const sortedEvents = [...events].sort((a, b) => new Date(a.start) - new Date(b.start));

  const leadershipMetrics = useMemo(() => ({
    totalEvents: events.length,
    completedEvents: events.filter(e => e.status === 'Completed').length,
    upcomingDeadlines: events.filter(e => moment(e.end).isBetween(moment(), moment().add(7, 'days'))).length,
    averageProgress: events.length ? (events.reduce((sum, e) => sum + e.progress, 0) / events.length).toFixed(2) : 0,
  }), [events]);

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <motion.button
          className="back-button"
          onClick={() => navigate('/')}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
          aria-label="Back to home"
        >
          <FaArrowLeft />
        </motion.button>
        <motion.h1
          className="calendar-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          THE GREATEST COMPANY TeamSync Calendar
        </motion.h1>
        <motion.div
          className="user-profile"
          onClick={() => setShowUserDropdown(!showUserDropdown)}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
          aria-label="User profile"
        >
          <img
            src={userprofile}
            alt="User Profile"
            className="user-profile-img"
            onError={(e) => { e.target.src = placeholder; }}
          />
          {showUserDropdown && (
            <div className="user-dropdown">
              <motion.button
                onClick={() => alert('Profile clicked')}
                whileHover={{ scale: 1.1, backgroundColor: '#00ffff' }}
                transition={{ duration: 0.3 }}
              >
                View Profile
              </motion.button>
              <motion.button
                onClick={() => alert('Logout clicked')}
                whileHover={{ scale: 1.1, backgroundColor: '#00ffff' }}
                transition={{ duration: 0.3 }}
              >
                Logout
              </motion.button>
            </div>
          )}
        </motion.div>
      </div>

      <div className="leadership-dashboard">
        <h3>Team Overview</h3>
        <div className="metrics">
          <div className="metric">
            <span>Total Tasks: {leadershipMetrics.totalEvents}</span>
          </div>
          <div className="metric">
            <span>Completed: {leadershipMetrics.completedEvents}</span>
          </div>
          <div className="metric">
            <span>Upcoming Deadlines: {leadershipMetrics.upcomingDeadlines}</span>
          </div>
          <div className="metric">
            <span>Avg Progress: {leadershipMetrics.averageProgress}%</span>
          </div>
        </div>
      </div>

      <div className="calendar-controls">
        <div className="view-buttons">
          <motion.button
            className={`view-button ${currentView === 'day' ? 'active' : ''}`}
            onClick={() => setCurrentView('day')}
            whileHover={{ scale: 1.1, boxShadow: '0 0 15px #00ffff' }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            aria-label="Switch to daily view"
          >
            <FaCalendarDay /> Daily
          </motion.button>
          <motion.button
            className={`view-button ${currentView === 'week' ? 'active' : ''}`}
            onClick={() => setCurrentView('week')}
            whileHover={{ scale: 1.1, boxShadow: '0 0 15px #00ffff' }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            aria-label="Switch to weekly view"
          >
            <FaCalendarWeek /> Weekly
          </motion.button>
          <motion.button
            className={`view-button ${currentView === 'month' ? 'active' : ''}`}
            onClick={() => setCurrentView('month')}
            whileHover={{ scale: 1.1, boxShadow: '0 0 15px #00ffff' }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            aria-label="Switch to monthly view"
          >
            <FaCalendarAlt /> Monthly
          </motion.button>
        </div>
        <div>
          <motion.button
            className="history-button"
            onClick={() => setShowHistoryModal(true)}
            whileHover={{ scale: 1.1, boxShadow: '0 0 15px #00ffff' }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            aria-label="View events history"
          >
            <FaHistory /> Events History
          </motion.button>
          <motion.button
            className="export-button"
            onClick={exportEventsToCSV}
            whileHover={{ scale: 1.1, boxShadow: '0 0 15px #00ffff' }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            aria-label="Export events to CSV"
          >
            <FaDownload /> Export CSV
          </motion.button>
          <motion.button
            className="export-button"
            onClick={handleDownloadEventsPDF}
            whileHover={{ scale: 1.1, boxShadow: '0 0 15px #00ffff' }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            aria-label="Export events to PDF"
          >
            <FaDownload /> Export PDF
          </motion.button>
        </div>
      </div>

      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        className={`full-screen-calendar ${currentView === 'day' ? 'day-view' : currentView === 'week' ? 'week-view' : ''}`}
        selectable
        onSelectSlot={handleSelectSlot}
        onSelectEvent={handleSelectEvent}
        defaultDate={defaultDate}
        formats={formats}
        view={currentView}
        onView={setCurrentView}
        views={['month', 'week', 'day']}
        step={60}
        timeslots={1}
        dayPropGetter={(date) => {
          const isToday = moment(date).isSame(moment(), 'day');
          return {
            style: isToday ? { backgroundColor: 'rgba(0, 255, 255, 0.2)' } : {},
          };
        }}
        eventPropGetter={(event, start, end, isSelected) => ({
          style: {
            backgroundColor: isSelected ? '#00ff00' : '#9333ea',
            border: isSelected ? '2px solid #00ff00' : 'none',
            borderRadius: '8px',
            boxShadow: isSelected ? '0 0 10px #00ff00' : 'none',
            transition: 'all 0.3s ease',
          },
        })}
      />

      <div className="events-list-section">
        <h3>Upcoming Tasks</h3>
        <div className="events-list">
          {sortedEvents.length === 0 ? (
            <p>No tasks scheduled.</p>
          ) : (
            sortedEvents.map((event) => (
              <motion.div
                key={event.id}
                className={`event-item ${event.status.toLowerCase().replace(' ', '-')}`}
                whileHover={{ scale: 1.05, boxShadow: '0 0 15px #00ffff' }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                <span className="event-date">{moment(event.start).format('MM/DD/YYYY HH:mm')}</span>
                <span className="event-title">{event.title}</span>
                <span className="event-assigned">{event.assignedTo}</span>
                <span className="event-location">{event.location}</span>
                <div className="progress-bar-container">
                  <div className="progress-bar" style={{ width: `${event.progress}%` }}></div>
                </div>
                <motion.button
                  className="view-button"
                  onClick={() => {
                    setCurrentEvent(event);
                    setShowViewModal(true);
                  }}
                  whileHover={{ scale: 1.1, boxShadow: '0 0 15px #00ffff' }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  aria-label={`View details for ${event.title}`}
                >
                  <FaEye /> View
                </motion.button>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {showAddModal && (
        <motion.div
          className="modal"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="modal-content">
            <motion.button
              className="close-modal"
              onClick={() => setShowAddModal(false)}
              whileHover={{ scale: 1.2, color: '#ff4500' }}
              transition={{ duration: 0.3 }}
              aria-label="Close add event modal"
            >
              <FaTimes />
            </motion.button>
            <h3>Add Task</h3>
            <input
              type="text"
              placeholder="Task Title *"
              value={newEvent.title}
              onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
              required
            />
            <textarea
              placeholder="Task Description *"
              value={newEvent.desc}
              onChange={(e) => setNewEvent({ ...newEvent, desc: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Location *"
              value={newEvent.location}
              onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
              required
            />
            <select
              value={newEvent.assignedTo}
              onChange={(e) => setNewEvent({ ...newEvent, assignedTo: e.target.value })}
              required
            >
              <option value="" disabled>Select Team Member *</option>
              {teamMembers.map(member => (
                <option key={member} value={member}>{member}</option>
              ))}
            </select>
            <select
              value={newEvent.priority}
              onChange={(e) => setNewEvent({ ...newEvent, priority: e.target.value })}
            >
              {priorities.map(priority => (
                <option key={priority} value={priority}>{priority}</option>
              ))}
            </select>
            <select
              value={newEvent.category}
              onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            <select
              value={newEvent.status}
              onChange={(e) => setNewEvent({ ...newEvent, status: e.target.value })}
            >
              {statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            <input
              type="datetime-local"
              value={moment(newEvent.start).format('YYYY-MM-DDTHH:mm')}
              onChange={(e) => setNewEvent({ ...newEvent, start: new Date(e.target.value) })}
            />
            <input
              type="datetime-local"
              value={moment(newEvent.end).format('YYYY-MM-DDTHH:mm')}
              onChange={(e) => setNewEvent({ ...newEvent, end: new Date(e.target.value) })}
            />
            <input
              type="number"
              placeholder="Progress (%)"
              value={newEvent.progress}
              onChange={(e) => setNewEvent({ ...newEvent, progress: Math.min(100, Math.max(0, Number(e.target.value))) })}
              min="0"
              max="100"
            />
            <input
              type="file"
              accept="image/*,video/*,.pdf,.doc,.docx"
              multiple
              onChange={handleFileUpload}
            />
            <motion.button
              className="submit-button"
              onClick={handleAddEvent}
              whileHover={{ scale: 1.1, boxShadow: '0 0 20px #ff4500' }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <FaPlus /> Add Task
            </motion.button>
          </div>
        </motion.div>
      )}

      {showViewModal && (
        <motion.div
          className="modal"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="modal-content">
            <motion.button
              className="close-modal"
              onClick={() => setShowViewModal(false)}
              whileHover={{ scale: 1.2, color: '#ff4500' }}
              transition={{ duration: 0.3 }}
              aria-label="Close view event modal"
            >
              <FaTimes />
            </motion.button>
            <h3>{currentEvent.title}</h3>
            <div className="event-details">
              <p><strong>Description:</strong> {currentEvent.desc}</p>
              <p><strong>Time:</strong> {moment(currentEvent.start).format('MM/DD/YYYY HH:mm')} - {moment(currentEvent.end).format('HH:mm')}</p>
              <p><strong>Location:</strong> {currentEvent.location}</p>
              <p><strong>Progress:</strong> <span className="progress-text">{currentEvent.progress}%</span></p>
              <div className="progress-bar-container">
                <div className="progress-bar" style={{ width: `${currentEvent.progress}%` }}></div>
              </div>
              <p><strong>Assigned To:</strong> {currentEvent.assignedTo}</p>
              <p><strong>Priority:</strong> <span className={`priority-${currentEvent.priority.toLowerCase()}`}>{currentEvent.priority}</span></p>
              <p><strong>Category:</strong> {currentEvent.category}</p>
              <p><strong>Status:</strong> <span className={`status-${currentEvent.status.toLowerCase().replace(' ', '-')}`}>{currentEvent.status}</span></p>
              <p><strong>Timestamp:</strong> {currentEvent.timestamp}</p>
              <p><strong>Created By:</strong> {currentEvent.createdBy}</p>
            </div>
            {currentEvent.media.length > 0 && (
              <div className="media-preview">
                <h4>Media</h4>
                {currentEvent.media.map((file, index) => (
                  <div key={index} className="media-item">
                    {file.type.startsWith('image/') ? (
                      <img src={file.url} alt={file.name} className="media-image" />
                    ) : file.type.startsWith('video/') ? (
                      <video controls src={file.url} className="media-video" />
                    ) : (
                      <a href={file.url} target="_blank" rel="noopener noreferrer">{file.name}</a>
                    )}
                    <motion.button
                      className="download-media-button"
                      onClick={() => handleDownloadMedia(file)}
                      whileHover={{ scale: 1.1, boxShadow: '0 0 15px #00ffff' }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      aria-label={`Download ${file.name}`}
                    >
                      <FaDownload /> Download
                    </motion.button>
                  </div>
                ))}
              </div>
            )}
            <div className="comments-section">
              <h4>Comments</h4>
              {currentEvent.comments.length === 0 ? (
                <p>No comments yet.</p>
              ) : (
                currentEvent.comments.map((comment, index) => (
                  <div key={index} className="comment-item">
                    <p><strong>{comment.user}</strong> ({comment.timestamp}): {comment.text}</p>
                  </div>
                ))
              )}
              <textarea
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="comment-input"
              />
              <motion.button
                className="submit-button"
                onClick={handleAddComment}
                whileHover={{ scale: 1.1, boxShadow: '0 0 20px #ff4500' }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <FaPlus /> Add Comment
              </motion.button>
            </div>
            <div className="event-actions">
              <motion.button
                className="edit-button"
                onClick={() => {
                  setShowViewModal(false);
                  setShowEditModal(true);
                }}
                whileHover={{ scale: 1.1, boxShadow: '0 0 15px #00ffff' }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3 }}
                aria-label={`Edit ${currentEvent.title}`}
              >
                <FaPen /> Edit
              </motion.button>
              <motion.button
                className="delete-button"
                onClick={() => handleDeleteEvent(currentEvent.id)}
                whileHover={{ scale: 1.1, boxShadow: '0 0 15px #ff4500' }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3 }}
                aria-label={`Delete ${currentEvent.title}`}
              >
                <FaTrash /> Delete
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}

      {showEditModal && (
        <motion.div
          className="modal"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="modal-content">
            <motion.button
              className="close-modal"
              onClick={() => setShowEditModal(false)}
              whileHover={{ scale: 1.2, color: '#ff4500' }}
              transition={{ duration: 0.3 }}
              aria-label="Close edit event modal"
            >
              <FaTimes />
            </motion.button>
            <h3>Edit Task</h3>
            <input
              type="text"
              placeholder="Task Title *"
              value={currentEvent.title}
              onChange={(e) => setCurrentEvent({ ...currentEvent, title: e.target.value })}
              required
            />
            <textarea
              placeholder="Task Description *"
              value={currentEvent.desc}
              onChange={(e) => setCurrentEvent({ ...currentEvent, desc: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Location *"
              value={currentEvent.location}
              onChange={(e) => setCurrentEvent({ ...currentEvent, location: e.target.value })}
              required
            />
            <select
              value={currentEvent.assignedTo}
              onChange={(e) => setCurrentEvent({ ...currentEvent, assignedTo: e.target.value })}
              required
            >
              <option value="" disabled>Select Team Member *</option>
              {teamMembers.map(member => (
                <option key={member} value={member}>{member}</option>
              ))}
            </select>
            <select
              value={currentEvent.priority}
              onChange={(e) => setCurrentEvent({ ...currentEvent, priority: e.target.value })}
            >
              {priorities.map(priority => (
                <option key={priority} value={priority}>{priority}</option>
              ))}
            </select>
            <select
              value={currentEvent.category}
              onChange={(e) => setCurrentEvent({ ...currentEvent, category: e.target.value })}
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            <select
              value={currentEvent.status}
              onChange={(e) => setCurrentEvent({ ...currentEvent, status: e.target.value })}
            >
              {statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            <input
              type="datetime-local"
              value={moment(currentEvent.start).format('YYYY-MM-DDTHH:mm')}
              onChange={(e) => setCurrentEvent({ ...currentEvent, start: new Date(e.target.value) })}
            />
            <input
              type="datetime-local"
              value={moment(currentEvent.end).format('YYYY-MM-DDTHH:mm')}
              onChange={(e) => setCurrentEvent({ ...currentEvent, end: new Date(e.target.value) })}
            />
            <input
              type="number"
              placeholder="Progress (%)"
              value={currentEvent.progress}
              onChange={(e) => setCurrentEvent({ ...currentEvent, progress: Math.min(100, Math.max(0, Number(e.target.value))) })}
              min="0"
              max="100"
            />
            <input
              type="file"
              accept="image/*,video/*,.pdf,.doc,.docx"
              multiple
              onChange={(e) => handleFileUpload(e, true)}
            />
            <motion.button
              className="submit-button"
              onClick={handleUpdateEvent}
              whileHover={{ scale: 1.1, boxShadow: '0 0 20px #ff4500' }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <FaPen /> Update Task
            </motion.button>
          </div>
        </motion.div>
      )}

      {showHistoryModal && (
        <motion.div
          className="modal"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="modal-content">
            <motion.button
              className="close-modal"
              onClick={() => setShowHistoryModal(false)}
              whileHover={{ scale: 1.2, color: '#ff4500' }}
              transition={{ duration: 0.3 }}
              aria-label="Close history modal"
            >
              <FaTimes />
            </motion.button>
            <h3>Tasks History</h3>
            <div className="history-list">
              {events.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).map((event) => (
                <div key={event.id} className="history-item">
                  <h4>{event.title}</h4>
                  <p><strong>Description:</strong> {event.desc}</p>
                  <p><strong>Time:</strong> {moment(event.start).format('MM/DD/YYYY HH:mm')} - {moment(event.end).format('HH:mm')}</p>
                  <p><strong>Location:</strong> {event.location}</p>
                  <p><strong>Progress:</strong> {event.progress}%</p>
                  <p><strong>Assigned To:</strong> {event.assignedTo}</p>
                  <p><strong>Priority:</strong> {event.priority}</p>
                  <p><strong>Category:</strong> {event.category}</p>
                  <p><strong>Status:</strong> {event.status}</p>
                  <p><strong>Timestamp:</strong> {event.timestamp}</p>
                  <p><strong>Created By:</strong> {event.createdBy}</p>
                </div>
              ))}
              {events.length === 0 && <p>No tasks yet.</p>}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default CalendarComponent;