import React, { useEffect, useRef, useState } from 'react';
import Carousel from './Carousel';
import { TAG_COLORS, ToolIcons } from '../data/projects';
import useReveal from '../utils/useReveal';

// Header banner for a project: the GIF plays once the card has faded in, then the still JPG
// takes over when the GIF has played through (`duration` is the GIF's total frame time). People
// who've asked for reduced motion just get the JPG.
function HeaderGif({ media }) {
  const boxRef = useRef(null);
  const [phase, setPhase] = useState('waiting'); // waiting -> gif -> still

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('still');
      return undefined;
    }
    const card = boxRef.current?.closest('.project-card');
    let timer;
    const start = () => {
      setPhase('gif');
      timer = setTimeout(() => setPhase('still'), media.duration);
    };
    if (!card || card.hasAttribute('data-revealed')) {
      start();
      return () => clearTimeout(timer);
    }
    const watcher = new MutationObserver(() => {
      if (card.hasAttribute('data-revealed')) { watcher.disconnect(); start(); }
    });
    watcher.observe(card, { attributes: true, attributeFilter: ['data-revealed'] });
    return () => { watcher.disconnect(); clearTimeout(timer); };
  }, [media.duration]);

  return (
    <div className="project-card__media project-card__media--header" ref={boxRef}>
      {phase !== 'waiting' && (
        <img src={phase === 'gif' ? media.gif : media.still} alt={media.alt} draggable="false" />
      )}
    </div>
  );
}

function ProjectMedia({ media, onOpenLightbox }) {
  if (!media) return null;

  if (media.type === 'header-gif') return <HeaderGif media={media} />;

  if (media.type === 'image') {
    return (
      <div className="project-card__media project-card__media--image">
        <img src={media.src} alt={media.alt} />
      </div>
    );
  }

  if (media.type === 'video') {
    return (
      <div className={`project-card__media project-card__media--video${media.variant === 'phone' ? ' project-card__media--video-phone' : ''}`}>
        <video src={media.src} aria-label={media.alt} autoPlay loop muted playsInline />
      </div>
    );
  }

  if (media.type === 'phone-video') {
    return (
      <div className="project-card__media project-card__media--phone">
        <div className="phone-frame">
          <img className="phone-frame__png" src={media.frame} alt="" aria-hidden="true" />
          <video className="phone-frame__video" src={media.src} aria-label={media.alt} autoPlay loop muted playsInline />
        </div>
      </div>
    );
  }

  if (media.type === 'row') {
    return (
      <div className="project-card__media project-card__media--row">
        {media.items.map(item => (
          <img key={item.src} src={item.src} alt={item.alt} />
        ))}
      </div>
    );
  }

  if (media.type === 'carousel') {
    // carousel lightbox deactivated for now, revisit later
    return (
      <div className="project-card__media project-card__media--carousel">
        <Carousel images={media.images} altPrefix={media.altPrefix} />
      </div>
    );
  }

  return null;
}

export default function ProjectCard({ project, onOpenLightbox }) {
  const revealRef = useReveal();
  const isCarousel = project.media?.type === 'carousel';
  const isBanner = project.media?.type === 'header-gif';
  const singleLink = project.links && project.links.length === 1 ? project.links[0] : null;
  const isClickable = !isCarousel && (project.minimal || singleLink);

  const handleCardClick = () => {
    if (project.minimal) {
      onOpenLightbox(project.media.src, project.media.alt, 'video');
    } else if (singleLink) {
      window.open(singleLink.href, '_blank', 'noopener,noreferrer');
    }
  };

  const cardClassName = `project-card reveal${isCarousel ? ' project-card--carousel' : ''}${isClickable ? ' project-card--clickable' : ''}`;

  return (
    <article
      ref={revealRef}
      className={cardClassName}
      onClick={isClickable ? handleCardClick : undefined}
      role={isClickable ? 'button' : undefined}
      aria-label={isBanner ? project.title : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={isClickable ? (e) => { if (e.key === 'Enter') handleCardClick(); } : undefined}
    >
      {isBanner ? (
        <>
          {/* banner cards: image first, then the tags, then a one-sentence description (no title) */}
          <ProjectMedia media={project.media} onOpenLightbox={onOpenLightbox} />
          <div className="project-card__header project-card__header--below">
            <div className="project-card__tags">
              {project.tags.map(tag => (
                <span
                  key={tag}
                  className="project-card__tag"
                  style={{ '--tag-color': TAG_COLORS[tag] }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="project-card__header">
            {!project.minimal && <h2>{project.title}</h2>}
            {!project.minimal && project.subtitle && <h5>{project.subtitle}</h5>}

            <div className="project-card__tags">
              {project.tags.map(tag => (
                <span
                  key={tag}
                  className="project-card__tag"
                  style={{ '--tag-color': TAG_COLORS[tag] }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <ProjectMedia media={project.media} onOpenLightbox={onOpenLightbox} />
        </>
      )}

      <div className="project-card__body">
        {!project.minimal && project.description}

        {project.tools && <ToolIcons tools={project.tools} />}

        {!project.minimal && project.links && project.links.length > 0 && (
          <div className={`project-card__links${project.links.length > 1 ? ' project-card__links--persist' : ''}`}>
            {project.links.map(link => (
              <a
                key={link.href}
                target="_blank"
                rel="noopener noreferrer"
                href={link.href}
                onClick={(e) => e.stopPropagation()}
              >
                <button>{link.label}</button>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
