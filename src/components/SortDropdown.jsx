import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import caretIcon from '../assets/^.svg';

const OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
];

export default function SortDropdown({ sortOrder, onSortChange }) {
  const [isOpen, setIsOpen] = useState(false);       // logical open/closed
  const [isMounted, setIsMounted] = useState(false);  // menu exists in the DOM (kept for the close animation)
  const [isShown, setIsShown] = useState(false);      // drives the CSS drop-down transition
  const [menuPos, setMenuPos] = useState(null);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);
  const unmountTimer = useRef(null);

  const open = () => {
    clearTimeout(unmountTimer.current);
    const rect = buttonRef.current.getBoundingClientRect();
    setMenuPos({ top: rect.bottom + 8, right: window.innerWidth - rect.right });
    setIsMounted(true);
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
    setIsShown(false);
    clearTimeout(unmountTimer.current);
    unmountTimer.current = setTimeout(() => setIsMounted(false), 380);
  };

  useEffect(() => () => clearTimeout(unmountTimer.current), []);

  // once the (closed) menu is in the DOM, force a style flush, then switch to the open state so the transition runs
  useLayoutEffect(() => {
    if (isMounted && isOpen && menuRef.current) {
      void menuRef.current.offsetHeight;
      setIsShown(true);
    }
  }, [isMounted, isOpen, menuPos]);

  useEffect(() => {
    if (!isOpen) return;
    const handleClick = (e) => {
      if (
        buttonRef.current && !buttonRef.current.contains(e.target) &&
        menuRef.current && !menuRef.current.contains(e.target)
      ) close();
    };
    const handleKey = (e) => { if (e.key === 'Escape') close(); };
    const handleScroll = () => close();
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    window.addEventListener('scroll', handleScroll, true);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [isOpen]);

  return (
    <div className="sort-dropdown">
      <button
        type="button"
        ref={buttonRef}
        className="sort-dropdown__button"
        onClick={() => (isOpen ? close() : open())}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        Sort by
        <img
          src={caretIcon}
          alt=""
          className={`sort-dropdown__caret${isOpen ? ' sort-dropdown__caret--up' : ''}`}
        />
      </button>

      {isMounted && menuPos && createPortal(
        <ul
          ref={menuRef}
          className={`sort-dropdown__menu${isShown ? ' sort-dropdown__menu--open' : ''}`}
          role="listbox"
          style={{ top: menuPos.top, right: menuPos.right }}
        >
          {OPTIONS.map(opt => (
            <li key={opt.value}>
              <button
                type="button"
                role="option"
                aria-selected={sortOrder === opt.value}
                className={`sort-dropdown__item${sortOrder === opt.value ? ' sort-dropdown__item--active' : ''}`}
                onClick={() => { onSortChange(opt.value); close(); }}
              >
                {opt.label}
              </button>
            </li>
          ))}
        </ul>,
        document.body
      )}
    </div>
  );
}
