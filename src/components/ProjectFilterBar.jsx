import React, { useState } from 'react';
import { TAGS, TAG_COLORS } from '../data/projects';
import SortDropdown from './SortDropdown';
import filterFunnel from '../assets/filter-funnel.svg';
import useReveal from '../utils/useReveal';

export default function ProjectFilterBar({ title, selectedTags, onToggleTag, sortOrder, onSortChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const revealRef = useReveal();

  return (
    <div className="filter-bar-wrapper reveal" ref={revealRef}>
      <div className="portfolio-heading">
        <div className="portfolio-heading__title">
          <div className="portfolio-heading__controls">
            <button
              type="button"
              className={`filter-toggle${isOpen ? ' filter-toggle--active' : ''}`}
              style={{ transform: `scale(${isHovered ? 1.08 : 1})` }}
              onClick={() => setIsOpen(o => !o)}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              aria-expanded={isOpen}
              aria-label="Toggle filters"
            >
              <img src={filterFunnel} alt="" className="filter-toggle__icon" />
            </button>
          </div>
          {title}
        </div>
        <div className={`heading-sort${isOpen ? ' heading-sort--open' : ''}`} aria-hidden={!isOpen}>
          <SortDropdown sortOrder={sortOrder} onSortChange={onSortChange} />
        </div>
      </div>

      <div className={`filter-bar-collapsible${isOpen ? ' filter-bar-collapsible--open' : ''}`}>
        <div className="filter-bar-collapsible__inner">
          <div className="filter-bar">
            {TAGS.map(tag => {
              const active = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  className={`filter-chip${active ? ' filter-chip--active' : ''}`}
                  style={{ '--chip-color': TAG_COLORS[tag] }}
                  onClick={() => onToggleTag(tag)}
                  aria-pressed={active}
                >
                  {tag}
                </button>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
}
