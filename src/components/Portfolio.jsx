import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS, SECTIONS } from '../data/projects';
import ProjectCard from './ProjectCard';
import ArtGallery from './ArtGallery';
import ArchiveFolder from './ArchiveFolder';
import Lightbox from './Lightbox';
import Home from './Home';

// One flat grid (two across on wider screens, set in CSS) so projects line up in rows
// and the divider lines between them fall in the right places.
function ProjectGrid({ projects, onOpenLightbox, stacked = false }) {
  // archived projects aren't listed one by one: they live inside the folder card, placed
  // where the first of them would have been
  const archived = projects.filter(p => p.archive);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const toggleArchive = () => {
    setArchiveOpen(open => !open);
    document.getElementById('work')?.scrollIntoView({ block: 'start' });
  };
  const folder = (
    <ArchiveFolder key="archive" projects={archived} open={archiveOpen} onToggle={toggleArchive} onOpenLightbox={onOpenLightbox} />
  );
  // opened, the folder replaces everything else in the tab
  if (archiveOpen) return folder;
  // stacked: two columns that each stack their projects, so a tall project doesn't leave a
  // gap under its neighbour (the Graphic Design tab has one very tall carousel)
  if (stacked) {
    const columns = [projects.filter((_, i) => i % 2 === 0), projects.filter((_, i) => i % 2 === 1)];
    return (
      <div className="project-grid project-grid--stacked">
        {columns.map((column, c) => (
          <div className="project-grid__stack" key={c}>
            {column.map(project => (
              <ProjectCard key={project.id} project={project} onOpenLightbox={onOpenLightbox} />
            ))}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="project-grid">
      {projects.map(project => {
        if (!project.archive) return <ProjectCard key={project.id} project={project} onOpenLightbox={onOpenLightbox} />;
        return project === archived[0] ? folder : null;
      })}
    </div>
  );
}

export default function Portfolio() {
  const [lightbox, setLightbox] = useState(null);
  const [activeId, setActiveId] = useState(SECTIONS[0].id);

  // Left/right arrows move between tabs, the expected keyboard behavior for a tab list.
  const onTabKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const i = SECTIONS.findIndex(section => section.id === activeId);
    const next = SECTIONS[(i + step + SECTIONS.length) % SECTIONS.length];
    setActiveId(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  const openLightbox = (src, alt, type = 'video') => setLightbox({ src, alt, type });
  const closeLightbox = () => setLightbox(null);

  const visible = PROJECTS.filter(p => !p.hidden).sort((a, b) => a.order - b.order);

  return (
    <>
    <Home />
    <section className="portfolio-page" id="work">
      <div className={`work-folder work-folder--${activeId}`}>
      <div className="work-tabs" role="tablist" aria-label="Types of work" onKeyDown={onTabKeyDown}>
        {SECTIONS.map(section => {
          const active = section.id === activeId;
          return (
            <button
              key={section.id}
              id={`tab-${section.id}`}
              type="button"
              role="tab"
              className={`work-tab work-tab--${section.id}${active ? ' work-tab--active' : ''}`}
              aria-selected={active}
              aria-controls="work-panel"
              tabIndex={active ? 0 : -1}
              onClick={() => setActiveId(section.id)}
            >
              {section.title}
            </button>
          );
        })}
      </div>

      <div id="work-panel" className="work-panel" role="tabpanel" aria-labelledby={`tab-${activeId}`}>
        {/* keyed by tab so each switch gets a fresh grid (and the cards fade in again) */}
        {activeId === 'art' ? (
          <ArtGallery
            key={activeId}
            projects={visible.filter(p => [].concat(p.section).includes('art'))}
            onOpenLightbox={openLightbox}
          />
        ) : (
          <ProjectGrid
            key={activeId}
            projects={visible.filter(p => [].concat(p.section).includes(activeId))}
            stacked={activeId === 'work'}
            onOpenLightbox={openLightbox}
          />
        )}
      </div>
      </div>

      <div className="work-more">
        <Link to="/about" state={{ scrollTo: 'experience' }} className="resume-link">
          My Experience <span>➜ </span>
        </Link>
      </div>

      {lightbox && (
        <Lightbox src={lightbox.src} alt={lightbox.alt} type={lightbox.type} onClose={closeLightbox} />
      )}
    </section>
    </>
  );
}
