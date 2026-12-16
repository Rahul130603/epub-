import React, { useCallback, useEffect, useRef, useState } from 'react';
import { NAV_LINKS } from '../data/landingData.js';
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from './Icons.jsx';
import Logo from './Logo.jsx';

export default function Navbar() {
  const [activeId, setActiveId] = useState(NAV_LINKS[0].id);
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 4, width: 0, ready: false });

  const progressRef = useRef(null);
  const navRef = useRef(null);
  const linkRefs = useRef({});
  const toggleRef = useRef(null);

  const syncIndicator = useCallback((targetId) => {
    const navEl = navRef.current;
    const activeEl = linkRefs.current[targetId];
    if (!navEl || !activeEl) return;

    const navRect = navEl.getBoundingClientRect();
    const linkRect = activeEl.getBoundingClientRect();
    setIndicator({
      left: linkRect.left - navRect.left,
      width: linkRect.width,
      ready: true,
    });
  }, []);

  useEffect(() => {
    syncIndicator(activeId);
  }, [activeId, syncIndicator]);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        const ratio = scrollMax > 0 ? Math.min(Math.max(window.scrollY / scrollMax, 0), 1) : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }

      let current = NAV_LINKS[0].id;
      for (const item of NAV_LINKS) {
        const sectionEl = document.getElementById(item.id);
        if (sectionEl && sectionEl.getBoundingClientRect().top <= window.innerHeight * 0.38) {
          current = item.id;
        }
      }
      setActiveId(current);
      syncIndicator(current);
    };

    const onScrollOrResize = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);
    update();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [syncIndicator]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="nav-inner">
        <a href="#workbench" className="brand-link" aria-label="Gentize EPUB Studio home">
          <Logo />
        </a>

        <nav ref={navRef} className="desktop-nav" aria-label="Main navigation">
          <span
            className="nav-indicator"
            aria-hidden="true"
            style={{
              width: indicator.width ? `${indicator.width}px` : undefined,
              transform: `translateX(${indicator.left}px)`,
              opacity: indicator.ready ? 1 : 0,
            }}
          />
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              ref={(el) => {
                linkRefs.current[item.id] = el;
              }}
              href={`#${item.id}`}
              aria-current={activeId === item.id ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="button primary nav-cta" href="#editions">
            <span>Explore editions</span>
            <ArrowUpRightIcon size={15} />
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            {menuOpen ? <CloseIcon size={16} /> : <MenuIcon size={16} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="mobile-backdrop"
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <nav
        id="mobile-nav"
        className={`mobile-nav ${menuOpen ? 'open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            tabIndex={menuOpen ? 0 : -1}
            className={activeId === item.id ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            <span>{item.label}</span>
            <ArrowUpRightIcon size={14} />
          </a>
        ))}
        <a
          className="button primary mobile-cta"
          href="#editions"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
        >
          <span>Explore editions</span>
          <ArrowUpRightIcon size={15} />
        </a>
      </nav>

      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
    </header>
  );
}
