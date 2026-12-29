import { useState } from 'react';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { ProjectCard } from '../components/Cards';
import { projects } from '../data/mockData';
import './pages.css';

export default function Projects() {
  const [filter, setFilter] = useState('ALL');
  
  const categories = ['ALL', 'AI', 'ROBOTICS', 'STEM', 'IOT', 'ELECTRONICS', 'DRONES', '3D PRINTING'];
  
  const filteredProjects = filter === 'ALL' 
    ? projects 
    : projects.filter(p => p.category.toUpperCase() === filter);

  return (
    <PageTransition>
      <div className="page-header">
        <div className="container">
          <ScrollReveal>
            <h1 className="page-title">FROM IDEAS TO<br/>WORKING PROJECTS.</h1>
            <p className="page-subtitle">
              Explore the working AI, robotics, drone, and IoT projects featured in our published catalog.
            </p>
          </ScrollReveal>
        </div>
      </div>
      
      <div className="page-content bg-secondary">
        <div className="container">
          <ScrollReveal delay={0.2}>
            <div className="filter-bar">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  className={`filter-btn ${filter === cat ? 'active' : ''}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid grid-3">
            {filteredProjects.map((project, index) => (
              <ScrollReveal key={project.id} delay={(index % 6) * 0.1}>
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
