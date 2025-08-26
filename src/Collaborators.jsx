import { useState } from 'react';
import { FaSearch, FaEnvelope, FaPhone, FaMapMarker, FaLinkedin, FaGithub, FaGlobe, FaEye, FaComment, FaProjectDiagram } from 'react-icons/fa';
import './Collaborators.css';

const Collaborators = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMember, setSelectedMember] = useState(null);

  const teamMembers = [
    {
      id: 1,
      name: 'Method Mkoma',
      role: 'Lead Animator',
      image: '/src/assets/images/chilengwe.jpg',
      email: 'method.mkoma@example.com',
      phone: '+255 123 456 789',
      location: 'Dar es Salaam, Tanzania',
      bio: 'Passionate animator with 5+ years of experience in character animation and project leadership.',
      linkedin: 'methodmkoma',
      github: 'methodmkoma',
      website: 'methodmkoma.com',
      skills: ['Animation', 'Character Design', 'Project Management', 'Team Leadership'],
      projects: 24,
      contributions: 156,
      rating: 4.9,
      joinDate: '2023-01-15',
      media: [
        { type: 'image', url: '/src/assets/images/team1.jpg', title: 'Character Design' },
        { type: 'blend', url: '/src/assets/images/uploads_files_305855_Alienware_18_Bi.blend', title: 'Alienware Model' },
        { type: 'max', url: '/src/assets/images/uploads_files_384690_G63_obj.max', title: 'G63 Object' }
      ]
    },
    {
      id: 2,
      name: 'Chilengwe Siachalwe',
      role: 'Animator',
      image: '/src/assets/images/chilengwe.jpg',
      email: 'chilengwe@example.com',
      phone: '+255 987 654 321',
      location: 'Dar es Salaam, Tanzania',
      bio: 'Creative animator specializing in 3D character animation and motion graphics.',
      skills: ['3D Animation', 'Motion Graphics', 'Rigging', 'Visual Effects'],
      projects: 18,
      contributions: 89,
      rating: 4.7,
      joinDate: '2023-02-10'
    },
    {
      id: 3,
      name: 'Zakia Mfinanga',
      role: 'Game Developer',
      image: '/src/assets/images/team2.jpeg',
      email: 'zakia@example.com',
      phone: '+255 555 123 456',
      location: 'Dar es Salaam, Tanzania',
      bio: 'Full-stack game developer with expertise in Unity and Unreal Engine.',
      skills: ['Unity', 'Unreal Engine', 'C#', 'C++', 'Game Design'],
      projects: 15,
      contributions: 67,
      rating: 4.8,
      joinDate: '2023-01-20'
    },
    {
      id: 4,
      name: 'Mariam Ngoi',
      role: 'Educator',
      image: '/src/assets/images/team4.png',
      email: 'mariam@example.com',
      phone: '+255 777 888 999',
      location: 'Dar es Salaam, Tanzania',
      bio: 'Education specialist focusing on gamified learning experiences.',
      skills: ['Education', 'Curriculum Design', 'Gamification', 'Instructional Design'],
      projects: 12,
      contributions: 45,
      rating: 4.6,
      joinDate: '2023-03-05'
    },
    {
      id: 5,
      name: 'Josebert Fredy',
      role: 'Lead Animator',
      image: '/src/assets/images/team.jpeg',
      email: 'josebert@example.com',
      phone: '+255 333 444 555',
      location: 'Dar es Salaam, Tanzania',
      bio: 'Senior animator with expertise in both 2D and 3D animation techniques.',
      skills: ['2D Animation', '3D Animation', 'Storyboarding', 'Direction'],
      projects: 30,
      contributions: 201,
      rating: 5.0,
      joinDate: '2023-01-01'
    }
  ];

  const filteredMembers = teamMembers.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleViewProfile = (member) => {
    setSelectedMember(member);
  };

  const handleCloseModal = () => {
    setSelectedMember(null);
  };

  return (
    <div className="collaborators-container">
      <div className="collaborators-header">
        <h1>Team Collaborators</h1>
        <p>Meet the talented individuals behind our amazing projects</p>
      </div>

      <div className="search-section">
        <div className="search-input">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by name, role, or skills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="search-stats">
          <span>{filteredMembers.length} team members found</span>
        </div>
      </div>

      <div className="collaborators-grid">
        {filteredMembers.map(member => (
          <div key={member.id} className="collaborator-card">
            <div className="member-image">
              <div 
                className="avatar"
                style={{ backgroundImage: `url(${member.image})` }}
              ></div>
              <div className="online-status"></div>
            </div>

            <div className="member-info">
              <h3>{member.name}</h3>
              <p className="role">{member.role}</p>
              <div className="skills">
                {member.skills.slice(0, 3).map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                ))}
                {member.skills.length > 3 && (
                  <span className="skill-more">+{member.skills.length - 3} more</span>
                )}
              </div>
            </div>

            <div className="member-stats">
              <div className="stat">
                <FaProjectDiagram />
                <span>{member.projects} projects</span>
              </div>
              <div className="stat">
                <FaComment />
                <span>{member.contributions} contributions</span>
              </div>
              <div className="rating">
                <div className="stars">
                  {'★'.repeat(Math.floor(member.rating))}
                  {member.rating % 1 >= 0.5 && '⭐'}
                </div>
                <span>{member.rating}</span>
              </div>
            </div>

            <div className="member-actions">
              <button 
                className="btn-view"
                onClick={() => handleViewProfile(member)}
              >
                <FaEye /> View Profile
              </button>
              <button className="btn-contact">
                <FaEnvelope /> Contact
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Member Detail Modal */}
      {selectedMember && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedMember.name}</h2>
              <button className="modal-close" onClick={handleCloseModal}>
                ×
              </button>
            </div>

            <div className="modal-body">
              <div className="member-profile">
                <div className="profile-image">
                  <div 
                    className="avatar-large"
                    style={{ backgroundImage: `url(${selectedMember.image})` }}
                  ></div>
                </div>

                <div className="profile-details">
                  <h3>{selectedMember.role}</h3>
                  <p className="bio">{selectedMember.bio}</p>

                  <div className="contact-info">
                    <div className="contact-item">
                      <FaEnvelope />
                      <span>{selectedMember.email}</span>
                    </div>
                    <div className="contact-item">
                      <FaPhone />
                      <span>{selectedMember.phone}</span>
                    </div>
                    <div className="contact-item">
                      <FaMapMarker />
                      <span>{selectedMember.location}</span>
                    </div>
                  </div>

                  <div className="social-links">
                    {selectedMember.linkedin && (
                      <a href={`https://linkedin.com/in/${selectedMember.linkedin}`} className="social-link">
                        <FaLinkedin /> LinkedIn
                      </a>
                    )}
                    {selectedMember.github && (
                      <a href={`https://github.com/${selectedMember.github}`} className="social-link">
                        <FaGithub /> GitHub
                      </a>
                    )}
                    {selectedMember.website && (
                      <a href={`https://${selectedMember.website}`} className="social-link">
                        <FaGlobe /> Website
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="skills-section">
                <h4>Skills & Expertise</h4>
                <div className="skills-grid">
                  {selectedMember.skills.map((skill, index) => (
                    <span key={index} className="skill-tag-large">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="stats-section">
                <h4>Performance Metrics</h4>
                <div className="stats-grid">
                  <div className="stat-card">
                    <FaProjectDiagram />
                    <span className="stat-number">{selectedMember.projects}</span>
                    <span className="stat-label">Projects</span>
                  </div>
                  <div className="stat-card">
                    <FaComment />
                    <span className="stat-number">{selectedMember.contributions}</span>
                    <span className="stat-label">Contributions</span>
                  </div>
                  <div className="stat-card">
                    <span className="stat-number">{selectedMember.rating}</span>
                    <span className="stat-label">Rating</span>
                  </div>
                  <div className="stat-card">
                    <span className="stat-number">
                      {new Date(selectedMember.joinDate).toLocaleDateString()}
                    </span>
                    <span className="stat-label">Joined</span>
                  </div>
                </div>
              </div>

              {selectedMember.media && selectedMember.media.length > 0 && (
                <div className="media-section">
                  <h4>Recent Work</h4>
                  <div className="media-grid">
                    {selectedMember.media.map((item, index) => (
                      <div key={index} className="media-item">
                        <div className="media-thumbnail">
                          {item.type === 'image' ? (
                            <img src={item.url} alt={item.title} />
                          ) : (
                            <div className="file-icon">
                              {item.type.toUpperCase()}
                            </div>
                          )}
                        </div>
                        <span className="media-title">{item.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn-primary">
                <FaEnvelope /> Send Message
              </button>
              <button className="btn-secondary">
                <FaComment /> Start Collaboration
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Collaborators;
