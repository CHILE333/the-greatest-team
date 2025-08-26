import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaPaperPlane, FaEllipsisV, FaSearch, FaPaperclip, FaSmile } from 'react-icons/fa';
import './Chat.css';

const Chat = () => {
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [message, setMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Team members data
  const teamMembers = [
    { 
      id: 1, 
      name: 'Method Mkoma', 
      role: 'Lead Animator', 
      image: 'member1.png',
      status: 'online',
      lastSeen: '2:30 PM'
    },
    { 
      id: 2, 
      name: 'Chilengwe Siachalwe', 
      role: 'Animator', 
      image: 'member2.png',
      status: 'online',
      lastSeen: '2:25 PM'
    },
    { 
      id: 3, 
      name: 'Zakia Mfinanga', 
      role: 'Game Developer', 
      image: 'member3.png',
      status: 'away',
      lastSeen: '1:45 PM'
    },
    { 
      id: 4, 
      name: 'Mariam Ngoi', 
      role: 'Educator', 
      image: 'member4.png',
      status: 'online',
      lastSeen: '2:15 PM'
    },
    { 
      id: 5, 
      name: 'Josebert Fredy', 
      role: 'Lead Animator', 
      image: 'member5.png',
      status: 'offline',
      lastSeen: 'Yesterday'
    },
    { 
      id: 6, 
      name: 'Evance Mosha', 
      role: 'Game Designer', 
      image: 'member6.png',
      status: 'online',
      lastSeen: '2:40 PM'
    },
    { 
      id: 7, 
      name: 'Clara Conrad', 
      role: 'Education Specialist', 
      image: 'member7.png',
      status: 'away',
      lastSeen: '12:30 PM'
    },
    { 
      id: 8, 
      name: 'Davis Bubelwa', 
      role: '3D Artist', 
      image: 'member8.png',
      status: 'online',
      lastSeen: '2:20 PM'
    },
    { 
      id: 9, 
      name: 'Kundi Thomas', 
      role: 'Game Programmer', 
      image: 'member9.png',
      status: 'offline',
      lastSeen: 'Yesterday'
    },
    { 
      id: 10, 
      name: 'Lukas Siyame', 
      role: 'Instructional Designer', 
      image: 'member10.png',
      status: 'online',
      lastSeen: '2:35 PM'
    },
    { 
      id: 11, 
      name: 'Asifiwe Nelson', 
      role: 'Animation Director', 
      image: 'member11.png',
      status: 'away',
      lastSeen: '1:15 PM'
    },
    { 
      id: 12, 
      name: 'Daud Sospeter', 
      role: 'Game Tester', 
      image: 'member12.png',
      status: 'online',
      lastSeen: '2:45 PM'
    }
  ];

  // Sample messages
  const [messages, setMessages] = useState({
    1: [
      { id: 1, text: "Hey team! How's the animation progress?", sender: 1, time: '2:30 PM', status: 'read' },
      { id: 2, text: "Going great! Just finished the character rigging.", sender: 2, time: '2:32 PM', status: 'read' },
      { id: 3, text: "Awesome! Send me the latest files when ready.", sender: 1, time: '2:33 PM', status: 'read' }
    ],
    2: [
      { id: 1, text: "Hi Chilengwe! Ready for the meeting?", sender: 2, time: '2:25 PM', status: 'read' },
      { id: 2, text: "Yes, just preparing the presentation.", sender: 1, time: '2:26 PM', status: 'read' }
    ],
    3: [
      { id: 1, text: "Zakia, how's the game development going?", sender: 1, time: '1:45 PM', status: 'read' },
      { id: 2, text: "Smooth! Almost done with level design.", sender: 3, time: '1:47 PM', status: 'read' }
    ]
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, selectedUser]);

  const handleSendMessage = () => {
    if (message.trim() && selectedUser) {
      const newMessage = {
        id: Date.now(),
        text: message,
        sender: 1, // Current user (Method Mkoma as example)
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'sent'
      };

      setMessages(prev => ({
        ...prev,
        [selectedUser.id]: [...(prev[selectedUser.id] || []), newMessage]
      }));

      setMessage('');

      // Simulate reply after 1-3 seconds
      setTimeout(() => {
        const replies = [
          "Got it! Thanks for the update.",
          "I'll check that right away.",
          "Perfect! Moving forward with this.",
          "Great work team!",
          "Let's schedule a meeting to discuss."
        ];

        const replyMessage = {
          id: Date.now() + 1,
          text: replies[Math.floor(Math.random() * replies.length)],
          sender: selectedUser.id,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: 'read'
        };

        setMessages(prev => ({
          ...prev,
          [selectedUser.id]: [...(prev[selectedUser.id] || []), replyMessage]
        }));
      }, 1000 + Math.random() * 2000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const filteredMembers = teamMembers.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!selectedUser) {
    return (
      <div className="chat-container">
        <div className="chat-sidebar">
          <div className="chat-header">
            <div className="header-left">
              <button className="back-button" onClick={() => navigate('/')}>
                <FaArrowLeft />
              </button>
              <h2>Team Chat</h2>
            </div>
            <div className="header-right">
              <button className="icon-button">
                <FaEllipsisV />
              </button>
            </div>
          </div>

          <div className="search-container">
            <div className="search-input">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search team members..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="contacts-list">
            {filteredMembers.map(member => (
              <div
                key={member.id}
                className="contact-item"
                onClick={() => setSelectedUser(member)}
              >
                <div className="contact-avatar">
                  <div 
                    className="avatar-image"
                    style={{ backgroundImage: `url(${member.image})` }}
                  ></div>
                  <div className={`status-indicator ${member.status}`}></div>
                </div>
                <div className="contact-info">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
                <div className="contact-meta">
                  <span className="last-seen">{member.lastSeen}</span>
                  {messages[member.id]?.length > 0 && (
                    <span className="unread-count">{messages[member.id].length}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chat-welcome">
          <div className="welcome-content">
            <h2>Team Collaboration</h2>
            <p>Select a team member to start chatting</p>
            <div className="welcome-icons">
              <div className="welcome-icon">💬</div>
              <div className="welcome-icon">🚀</div>
              <div className="welcome-icon">🎮</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-container">
      <div className="chat-sidebar">
        <div className="chat-header">
          <div className="header-left">
            <button className="back-button" onClick={() => navigate('/')}>
              <FaArrowLeft />
            </button>
            <h2>Team Chat</h2>
          </div>
          <div className="header-right">
            <button className="icon-button">
              <FaEllipsisV />
            </button>
          </div>
        </div>

        <div className="search-container">
          <div className="search-input">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search team members..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="contacts-list">
          {filteredMembers.map(member => (
            <div
              key={member.id}
              className={`contact-item ${selectedUser.id === member.id ? 'active' : ''}`}
              onClick={() => setSelectedUser(member)}
            >
              <div className="contact-avatar">
                <div 
                  className="avatar-image"
                  style={{ backgroundImage: `url(${member.image})` }}
                ></div>
                <div className={`status-indicator ${member.status}`}></div>
              </div>
              <div className="contact-info">
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
              <div className="contact-meta">
                <span className="last-seen">{member.lastSeen}</span>
                {messages[member.id]?.length > 0 && (
                  <span className="unread-count">{messages[member.id].length}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="chat-main">
        <div className="chat-header main-header">
          <div className="header-left">
            <button className="back-button mobile-only" onClick={() => setSelectedUser(null)}>
              <FaArrowLeft />
            </button>
            <div className="user-info">
              <div className="user-avatar">
                <div 
                  className="avatar-image"
                  style={{ backgroundImage: `url(${selectedUser.image})` }}
                ></div>
                <div className={`status-indicator ${selectedUser.status}`}></div>
              </div>
              <div>
                <h3>{selectedUser.name}</h3>
                <p>{selectedUser.role} • {selectedUser.status}</p>
              </div>
            </div>
          </div>
          <div className="header-right">
            <button className="icon-button">
              <FaSearch />
            </button>
            <button className="icon-button">
              <FaEllipsisV />
            </button>
          </div>
        </div>

        <div className="messages-container">
          <div className="messages-list">
            {(messages[selectedUser.id] || []).map(msg => (
              <div
                key={msg.id}
                className={`message ${msg.sender === 1 ? 'sent' : 'received'}`}
              >
                <div className="message-bubble">
                  <p>{msg.text}</p>
                  <div className="message-time">
                    {msg.time}
                    {msg.sender === 1 && (
                      <span className={`message-status ${msg.status}`}>
                        {msg.status === 'read' ? '✓✓' : '✓'}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <div className="message-input-container">
          <button className="attachment-button">
            <FaPaperclip />
          </button>
          <button className="emoji-button">
            <FaSmile />
          </button>
          <div className="message-input-wrapper">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              rows="1"
            />
          </div>
          <button
            className="send-button"
            onClick={handleSendMessage}
            disabled={!message.trim()}
          >
            <FaPaperPlane />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;