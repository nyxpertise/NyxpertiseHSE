'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { navigation, type NavigationItem } from '@/config/navigation.config';
import { company } from '@/content/company';
import { LanguageSwitch } from './language-switch';
import styles from './site-header.module.css';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1200px)');
    const syncGroups = () =>
      headerRef.current
        ?.querySelectorAll<HTMLDetailsElement>('[data-mega-group]')
        .forEach((group) => {
          group.open = desktop.matches;
        });
    syncGroups();
    desktop.addEventListener('change', syncGroups);
    const closeOutside = (event: PointerEvent) => {
      headerRef.current
        ?.querySelectorAll<HTMLDetailsElement>(
          'details[open]:not([data-mega-group])',
        )
        .forEach((details) => {
          if (event.target instanceof Node && !details.contains(event.target))
            details.open = false;
        });
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      )
        setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      desktop.removeEventListener('change', syncGroups);
    };
  }, []);

  const closeNavigation = () => {
    setOpen(false);
    headerRef.current
      ?.querySelectorAll<HTMLDetailsElement>(
        'details[open]:not([data-mega-group])',
      )
      .forEach((details) => {
        details.open = false;
      });
  };
  const isCurrent = (href: string) => pathname === href;

  const renderLinks = (items: readonly NavigationItem[] = navigation) =>
    items.map((item) =>
      item.children || item.groups ? (
        <details
          className={`${styles.dropdown} ${item.groups ? styles.mega : ''}`}
          key={item.href}
          onToggle={(event) => {
            if (event.target !== event.currentTarget) return;
            const current = event.currentTarget;
            if (current.open)
              current.parentElement
                ?.querySelectorAll<HTMLDetailsElement>(':scope > details[open]')
                .forEach((other) => {
                  if (other !== current) other.open = false;
                });
          }}
        >
          <summary
            className={
              pathname.startsWith(item.href) ? styles.active : undefined
            }
          >
            {item.label}
            <ChevronDown size={14} aria-hidden="true" />
          </summary>
          <div className={styles.dropdownPanel}>
            <Link
              className={styles.overview}
              href={item.href}
              aria-current={isCurrent(item.href) ? 'page' : undefined}
            >
              {item.href === '/certifications'
                ? 'Toutes les certifications'
                : `Voir ${item.label.toLowerCase()}`}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            {item.children?.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                aria-current={isCurrent(child.href) ? 'page' : undefined}
              >
                {child.label}
              </Link>
            ))}
            {item.groups && (
              <div className={styles.megaColumns}>
                {item.groups.map((group) => (
                  <details
                    key={group.href}
                    className={styles.megaGroup}
                    data-mega-group
                    open
                  >
                    <summary>{group.label}</summary>
                    <div>
                      {group.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          aria-current={
                            isCurrent(child.href) ? 'page' : undefined
                          }
                        >
                          {child.label}
                        </Link>
                      ))}
                      <Link className={styles.overview} href={group.href}>
                        Voir toutes les prestations ↗
                      </Link>
                    </div>
                  </details>
                ))}
              </div>
            )}
          </div>
        </details>
      ) : (
        <Link
          key={item.href}
          href={item.href}
          aria-current={isCurrent(item.href) ? 'page' : undefined}
        >
          {item.label}
        </Link>
      ),
    );

  return (
    <>
      <div className={styles.topbar}>
        <div className={`${styles.contactBar} container`}>
          <span className={styles.address}>
            <MapPin size={16} aria-hidden="true" />
            {company.address}
          </span>
          <a href={`tel:${company.phoneHref}`}>
            <Phone size={16} aria-hidden="true" />
            {company.phone}
          </a>
          <a className={styles.email} href={`mailto:${company.email}`}>
            <Mail size={17} aria-hidden="true" />
            {company.email}
          </a>
          <span className={styles.tagline}>{company.tagline}</span>
          <LanguageSwitch />
        </div>
      </div>
      <header
        ref={headerRef}
        className={styles.header}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest('a'))
            closeNavigation();
        }}
        onKeyDown={(event) => {
          if (event.key !== 'Escape') return;
          const details =
            event.target instanceof Element
              ? event.target.closest('details')
              : null;
          if (details?.open) {
            details.open = false;
            details.querySelector('summary')?.focus();
          } else if (open) {
            closeNavigation();
            toggleRef.current?.focus();
          }
        }}
      >
        <div className={`${styles.inner} container`}>
          <Link
            href="/"
            aria-label="NYXPERTISE HSE — Accueil"
            className={styles.brand}
          >
            <Image
              src="/images/brand/nyxpertise-logo.jpeg"
              alt="NYXPERTISE — Audit, Conseil, Formation, Étude"
              width={260}
              height={87}
              priority
            />
          </Link>
          <nav className={styles.desktop} aria-label="Navigation principale">
            <div className={styles.secondary}>
              {renderLinks()}
              <Link
                className={styles.news}
                href="/contact"
                aria-current={isCurrent('/contact') ? 'page' : undefined}
              >
                Contactez-nous
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </nav>
          <button
            ref={toggleRef}
            className={styles.toggle}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? (
              <X size={24} aria-hidden="true" />
            ) : (
              <Menu size={24} aria-hidden="true" />
            )}
          </button>
        </div>
        <nav
          id="mobile-navigation"
          className={styles.mobile}
          aria-label="Navigation mobile"
          hidden={!open}
        >
          {renderLinks()}
          <Link
            href="/contact"
            aria-current={isCurrent('/contact') ? 'page' : undefined}
          >
            Contactez-nous
          </Link>
          <Link className={styles.quote} href="/demande-devis">
            Demander un devis
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <a className={styles.mobileContact} href={`mailto:${company.email}`}>
            <Mail size={16} aria-hidden="true" />
            {company.email}
          </a>
        </nav>
      </header>
    </>
  );
}
