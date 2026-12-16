import React from 'react';
import caretIcon from '../assets/^.svg';
import ProjectCard from './ProjectCard';
import { ARCHIVE, TAG_COLORS, ToolIcons } from '../data/projects';
import useReveal from '../utils/useReveal';

// The "Front-end project archive": one card laid out like the other projects, with every
// archived project's screenshot in a grid like the Art tab's. Opening it (state lives in the
// parent) fills the whole Web Design container with the full project cards and a back button.
// rows of 3 then the rest, like the Art tab's rows: each tile keeps its picture's ratio
function thumbRows(projects) {
  return [projects.slice(0, 3), projects.slice(3)].filter(row => row.length);
}

export default function ArchiveFolder({ projects, open, onToggle, onOpenLightbox }) {
  const revealRef = useReveal();

  const tags = (
    <div className="project-card__tags">
      {ARCHIVE.tags.map(tag => (
        <span key={tag} className="project-card__tag" style={{ '--tag-color': TAG_COLORS[tag] }}>{tag}</span>
      ))}
    </div>
  );
  const header = (
    <div className="project-card__header archive-card__header">
      <h2>{ARCHIVE.title}</h2>
      {tags}
    </div>
  );

  const body = (
    <div className="project-card__body">
      {ARCHIVE.description}
      <ToolIcons tools={ARCHIVE.tools} />
    </div>
  );

  if (open) {
    return (
      <div className="archive-open">
        <button type="button" className="archive-open__back" onClick={onToggle}>
          <span className="carousel__arrow carousel__arrow--prev" style={{ '--caret-icon': `url(${caretIcon})` }} aria-hidden="true"></span>
          Back to web development
        </button>
        <div className="archive-open__intro">
          {header}
          <div className="project-card__body">{ARCHIVE.description}</div>
        </div>
        <div className="project-grid project-grid--nested">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} onOpenLightbox={onOpenLightbox} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <article
      ref={revealRef}
      className="project-card archive-card project-card--clickable reveal"
      role="button"
      tabIndex={0}
      aria-expanded="false"
      aria-label={`${ARCHIVE.title}, open to see ${projects.length} projects`}
      onClick={onToggle}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onToggle(); } }}
    >
      <div className="project-card__header archive-card__header">
        <h2>{ARCHIVE.title}</h2>
      </div>
      <div className="art-gallery archive-card__thumbs" aria-hidden="true">
        {thumbRows(projects).map((row, r) => (
          <div className="art-row" key={r}>
            {row.map(project => (
              <span key={project.id} className="art-tile" style={{ '--ratio': 1 }}>
                <img src={project.media.src} alt="" draggable="false" />
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="project-card__header project-card__header--below">{tags}</div>
      {body}
    </article>
  );
}
