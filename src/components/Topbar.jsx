import { useLocation } from 'react-router-dom';
import { Search, Bell, Menu, Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import styles from './Topbar.module.css';

const routeTitles = {
  '/': 'Home',
  '/about': 'About',
  '/events': 'Events',
  '/contact': 'Contact',
  '/dashboard': 'Dashboard',
};

export default function Topbar({ onMenuClick }) {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();

  // Match route title — handle nested routes like /events/:id
  const title =
    routeTitles[pathname] ||
    (pathname.startsWith('/events/') ? 'Event Details' : 'Page');

  return (
    <header className={styles.topbar}>
      {/* Mobile menu button */}
      <button
        className={styles.menuBtn}
        onClick={onMenuClick}
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      {/* Page title */}
      <h1 className={styles.title}>{title}</h1>

      {/* Spacer */}
      <div className={styles.spacer} />

      {/* Search */}
      <div className={styles.searchWrapper}>
        <Search size={16} className={styles.searchIcon} />
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search anything..."
          aria-label="Search"
        />
      </div>

      {/* Theme toggle */}
      <button className={styles.iconBtn} onClick={toggleTheme} aria-label="Toggle theme">
        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
      </button>

      {/* Notifications */}
      <button className={styles.iconBtn} aria-label="Notifications">
        <Bell size={20} />
        <span className={styles.badge}>3</span>
      </button>

      {/* User avatar */}
      <button className={styles.avatarBtn} aria-label="User menu">
        <div className={styles.avatar}>AR</div>
      </button>
    </header>
  );
}
