import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

export function ProjectsWindow() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with React, Node.js, and Stripe integration',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: '💻',
      github: '#',
      live: '#'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative project management tool with real-time updates',
      tech: ['Vue.js', 'Socket.io', 'PostgreSQL'],
      image: '📋',
      github: '#',
      live: '#'
    },
    {
      title: 'Weather Dashboard',
      description: 'Beautiful weather app with location-based forecasts and alerts',
      tech: ['React', 'TypeScript', 'OpenWeather API'],
      image: '🌤️',
      github: '#',
      live: '#'
    },
    {
      title: 'Portfolio CMS',
      description: 'Content management system for creative professionals',
      tech: ['Next.js', 'Supabase', 'Tailwind'],
      image: '🎨',
      github: '#',
      live: '#'
    }
  ];

  return (
    <div className="p-4 font-mono">
      <h2 className="text-lg font-bold mb-4 text-gray-800">Featured Projects</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
        {projects.map((project, index) => (
          <div key={index} className="border-2 border-gray-400 p-3 bg-white" style={{ borderStyle: 'inset' }}>
            <div className="flex items-start space-x-3">
              <div className="text-2xl">{project.image}</div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-800 mb-1">{project.title}</h3>
                <p className="text-xs text-gray-700 mb-2">{project.description}</p>
                
                <div className="flex flex-wrap gap-1 mb-2">
                  {project.tech.map((tech, techIndex) => (
                    <span 
                      key={techIndex} 
                      className="px-2 py-1 bg-gray-200 border border-gray-400 text-xs"
                      style={{ borderStyle: 'outset' }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-2">
                  <button 
                    className="px-2 py-1 bg-gray-200 border border-gray-400 text-xs flex items-center hover:bg-gray-300"
                    style={{ borderStyle: 'outset' }}
                  >
                    <Github size={12} className="mr-1" />
                    Code
                  </button>
                  <button 
                    className="px-2 py-1 bg-gray-200 border border-gray-400 text-xs flex items-center hover:bg-gray-300"
                    style={{ borderStyle: 'outset' }}
                  >
                    <ExternalLink size={12} className="mr-1" />
                    Live
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}