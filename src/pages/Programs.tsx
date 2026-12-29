import { useState } from 'react';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { ProgramCard } from '../components/Cards';
import { programs } from '../data/mockData';
import './pages.css';

export default function Programs() {
  const [filter, setFilter] = useState('ALL');
  
  const categories = ['ALL', ...Array.from(new Set(programs.map(p => p.category)))];
  
  const filteredPrograms = filter === 'ALL' 
    ? programs 
    : programs.filter(p => p.category === filter);

  return (
    <PageTransition>
      <div className="page-header">
        <div className="container">
          <ScrollReveal>
            <h1 className="page-title">PROGRAMS THAT<br/>MAKE TECHNOLOGY REAL.</h1>
            <p className="page-subtitle">
              Commercial publishing series and hands-on learning programs designed to master emerging AI, robotics, drone, and IoT technologies.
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
            {filteredPrograms.map((program, index) => (
              <ScrollReveal key={program.id} delay={(index % 6) * 0.1}>
                <ProgramCard program={program} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
