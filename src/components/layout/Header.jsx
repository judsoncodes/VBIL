import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION_LINKS } from '../../data/navigation';
import { COMPANY_DETAILS } from '../../data/company';
import RoseLogo from '../common/RoseLogo';

function isCurrentLink(link, location) {
  return link.path === (link.path.includes('#') ? location.pathname + location.hash : location.pathname);
}

function isCurrentGroup(link, location) {
  return isCurrentLink(link, location) || link.dropdown?.some(item => isCurrentLink(item, location));
}

function linkTone(active) {
  return active
    ? 'bg-maroon-100 text-maroon-950'
    : 'text-espresso-800 hover:bg-cream-100 hover:text-maroon-950';
}

function GroupLinks({ group, location, onNavigate }) {
  return group.dropdown.map(item => {
    const active = isCurrentLink(item, location);
    return (
      <li key={item.path}>
        <Link
          to={item.path}
          onClick={onNavigate}
          aria-current={active ? 'page' : undefined}
          className={'group/item flex min-h-10 items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold leading-snug ' + linkTone(active)}
        >
          <span>{item.name}</span>
          <ArrowUpRight className="shrink-0 text-maroon-900 opacity-0 group-hover/item:opacity-100 group-focus-visible/item:opacity-100" size={14} aria-hidden="true" />
        </Link>
      </li>
    );
  });
}

export default function Header() {
  const [openGroup, setOpenGroup] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const headerRef = useRef(null);
  const mobileButtonRef = useRef(null);
  const groupButtonRef = useRef(null);

  function closeNavigation() {
    setMobileOpen(false);
    setOpenGroup(null);
  }

  useEffect(() => {
    closeNavigation();
  }, [location.key]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    desktop.addEventListener('change', closeNavigation);
    return () => desktop.removeEventListener('change', closeNavigation);
  }, []);

  useEffect(() => {
    if (!openGroup && !mobileOpen) return;

    function handlePointer(event) {
      if (!headerRef.current?.contains(event.target)) closeNavigation();
    }

    function handleEscape(event) {
      if (event.key !== 'Escape') return;
      closeNavigation();
      const trigger = mobileOpen ? mobileButtonRef.current : groupButtonRef.current;
      trigger?.focus();
    }

    document.addEventListener('pointerdown', handlePointer);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handlePointer);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [openGroup, mobileOpen]);

  function toggleGroup(event, group) {
    groupButtonRef.current = event.currentTarget;
    setOpenGroup(current => current === group ? null : group);
  }

  const phone = COMPANY_DETAILS.phone;
  const phoneHref = 'tel:' + phone.replace(/\s+/g, '');

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-cream-50 shadow-sm">
      <div className="border-b border-gold-500/30 bg-maroon-950 text-cream-50">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:h-9 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-semibold tracking-wide sm:text-xs">Exporting to 20+ countries</span>
            <span className="hidden border-l border-cream-50/25 pl-3 text-xs text-cream-100 md:inline">Est. 1987 · Hyderabad</span>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <a href={phoneHref} className="inline-flex items-center gap-1.5 text-[10px] font-semibold hover:underline sm:text-xs">
              <Phone size={12} className="text-gold-400" aria-hidden="true" />
              {phone}
            </a>
            <Link to="/distributors" onClick={closeNavigation} className="hidden text-xs font-semibold text-gold-400 hover:underline md:inline">
              Distributor Inquiry
            </Link>
          </div>
        </div>
      </div>

      <nav aria-label="Main navigation" className="relative border-b border-cream-300/70 bg-cream-50">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:h-[4.5rem] lg:gap-4 lg:px-8">
          <Link to="/" aria-label="ROSE Biscuits home" onClick={closeNavigation} className="flex shrink-0 items-center rounded-md">
            <RoseLogo height={44} onClick={closeNavigation} />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAVIGATION_LINKS.map((link, index) => {
              const active = isCurrentGroup(link, location);
              if (!link.dropdown) {
                return (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      onClick={closeNavigation}
                      aria-current={active ? 'page' : undefined}
                      className={'block whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold xl:px-3.5 ' + linkTone(active)}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              }

              const expanded = openGroup === link.path;
              const panelId = 'desktop-navigation-' + index;
              return (
                <li key={link.path}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={expanded ? panelId : undefined}
                    onClick={event => toggleGroup(event, link.path)}
                    className={'flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold xl:px-3.5 ' + linkTone(active || expanded)}
                  >
                    {link.name}
                    <ChevronDown size={14} aria-hidden="true" className={'transition-transform ' + (expanded ? 'rotate-180' : '')} />
                  </button>
                  {expanded && (
                    <div id={panelId} className="absolute inset-x-4 top-full mx-auto mt-2 max-h-[calc(100dvh-7.5rem)] w-auto max-w-lg overflow-y-auto overscroll-contain rounded-2xl border border-cream-300/80 bg-cream-50 p-3 shadow-xl">
                      <ul className="grid grid-cols-2 gap-x-3 gap-y-1">
                        <GroupLinks group={link} location={location} onNavigate={closeNavigation} />
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              to="/order-request"
              onClick={closeNavigation}
              className="rounded-full bg-maroon-950 px-3.5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-maroon-900 sm:px-5"
            >
              Get Quote
            </Link>
            <button
              ref={mobileButtonRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-controls={mobileOpen ? 'mobile-navigation' : undefined}
              aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
              onClick={() => {
                setMobileOpen(open => !open);
                setOpenGroup(null);
              }}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-cream-300 text-maroon-950 hover:bg-cream-100 lg:hidden"
            >
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div id="mobile-navigation" className="absolute inset-x-0 top-full max-h-[calc(100dvh-6rem-1px)] overflow-y-auto overscroll-contain border-b border-cream-300 bg-cream-50 shadow-xl lg:hidden">
            <ul className="mx-auto max-w-xl space-y-0.5 px-4 py-3 sm:px-6">
              {NAVIGATION_LINKS.map((link, index) => {
                const active = isCurrentGroup(link, location);
                if (!link.dropdown) {
                  return (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        onClick={closeNavigation}
                        aria-current={active ? 'page' : undefined}
                        className={'block rounded-lg px-3 py-3 text-sm font-semibold ' + linkTone(active)}
                      >
                        {link.name}
                      </Link>
                    </li>
                  );
                }

                const expanded = openGroup === link.path;
                const panelId = 'mobile-navigation-' + index;
                return (
                  <li key={link.path}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={expanded ? panelId : undefined}
                      onClick={event => toggleGroup(event, link.path)}
                      className={'flex w-full items-center justify-between gap-2 rounded-lg px-3 py-3 text-left text-sm font-semibold ' + linkTone(active || expanded)}
                    >
                      {link.name}
                      <ChevronDown size={16} aria-hidden="true" className={'shrink-0 transition-transform ' + (expanded ? 'rotate-180' : '')} />
                    </button>
                    {expanded && (
                      <ul id={panelId} className="ml-4 mt-1 space-y-0.5 border-l border-cream-300 pl-2">
                        <GroupLinks group={link} location={location} onNavigate={closeNavigation} />
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
