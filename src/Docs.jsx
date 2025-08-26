import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Docs.css';
import placeholder from './assets/images/the.png';

const ProjectContext = React.createContext();

function Docs() {
  const navigate = useNavigate();
  const projects = useContext(ProjectContext) || [
    {
      id: 1,
      title: "DO IT POSSIBLE",
      description: "3D Animation Project from 4th August to 4th September no excuse",
      image: placeholder,
      files: [],
      progress: 65,
      deadline: "2025-09-04",
      team: ["Method Mkoma", "Zakia Mfinanga", "Davis Bubelwa"]
    },
    {
      id: 2,
      title: "AFRICAN VENTURE",
      description: "Cultural exploration animation series",
      image: placeholder,
      files: [],
      progress: 40,
      deadline: "2025-10-15",
      team: ["Chilengwe Siachalwe", "Mariam Ngoi"]
    }
  ]; // Fallback data if context is not set

  return (
    <div className="docs-container">
      <div className="docs-header">
        <motion.button
          className="back-button"
          onClick={() => navigate('/')}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        >
          <FaArrowLeft />
        </motion.button>
        <h1 className="docs-title">Project Documentation</h1>
      </div>
      <div className="docs-content">
        {projects.length > 0 ? (
          projects.map((project) => (
            <motion.div
              key={project.id}
              className="project-doc"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="project-image"
                onError={(e) => { e.target.src = placeholder; }}
              />
              <div className="project-details">
                <h2>{project.title}</h2>
                <p><strong>Description:</strong> {project.description}</p>
                <p><strong>Progress:</strong> {project.progress}%</p>
                <p><strong>Deadline:</strong> {project.deadline}</p>
                <p><strong>Team:</strong> {project.team.join(', ')}</p>
                {project.files.length > 0 && (
                  <div className="project-files">
                    <h3>Attached Files:</h3>
                    {project.files.map((file, index) => (
                      <a
                        key={index}
                        href={file.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="file-link"
                      >
                        {file.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))
        ) : (
          <p className="no-projects">No projects available.</p>
        )}
      </div>
    </div>
  );
}

// Context Provider to wrap App (add this to App.jsx)
export { Docs, ProjectContext };