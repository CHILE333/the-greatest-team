import { useState } from 'react';
import { FaCamera, FaSave, FaEdit, FaLock, FaEnvelope, FaPhone, FaMapMarker, FaLinkedin, FaGithub, FaGlobe } from 'react-icons/fa';
import './UserProfile.css';

const UserProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    name: 'Method Mkoma',
    role: 'Lead Animator',
    email: 'method.mkoma@example.com',
    phone: '+255 123 456 789',
    location: 'Dar es Salaam, Tanzania',
    bio: 'Passionate animator and team lead with 5+ years of experience in character animation and project management.',
    linkedin: 'methodmkoma',
    github: 'methodmkoma',
    website: 'methodmkoma.com',
    skills: ['Animation', 'Character Design', 'Project Management', 'Team Leadership'],
    projectsCompleted: 24,
    teamMembers: 12,
    joinDate: '2023-01-15'
  });

  const [tempData, setTempData] = useState({ ...userData });

  const handleInputChange = (e) => {
    setTempData({
      ...tempData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    setUserData({ ...tempData });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempData({ ...userData });
    setIsEditing(false);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Handle image upload logic here
      console.log('Image uploaded:', file.name);
    }
  };

  return (
    <div className="user-profile-container">
      <div className="profile-header">
        <h1>User Profile</h1>
        <p>Manage your personal information and preferences</p>
      </div>

      <div className="profile-content">
        {/* Profile Card */}
        <div className="profile-card">
          <div className="profile-image-section">
            <div className="profile-image">
              <div 
                className="avatar"
                style={{ backgroundImage: `url(/src/assets/images/chilengwe.jpg)` }}
              ></div>
              {isEditing && (
                <label className="image-upload-btn">
                  <FaCamera />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                </label>
              )}
            </div>
            <div className="profile-stats">
              <div className="stat">
                <span className="stat-number">{userData.projectsCompleted}</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat">
                <span className="stat-number">{userData.teamMembers}</span>
                <span className="stat-label">Team</span>
              </div>
              <div className="stat">
                <span className="stat-number">5+</span>
                <span className="stat-label">Years</span>
              </div>
            </div>
          </div>

          <div className="profile-actions">
            {isEditing ? (
              <div className="edit-actions">
                <button className="btn-save" onClick={handleSave}>
                  <FaSave /> Save Changes
                </button>
                <button className="btn-cancel" onClick={handleCancel}>
                  Cancel
                </button>
              </div>
            ) : (
              <button className="btn-edit" onClick={() => setIsEditing(true)}>
                <FaEdit /> Edit Profile
              </button>
            )}
          </div>
        </div>

        {/* Profile Details */}
        <div className="profile-details">
          <div className="details-section">
            <h2>Personal Information</h2>
            <div className="details-grid">
              <div className="detail-item">
                <label>Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={tempData.name}
                    onChange={handleInputChange}
                    className="edit-input"
                  />
                ) : (
                  <span>{userData.name}</span>
                )}
              </div>

              <div className="detail-item">
                <label>Role</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="role"
                    value={tempData.role}
                    onChange={handleInputChange}
                    className="edit-input"
                  />
                ) : (
                  <span>{userData.role}</span>
                )}
              </div>

              <div className="detail-item">
                <label><FaEnvelope /> Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={tempData.email}
                    onChange={handleInputChange}
                    className="edit-input"
                  />
                ) : (
                  <span>{userData.email}</span>
                )}
              </div>

              <div className="detail-item">
                <label><FaPhone /> Phone</label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="phone"
                    value={tempData.phone}
                    onChange={handleInputChange}
                    className="edit-input"
                  />
                ) : (
                  <span>{userData.phone}</span>
                )}
              </div>

              <div className="detail-item">
                <label><FaMapMarker /> Location</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="location"
                    value={tempData.location}
                    onChange={handleInputChange}
                    className="edit-input"
                  />
                ) : (
                  <span>{userData.location}</span>
                )}
              </div>

              <div className="detail-item">
                <label>Member Since</label>
                <span>{new Date(userData.joinDate).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <div className="details-section">
            <h2>Bio</h2>
            {isEditing ? (
              <textarea
                name="bio"
                value={tempData.bio}
                onChange={handleInputChange}
                className="edit-textarea"
                rows="4"
              />
            ) : (
              <p className="bio-text">{userData.bio}</p>
            )}
          </div>

          <div className="details-section">
            <h2>Skills & Expertise</h2>
            <div className="skills-container">
              {userData.skills.map((skill, index) => (
                <span key={index} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="details-section">
            <h2>Social Links</h2>
            <div className="social-links">
              <div className="social-link">
                <FaLinkedin />
                {isEditing ? (
                  <input
                    type="text"
                    name="linkedin"
                    value={tempData.linkedin}
                    onChange={handleInputChange}
                    placeholder="LinkedIn username"
                    className="edit-input"
                  />
                ) : (
                  <span>linkedin.com/in/{userData.linkedin}</span>
                )}
              </div>

              <div className="social-link">
                <FaGithub />
                {isEditing ? (
                  <input
                    type="text"
                    name="github"
                    value={tempData.github}
                    onChange={handleInputChange}
                    placeholder="GitHub username"
                    className="edit-input"
                  />
                ) : (
                  <span>github.com/{userData.github}</span>
                )}
              </div>

              <div className="social-link">
                <FaGlobe />
                {isEditing ? (
                  <input
                    type="url"
                    name="website"
                    value={tempData.website}
                    onChange={handleInputChange}
                    placeholder="Website URL"
                    className="edit-input"
                  />
                ) : (
                  <span>{userData.website}</span>
                )}
              </div>
            </div>
          </div>

          <div className="details-section">
            <h2>Security</h2>
            <div className="security-actions">
              <button className="btn-security">
                <FaLock /> Change Password
              </button>
              <button className="btn-security">
                Two-Factor Authentication
              </button>
              <button className="btn-security">
                Privacy Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
