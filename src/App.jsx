import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes, FaPlus, FaEye, FaUser, FaCalendar, FaUsers, FaVideo, FaSignInAlt, FaSignOutAlt } from 'react-icons/fa';
import './App.css';
import logo from './assets/images/the.png';
import chatIcon from './assets/images/chat.png';
import greatestTeam1 from './assets/images/team1.jpg';
import greatestTeam2 from './assets/images/our_team.jpg';
import greatestTeam3 from './assets/images/gogogoteam.jpg';
import greatestTeam4 from './assets/images/lo ve_team.jpg';
import greatestTeam5 from './assets/images/team2.jpg';
import chilengwe_image from './assets/images/chilengwe.jpg';
import zakia_image from './assets/images/the.png';
import josebert_image from './assets/images/the.png';
import mariam_image from './assets/images/the.png';
import davis_image from './assets/images/davis_bubelwa.jpg';
import clara_image from './assets/images/the.png';
import lukas_image from './assets/images/the.png';
import evance_image from './assets/images/the.png';
import kundi_image from './assets/images/the.png';
import asifiwe_image from './assets/images/the.png';
import daud_image from './assets/images/the.png';
import method_image from './assets/images/the.png';
import project1 from './assets/images/the.png';
import project2 from './assets/images/the.png';
import placeholder from './assets/images/the.png';
import userprofile from './assets/images/the.png';
import Chat from './chat';
import CalendarComponent from './Calendar';
import Login from './Login';
import Register from './Register';
import Signup from './signup';
import UserProfile from './UserProfile';
import Collaborators from './Collaborators';
import Meeting from './Meeting';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

function MainApp() {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);
  
  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  const [activeSection, setActiveSection] = useState('home');
  const [scrollY, setScrollY] = useState(0);
  const [currentImage, setCurrentImage] = useState(0);
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "DO IT POSSIBLE",
      description: "3D Animation Project from 4th August to 4th September no excuse",
      image: project1,
      files: [],
      progress: 65,
      deadline: "2025-09-04",
      team: ["Method Mkoma", "Zakia Mfinanga", "Davis Bubelwa"]
    },
    {
      id: 2,
      title: "AFRICAN VENTURE",
      description: "Cultural exploration animation series",
      image: project2,
      files: [],
      progress: 40,
      deadline: "2025-10-15",
      team: ["Chilengwe Siachalwe", "Mariam Ngoi"]
    }
  ]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    image: project1,
    files: [],
    progress: 0,
    deadline: '',
    team: []
  });
  const [showProfileModal, setShowProfileModal] = useState(null);
  const [showProjectFiles, setShowProjectFiles] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const heroRef = useRef(null);
  const navigate = useNavigate();

  const teamMembers = [
    { name: 'Chilengwe Siachalwe', role: 'Chairperson', image: chilengwe_image },
    { name: 'Zakia Mfinanga', role: 'Vice Chairperson', image: zakia_image },
    { name: 'Josebert Fredy', role: 'Secretary', image: josebert_image },
    { name: 'Mariam Ngoi', role: 'Treasurer', image: mariam_image },
    { name: 'Davis Bubelwa', role: 'Design & Art Supervisor', image: davis_image },
    { name: 'Clara Millinga', role: 'Marketing & Sales Manager', image: clara_image },
    { name: 'Lukas Siyame', role: 'Research & Trend Analyst', image: lukas_image },
    { name: 'Evance Mosha', role: 'Project Optimizer', image: evance_image },
    { name: 'Kundi Thomas', role: 'Discipline', image: kundi_image },
    { name: 'Asifiwe Nelson', role: 'Technical Support & Tools Manager', image: asifiwe_image },
    { name: 'Daud Sospeter', role: 'Coordinator', image: daud_image },
    { name: 'Method Mkoma', role: 'Collaboration Officer', image: method_image },
  ];

  const carouselImages = [greatestTeam1, greatestTeam2, greatestTeam3, greatestTeam4, greatestTeam5];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % carouselImages.length);
    }, 12000);
    return () => clearInterval(interval);
  }, [carouselImages.length]);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const nav = document.querySelector('.floating-nav');
      if (nav) {
        if (window.scrollY > 100) {
          nav.classList.add('scrolled');
        } else {
          nav.classList.remove('scrolled');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (section) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddProject = () => {
    if (newProject.title && newProject.description && newProject.deadline) {
      setProjects([...projects, { ...newProject, id: projects.length + 1, team: newProject.team.split(',').map(name => name.trim()) }]);
      setNewProject({ title: '', description: '', image: project1, files: [], progress: 0, deadline: '', team: [] });
      setShowAddForm(false);
    }
  };

  const handleDeleteProject = (id) => {
    setProjects(projects.filter(project => project.id !== id));
  };

  const handleFileUpload = async (e) => {
    if (!user) {
      alert('Please login first to upload files');
      navigate('/login');
      return;
    }
    
    const files = Array.from(e.target.files);
    const uploadedFiles = [];
    
    for (const file of files) {
      try {
        const formData = new FormData();
        formData.append('file', file);
        
        const response = await fetch(`${API_BASE_URL}/api/projects/1/upload/`, {
          method: 'POST',
          body: formData,
          credentials: 'include'
        });
        
        if (response.ok) {
          const uploadedFile = await response.json();
          uploadedFiles.push({
            name: uploadedFile.name,
            url: `${API_BASE_URL}${uploadedFile.file}`,
            type: file.type
          });
        } else {
          console.error('File upload failed:', response.statusText);
        }
      } catch (error) {
        console.error('Error uploading file:', error);
      }
    }
    
    setNewProject({ ...newProject, files: uploadedFiles });
  };

  const handleViewProfile = (member) => {
    setShowProfileModal(member);
  };

  const handleViewProjectFiles = (project) => {
    setShowProjectFiles(project);
  };

  return (
    <div className="app-container">
      <nav className={`floating-nav ${scrollY > 100 ? 'scrolled' : ''}`}>
        <button 
          className="mobile-menu-button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
        <div className="nav-logo">
          <motion.img
            src={logo}
            alt="The Greatest Logo"
            className="logo-img"
            whileHover={{ scale: 1.2, rotate: 360 }}
            transition={{ duration: 0.5 }}
            onError={(e) => { e.target.src = placeholder; }}
          />
          <span className="logo-text">THE GREAT</span>
        </div>
        
        <div className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <motion.button
            onClick={() => scrollToSection('home')}
            className={activeSection === 'home' ? 'active' : ''}
            whileHover={{ scale: 1.1, boxShadow: '0 0 15px var(--greatest-purple-light)' }}
            transition={{ duration: 0.3 }}
          >
            Home
          </motion.button>
          <motion.button
            onClick={() => scrollToSection('team')}
            className={activeSection === 'team' ? 'active' : ''}
            whileHover={{ scale: 1.1, boxShadow: '0 0 15px var(--greatest-purple-light)' }}
            transition={{ duration: 0.3 }}
          >
            Our Team
          </motion.button>
          <motion.button
            onClick={() => scrollToSection('projects')}
            className={activeSection === 'projects' ? 'active' : ''}
            whileHover={{ scale: 1.1, boxShadow: '0 0 15px var(--greatest-purple-light)' }}
            transition={{ duration: 0.3 }}
          >
            Projects
          </motion.button>
          <motion.button
            onClick={() => {
              navigate('/chat');
              setActiveSection('chat');
            }}
            className={activeSection === 'chat' ? 'active' : ''}
            whileHover={{ scale: 1.1, boxShadow: '0 0 15px var(--greatest-purple-light)' }}
            transition={{ duration: 0.3 }}
          >
            Team Chat
          </motion.button>
          <motion.button
            onClick={() => navigate('/calendar')}
            className={activeSection === 'calendar' ? 'active' : ''}
            whileHover={{ scale: 1.1, boxShadow: '0 0 15px var(--greatest-purple-light)' }}
            transition={{ duration: 0.3 }}
          >
            <FaCalendar /> Calendar
          </motion.button>
          <motion.button
            onClick={() => navigate('/collaborators')}
            className={activeSection === 'collaborators' ? 'active' : ''}
            whileHover={{ scale: 1.1, boxShadow: '0 0 15px var(--greatest-purple-light)' }}
            transition={{ duration: 0.3 }}
          >
            <FaUsers /> Collaborators
          </motion.button>
          <motion.button
            onClick={() => navigate('/meetings')}
            className={activeSection === 'meetings' ? 'active' : ''}
            whileHover={{ scale: 1.1, boxShadow: '0 0 15px var(--greatest-purple-light)' }}
            transition={{ duration: 0.3 }}
          >
            <FaVideo /> Meetings
          </motion.button>
          {user ? (
            <motion.button
              onClick={handleLogout}
              className={activeSection === 'logout' ? 'active' : ''}
              whileHover={{ scale: 1.1, boxShadow: '0 0 15px var(--greatest-purple-light)' }}
              transition={{ duration: 0.3 }}
            >
              <FaSignOutAlt /> Logout
            </motion.button>
          ) : (
            <motion.button
              onClick={() => navigate('/login')}
              className={activeSection === 'login' ? 'active' : ''}
              whileHover={{ scale: 1.1, boxShadow: '0 0 15px var(--greatest-purple-light)' }}
              transition={{ duration: 0.3 }}
            >
              <FaSignInAlt /> Login
            </motion.button>
          )}
        </div>
        <motion.div
          className="user-profile"
          onClick={() => setShowUserDropdown(!showUserDropdown)}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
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
                whileHover={{ scale: 1.1, backgroundColor: '#6b21a8' }}
                transition={{ duration: 0.3 }}
              >
                View Profile
              </motion.button>
              <motion.button
                onClick={() => alert('Logout clicked')}
                whileHover={{ scale: 1.1, backgroundColor: '#6b21a8' }}
                transition={{ duration: 0.3 }}
              >
                Logout
              </motion.button>
            </div>
          )}
        </motion.div>
      </nav>

      <section className="hero" id="home" ref={heroRef}>
        <div className="hero-carousel">
          {carouselImages.map((image, index) => (
            <motion.img
              key={index}
              src={image}
              alt={`Team Image ${index + 1}`}
              className={`carousel-image ${index === currentImage ? 'active' : ''}`}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: index === currentImage ? 0.6 : 0, x: index === currentImage ? 0 : 100 }}
              transition={{ duration: 0.8 }}
              onError={(e) => { e.target.src = placeholder; }}
            />
          ))}
        </div>
        <div className="hero-content">
          <motion.h1 
            className="hero-title"
            initial={{ width: 0 }}
            animate={{ width: 'auto' }}
            transition={{ duration: 2, ease: 'easeInOut' }}
          >
            {Array.from("THE GREATEST WITH GOD RISE BEYOND LIMITS").map((char, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.05, delay: index * 0.05 }}
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>
          <motion.div
            className="advertisement"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2 }}
          >
            Welcome to 11 Nov 2025 Do it possible first launch
          </motion.div>
        </div>
      </section>

      <section className="projects-section" id="projects">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 80 }}
        >
          OUR GREATEST PROJECTS
        </motion.h2>
        
        <motion.button
          className="add-project-btn"
          onClick={() => setShowAddForm(!showAddForm)}
          whileHover={{ scale: 1.1, boxShadow: '0 0 15px var(--greatest-purple-light)' }}
          transition={{ duration: 0.3 }}
        >
          <FaPlus /> Add New Project
        </motion.button>

        {showAddForm && (
          <motion.div
            className="project-form"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
          >
            <input
              type="text"
              placeholder="Project Title"
              value={newProject.title}
              onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
            />
            <textarea
              placeholder="Project Description"
              value={newProject.description}
              onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
            />
            <select
              value={newProject.image}
              onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
            >
              <option value={project1}>the.png</option>
              <option value={project2}>project2.png</option>
            </select>
            <input
              type="file"
              accept="image/*,.pdf,.doc,.docx"
              multiple
              onChange={handleFileUpload}
            />
            <input
              type="number"
              placeholder="Progress (%)"
              value={newProject.progress}
              onChange={(e) => setNewProject({ ...newProject, progress: Number(e.target.value) })}
            />
            <input
              type="date"
              value={newProject.deadline}
              onChange={(e) => setNewProject({ ...newProject, deadline: e.target.value })}
            />
            <input
              type="text"
              placeholder="Team Members (comma-separated)"
              value={newProject.team.join(', ')}
              onChange={(e) => setNewProject({ ...newProject, team: e.target.value.split(',').map(name => name.trim()) })}
            />
            <motion.button
              onClick={handleAddProject}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              Save Project
            </motion.button>
          </motion.div>
        )}

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2, type: 'spring', stiffness: 100 }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px var(--greatest-purple-light)' }}
            >
              <img
                src={project.image}
                alt={project.title}
                onError={(e) => { e.target.src = placeholder; }}
              />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p>Progress: {project.progress}%</p>
              <p>Deadline: {project.deadline}</p>
              <p>Team: {project.team.join(', ')}</p>
              <div className="project-actions">
                <motion.button
                  className="view-project-btn"
                  onClick={() => handleViewProjectFiles(project)}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <FaEye /> View Files
                </motion.button>
                <motion.button
                  className="delete-project-btn"
                  onClick={() => handleDeleteProject(project.id)}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  Delete
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="team-section" id="team">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 80 }}
        >
          MEET THE GREATEST TEAM
        </motion.h2>
        
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              className="team-card"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2, type: 'spring', stiffness: 100 }}
              whileHover={{ scale: 1.1, boxShadow: '0 0 20px var(--greatest-purple-light)' }}
            >
              <div
                className="member-image"
                style={{ backgroundImage: `url(${member.image})` }}
                onError={(e) => { e.target.style.backgroundImage = `url(${placeholder})`; }}
              />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
              <motion.button
                className="view-profile-btn"
                onClick={() => handleViewProfile(member)}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <FaEye /> View Profile
              </motion.button>
            </motion.div>
          ))}
        </div>
      </section>

      {showProfileModal && (
        <motion.div
          className="modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="modal-content">
            <motion.button
              className="close-modal"
              onClick={() => setShowProfileModal(null)}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              <FaTimes />
            </motion.button>
            <img
              src={showProfileModal.image}
              alt={showProfileModal.name}
              className="modal-image"
              onError={(e) => { e.target.src = placeholder; }}
            />
            <h3>{showProfileModal.name}</h3>
            <p>{showProfileModal.role}</p>
          </div>
        </motion.div>
      )}

      {showProjectFiles && (
        <motion.div
          className="modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="modal-content">
            <motion.button
              className="close-modal"
              onClick={() => setShowProjectFiles(null)}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              <FaTimes />
            </motion.button>
            <h3>{showProjectFiles.title} Files</h3>
            {showProjectFiles.files.length > 0 ? (
              showProjectFiles.files.map((file, index) => (
                <div key={index} className="file-preview">
                  {file.type.startsWith('image/') ? (
                    <img src={file.url} alt={file.name} className="file-image" />
                  ) : (
                    <a href={file.url} target="_blank" rel="noopener noreferrer">{file.name}</a>
                  )}
                </div>
              ))
            ) : (
              <p>No files uploaded.</p>
            )}
          </div>
        </motion.div>
      )}

      <motion.div
        className="floating-chat"
        onClick={() => {
          navigate('/chat');
          setActiveSection('chat');
        }}
        whileHover={{ scale: 1.3, rotate: 360 }}
        transition={{ duration: 0.5, type: 'spring', stiffness: 120 }}
      >
        <img
          src={chatIcon}
          alt="Team Chat"
          onError={(e) => { e.target.src = placeholder; }}
        />
      </motion.div>

      <footer className="main-footer">
        <div className="footer-content">
          <div className="footer-logo">
            <motion.img
              src={logo}
              alt="The Greatest Logo"
              whileHover={{ scale: 1.2, rotate: 360 }}
              transition={{ duration: 0.5 }}
              onError={(e) => { e.target.src = placeholder; }}
            />
            <p>RISE BEYOND LIMITS</p>
          </div>
          <div className="footer-links">
            <motion.a
              href="#home"
              whileHover={{ color: 'var(--greatest-purple-light)', scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              Home
            </motion.a>
            <motion.a
              href="#team"
              whileHover={{ color: 'var(--greatest-purple-light)', scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              Our Team
            </motion.a>
            <motion.a
              href="#projects"
              whileHover={{ color: 'var(--greatest-purple-light)', scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              Projects
            </motion.a>
            <motion.a
              href="/chat"
              whileHover={{ color: 'var(--greatest-purple-light)', scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              Team Chat
            </motion.a>
            <motion.a
              href="/calendar"
              whileHover={{ color: 'var(--greatest-purple-light)', scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              Calendar
            </motion.a>
          </div>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} THE GREATEST TEAM. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainApp />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/calendar" element={<CalendarComponent />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/user-profile" element={<UserProfile />} />
        <Route path="/collaborators" element={<Collaborators />} />
        <Route path="/meetings" element={<Meeting />} />
      </Routes>
    </Router>
  );
}

export default App;