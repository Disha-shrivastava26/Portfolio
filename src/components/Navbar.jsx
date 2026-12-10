import React, { useEffect, useRef, useState } from 'react';
import { Menu, ArrowLeft } from 'lucide-react';
import { navLinks, profileData } from '../data/portfolioData';

/**
 * Responsive site navigation following modern-web-guidance `navbar` & `scrollspy`:
 * - Single <nav> landmark for narrow (native popover="auto") and wide (inline) layouts.
 * - ResizeObserver measures natural inline fit on header-inner and toggles `.is-wide`.
 * - Conditional `@oddbird/popover-polyfill` dynamic import when native popover is missing.
 * - Scrollspy with `scroll-target-group: auto` + `:target-current` + IntersectionObserver fallback.
 */
export function Navbar({ activeView, onNavigateHome }) {
  const headerRef = useRef(null);
  const innerRef = useRef(null);
  const menuRef = useRef(null);
  const [isWide, setIsWide] = useState(true);
  const [activeId, setActiveId] = useState('');
  const wasOpenRef = useRef(false);
  const lastHeaderWidthRef = useRef(0);

  // Feature-detect native Popover API and load polyfill only when missing
  useEffect(() => {
    if (typeof HTMLElement !== 'undefined' && !Object.hasOwn(HTMLElement.prototype, 'popover')) {
      import('@oddbird/popover-polyfill').catch(() => {});
    }
  }, []);

  // Measure whether inline nav fits without hard-coded breakpoints
  useEffect(() => {
    if (activeView !== 'home') {
      setIsWide(true);
      return;
    }

    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let rafId = 0;

    const measure = () => {
      const currentWidth = header.getBoundingClientRect().width;
      const currentlyWide = header.classList.contains('is-wide');

      // While collapsed, only remeasure when header width grows to prevent thrashing
      if (!currentlyWide && currentWidth <= lastHeaderWidthRef.current) {
        return;
      }
      lastHeaderWidthRef.current = currentWidth;

      let wasOpen = false;
      try {
        wasOpen = menu.matches(':popover-open');
      } catch {
        wasOpen = menu.classList.contains(':popover-open');
      }
      wasOpenRef.current = wasOpen;

      header.classList.add('is-measuring');
      header.classList.add('is-wide');
      menu.removeAttribute('popover');

      const fits = inner.scrollWidth <= inner.clientWidth + 1;

      if (fits) {
        setIsWide(true);
      } else {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        setIsWide(false);
        if (wasOpenRef.current && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover();
          } catch {
            // Ignore if top-layer cannot reopen synchronously
          }
        }
      }

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    measure();

    const ro = new ResizeObserver(() => measure());
    ro.observe(header);
    ro.observe(menu);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [activeView]);

  // Scrollspy: native scroll-target-group + IntersectionObserver fallback
  useEffect(() => {
    if (activeView !== 'home') return;

    const supportsScrollTargetGroup =
      typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('scroll-target-group: auto');

    if (supportsScrollTargetGroup) {
      const syncAriaCurrent = () => {
        try {
          const current = menuRef.current?.querySelector('a:target-current');
          if (current) {
            setActiveId(current.getAttribute('href')?.replace('#', '') || '');
          }
        } catch {
          // Ignore if :target-current selector is unsupported
        }
      };
      syncAriaCurrent();
      document.addEventListener('scrollend', syncAriaCurrent);
      return () => document.removeEventListener('scrollend', syncAriaCurrent);
    }

    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [activeView]);

  const handleLinkClick = (id) => {
    setActiveId(id);
    const menu = menuRef.current;
    if (!isWide && menu && typeof menu.hidePopover === 'function') {
      try {
        if (menu.matches(':popover-open')) {
          menu.hidePopover();
        }
      } catch {
        // Ignore if not open
      }
    }
  };

  return (
    <header ref={headerRef} className={`site-header${isWide ? ' is-wide' : ''}`}>
      <div ref={innerRef} className="header-inner">
        <a
          className="site-logo"
          href="#top"
          onClick={(e) => {
            if (activeView !== 'home') {
              e.preventDefault();
              onNavigateHome();
            }
          }}
        >
          <span className="site-logo__mark" aria-hidden="true">
            {profileData.initials}
          </span>
          <span>{profileData.name}</span>
        </a>

        {activeView === 'home' ? (
          <nav className="site-nav" aria-label="Primary">
            <button
              className="menu-button"
              type="button"
              popoverTarget="site-menu"
              popoverTargetAction="toggle"
              aria-controls="site-menu"
            >
              <Menu size={16} aria-hidden="true" />
              <span>Menu</span>
            </button>

            <ul ref={menuRef} id="site-menu" className="site-menu">
              {navLinks.map((link) => {
                const isCurrent = activeId === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className={`nav-link${isCurrent ? ' target-current' : ''}`}
                      aria-current={isCurrent ? 'true' : undefined}
                      onClick={() => handleLinkClick(link.id)}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        ) : (
          <nav className="site-nav" aria-label="Case Study Navigation">
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={onNavigateHome}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to Portfolio</span>
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
