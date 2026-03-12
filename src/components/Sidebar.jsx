import { NavLink } from 'react-router-dom';
import {
  Home,
  Info,
  Calendar,
  Mail,
  LayoutDashboard,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import styles from './Sidebar.module.css';

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/about', icon: Info, label: 'About' },
  { to: '/events', icon: Calendar, label: 'Events' },
  { to: '/contact', icon: Mail, label: 'Contact' },
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
];

export default function Sidebar({ collapsed, onToggle, onCloseMobile }) {
  return (
    <aside
      className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}
      aria-label="Main navigation"
    >
      {/* Logo */}
      <div className={styles.logoArea}>
        <div className={styles.logoMark}>
          <Sparkles size={20} />
        </div>
        {!collapsed && <span className={styles.logoText}>referce</span>}
      </div>

      {/* Navigation */}
      <nav className={styles.nav}>
        <ul className={styles.navList}>
          {navItems.map(({ to, icon: Icon, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.active : ''}`
                }
                onClick={onCloseMobile}
                title={collapsed ? label : undefined}
              >
                <Icon size={20} strokeWidth={1.8} className={styles.navIcon} />
                {!collapsed && <span className={styles.navLabel}>{label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Divider */}
      <div className={styles.divider} />

      {/* User section */}
      <div className={styles.userSection}>
        <div className={styles.avatar}>AR</div>
        {!collapsed && (
          <div className={styles.userInfo}>
            <span className={styles.userName}>Abdullah R.</span>
            <span className={styles.userRole}>Admin</span>
          </div>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        className={styles.collapseBtn}
        onClick={onToggle}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? (
          <ChevronRight size={18} />
        ) : (
          <ChevronLeft size={18} />
        )}
      </button>
    </aside>
  );
}
