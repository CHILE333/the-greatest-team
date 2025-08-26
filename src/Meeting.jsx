import { useState } from 'react';
import { FaCalendar, FaClock, FaUsers, FaVideo, FaMapMarker, FaPlus, FaTrash, FaEdit, FaBell } from 'react-icons/fa';
import './Meeting.css';

const Meeting = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [meetings, setMeetings] = useState([
    {
      id: 1,
      title: 'Weekly Team Sync',
      description: 'Weekly synchronization meeting to discuss progress and blockers',
      date: '2024-01-15',
      time: '10:00',
      duration: 60,
      type: 'video',
      participants: ['Method Mkoma', 'Chilengwe Siachalwe', 'Zakia Mfinanga'],
      status: 'scheduled',
      room: 'https://meet.google.com/abc-def-ghi'
    },
    {
      id: 2,
      title: 'Project Review',
      description: 'Review of current project milestones and deliverables',
      date: '2024-01-16',
      time: '14:30',
      duration: 90,
      type: 'in-person',
      participants: ['Method Mkoma', 'Mariam Ngoi', 'Josebert Fredy'],
      status: 'scheduled',
      location: 'Conference Room A'
    },
    {
      id: 3,
      title: 'Design Workshop',
      description: 'Collaborative design session for new features',
      date: '2024-01-17',
      time: '09:00',
      duration: 120,
      type: 'hybrid',
      participants: ['All Team Members'],
      status: 'scheduled',
      room: 'https://zoom.us/j/123456789',
      location: 'Design Studio'
    }
  ]);

  const [newMeeting, setNewMeeting] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    duration: 60,
    type: 'video',
    participants: [],
    room: '',
    location: ''
  });

  const handleCreateMeeting = () => {
    const meeting = {
      id: Date.now(),
      ...newMeeting,
      status: 'scheduled'
    };
    setMeetings([...meetings, meeting]);
    setNewMeeting({
      title: '',
      description: '',
      date: '',
      time: '',
      duration: 60,
      type: 'video',
      participants: [],
      room: '',
      location: ''
    });
    setShowCreateModal(false);
  };

  const handleDeleteMeeting = (id) => {
    setMeetings(meetings.filter(meeting => meeting.id !== id));
  };

  const handleJoinMeeting = (meeting) => {
    if (meeting.type === 'video' && meeting.room) {
      window.open(meeting.room, '_blank');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const getUpcomingMeetings = () => {
    return meetings.filter(meeting => meeting.status === 'scheduled');
  };

  return (
    <div className="meeting-container">
      <div className="meeting-header">
        <div className="header-content">
          <h1>Team Meetings</h1>
          <p>Schedule and manage your team meetings efficiently</p>
        </div>
        <button 
          className="btn-create"
          onClick={() => setShowCreateModal(true)}
        >
          <FaPlus /> Schedule Meeting
        </button>
      </div>

      <div className="meeting-stats">
        <div className="stat-card">
          <FaCalendar />
          <span className="stat-number">{getUpcomingMeetings().length}</span>
          <span className="stat-label">Upcoming Meetings</span>
        </div>
        <div className="stat-card">
          <FaUsers />
          <span className="stat-number">12</span>
          <span className="stat-label">Team Members</span>
        </div>
        <div className="stat-card">
          <FaVideo />
          <span className="stat-number">8</span>
          <span className="stat-label">Video Calls</span>
        </div>
      </div>

      <div className="meetings-grid">
        <h2>Upcoming Meetings</h2>
        {getUpcomingMeetings().length === 0 ? (
          <div className="empty-state">
            <FaCalendar className="empty-icon" />
            <h3>No upcoming meetings</h3>
            <p>Schedule a meeting to get started</p>
          </div>
        ) : (
          <div className="meetings-list">
            {getUpcomingMeetings().map(meeting => (
              <div key={meeting.id} className="meeting-card">
                <div className="meeting-info">
                  <h3>{meeting.title}</h3>
                  <p className="meeting-description">{meeting.description}</p>
                  
                  <div className="meeting-details">
                    <div className="detail-item">
                      <FaCalendar />
                      <span>{formatDate(meeting.date)}</span>
                    </div>
                    <div className="detail-item">
                      <FaClock />
                      <span>{meeting.time} ({meeting.duration} min)</span>
                    </div>
                    <div className="detail-item">
                      {meeting.type === 'video' ? <FaVideo /> : <FaMapMarker />}
                      <span>
                        {meeting.type === 'video' ? 'Video Call' : 
                         meeting.type === 'in-person' ? 'In-Person' : 'Hybrid'}
                      </span>
                    </div>
                    <div className="detail-item">
                      <FaUsers />
                      <span>{meeting.participants.length} participants</span>
                    </div>
                  </div>

                  {meeting.type === 'video' && meeting.room && (
                    <div className="meeting-link">
                      <span>Meeting Room: {meeting.room}</span>
                    </div>
                  )}

                  {meeting.type === 'in-person' && meeting.location && (
                    <div className="meeting-location">
                      <FaMapMarker />
                      <span>{meeting.location}</span>
                    </div>
                  )}
                </div>

                <div className="meeting-actions">
                  {(meeting.type === 'video' || meeting.type === 'hybrid') && meeting.room && (
                    <button 
                      className="btn-join"
                      onClick={() => handleJoinMeeting(meeting)}
                    >
                      Join Meeting
                    </button>
                  )}
                  <button 
                    className="btn-edit"
                    onClick={() => console.log('Edit meeting:', meeting)}
                  >
                    <FaEdit />
                  </button>
                  <button 
                    className="btn-delete"
                    onClick={() => handleDeleteMeeting(meeting.id)}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create Meeting Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Schedule New Meeting</h2>
              <button 
                className="modal-close"
                onClick={() => setShowCreateModal(false)}
              >
                ×
              </button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label>Meeting Title</label>
                <input
                  type="text"
                  value={newMeeting.title}
                  onChange={(e) => setNewMeeting({...newMeeting, title: e.target.value})}
                  placeholder="Enter meeting title"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={newMeeting.description}
                  onChange={(e) => setNewMeeting({...newMeeting, description: e.target.value})}
                  placeholder="Enter meeting description"
                  rows="3"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    value={newMeeting.date}
                    onChange={(e) => setNewMeeting({...newMeeting, date: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Time</label>
                  <input
                    type="time"
                    value={newMeeting.time}
                    onChange={(e) => setNewMeeting({...newMeeting, time: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Duration (minutes)</label>
                  <input
                    type="number"
                    value={newMeeting.duration}
                    onChange={(e) => setNewMeeting({...newMeeting, duration: parseInt(e.target.value)})}
                    min="15"
                    step="15"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Meeting Type</label>
                <select
                  value={newMeeting.type}
                  onChange={(e) => setNewMeeting({...newMeeting, type: e.target.value})}
                >
                  <option value="video">Video Call</option>
                  <option value="in-person">In-Person</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>

              {newMeeting.type === 'video' && (
                <div className="form-group">
                  <label>Meeting Room URL</label>
                  <input
                    type="url"
                    value={newMeeting.room}
                    onChange={(e) => setNewMeeting({...newMeeting, room: e.target.value})}
                    placeholder="https://meet.google.com/abc-def-ghi"
                  />
                </div>
              )}

              {newMeeting.type === 'in-person' && (
                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    value={newMeeting.location}
                    onChange={(e) => setNewMeeting({...newMeeting, location: e.target.value})}
                    placeholder="Enter meeting location"
                  />
                </div>
              )}

              {newMeeting.type === 'hybrid' && (
                <>
                  <div className="form-group">
                    <label>Meeting Room URL</label>
                    <input
                      type="url"
                      value={newMeeting.room}
                      onChange={(e) => setNewMeeting({...newMeeting, room: e.target.value})}
                      placeholder="https://meet.google.com/abc-def-ghi"
                    />
                  </div>
                  <div className="form-group">
                    <label>Physical Location</label>
                    <input
                      type="text"
                      value={newMeeting.location}
                      onChange={(e) => setNewMeeting({...newMeeting, location: e.target.value})}
                      placeholder="Enter physical location"
                    />
                  </div>
                </>
              )}

              <div className="form-group">
                <label>Participants</label>
                <input
                  type="text"
                  value={newMeeting.participants.join(', ')}
                  onChange={(e) => setNewMeeting({
                    ...newMeeting, 
                    participants: e.target.value.split(',').map(p => p.trim()).filter(p => p)
                  })}
                  placeholder="Enter participant names, separated by commas"
                />
              </div>
            </div>

            <div className="modal-footer">
              <button 
                className="btn-cancel"
                onClick={() => setShowCreateModal(false)}
              >
                Cancel
              </button>
              <button 
                className="btn-create-meeting"
                onClick={handleCreateMeeting}
                disabled={!newMeeting.title || !newMeeting.date || !newMeeting.time}
              >
                <FaBell /> Schedule Meeting
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Meeting;
