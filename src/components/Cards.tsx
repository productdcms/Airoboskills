import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Cards.css';

export function ProgramCard({ program }: { program: any }) {
  return (
    <div className="card program-card">
      <div className="card-image">
        <img src={program.image} alt={program.title} loading="lazy" />
        <div className="card-category">{program.category}</div>
      </div>
      <div className="card-content">
        <h3>{program.title}</h3>
        <p>{program.description}</p>
        <Link to={`/programs/${program.id}`} className="card-link">
          EXPLORE PROGRAM <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}

export function ProjectCard({ project }: { project: any }) {
  return (
    <div className="card project-card">
      <div className="card-image">
        <img src={project.image} alt={project.title} loading="lazy" />
        <div className="card-category">{project.category}</div>
      </div>
      <div className="card-content">
        <h3>{project.title}</h3>
        <p className="tech-stack text-gradient-accent">{project.technology}</p>
        <p>{project.description}</p>
        <Link to={`/projects/${project.id}`} className="card-link">
          VIEW PROJECT <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}

export function EventCard({ event }: { event: any }) {
  return (
    <div className="card event-card">
      <div className="card-image">
        <img src={event.image} alt={event.title} loading="lazy" />
      </div>
      <div className="card-content">
        <h3>{event.title}</h3>
        <p>{event.description}</p>
        <Link to={`/events/${event.id}`} className="card-link">
          VIEW EVENT <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
