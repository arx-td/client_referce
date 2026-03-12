import {
  Euro,
  Ticket,
  Calendar,
  MessageSquare,
  TrendingUp,
  TrendingDown,
  Pencil,
  Eye,
  Plus,
  BarChart3,
  Users,
  Settings,
  ShoppingCart,
  UserPlus,
  CalendarPlus,
  Mail,
} from 'lucide-react';
import { dashboardStats, events } from '../data/mock';
import styles from './Dashboard.module.css';

const STAT_CARDS = [
  {
    label: 'Revenue',
    value: dashboardStats.revenue,
    icon: Euro,
    iconStyle: 'statIconSuccess',
    change: '+12.5%',
    changeDir: 'up',
  },
  {
    label: 'Tickets Sold',
    value: dashboardStats.tickets_sold.toLocaleString(),
    icon: Ticket,
    iconStyle: 'statIconPrimary',
    change: '+8.2%',
    changeDir: 'up',
  },
  {
    label: 'Active Events',
    value: dashboardStats.active_events,
    icon: Calendar,
    iconStyle: 'statIconSecondary',
    change: '+2',
    changeDir: 'up',
  },
  {
    label: 'Messages',
    value: dashboardStats.messages,
    icon: MessageSquare,
    iconStyle: 'statIconWarning',
    change: '-3.1%',
    changeDir: 'down',
  },
];

const ACTIVITY_ICONS = {
  ticket_sold: { icon: ShoppingCart, style: 'activityIconTicket' },
  new_member: { icon: UserPlus, style: 'activityIconMember' },
  event_created: { icon: CalendarPlus, style: 'activityIconEvent' },
  message: { icon: Mail, style: 'activityIconMessage' },
};

function getStatusClasses(status) {
  switch (status) {
    case 'live':
      return { className: styles.statusLive, label: 'Live' };
    case 'sold-out':
      return { className: styles.statusSoldOut, label: 'Sold Out' };
    default:
      return { className: styles.statusUpcoming, label: 'Upcoming' };
  }
}

function getProgressClass(ratio) {
  if (ratio >= 1) return styles.progressFillFull;
  if (ratio >= 0.8) return styles.progressFillHigh;
  return '';
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function Dashboard() {
  const tableEvents = events.slice(0, 6);

  return (
    <div className={styles.page}>
      {/* Page Header */}
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Dashboard</h1>
        <p className={styles.pageSubtitle}>
          Welcome back — here's what's happening with your events
        </p>
      </header>

      {/* Stat Cards */}
      <div className={styles.statsRow}>
        {STAT_CARDS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className={styles.statCard}>
              <div
                className={`${styles.statIconWrap} ${styles[stat.iconStyle]}`}
              >
                <Icon size={22} />
              </div>
              <div className={styles.statContent}>
                <p className={styles.statValue}>{stat.value}</p>
                <p className={styles.statLabel}>{stat.label}</p>
                <span
                  className={`${styles.statChange} ${
                    stat.changeDir === 'up' ? styles.changeUp : styles.changeDown
                  }`}
                >
                  {stat.changeDir === 'up' ? (
                    <TrendingUp size={12} />
                  ) : (
                    <TrendingDown size={12} />
                  )}
                  {stat.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content */}
      <div className={styles.contentGrid}>
        {/* Events Table */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Upcoming Events</h2>
            <button className={styles.cardAction} type="button">
              View all
            </button>
          </div>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Event</th>
                <th>Date</th>
                <th>Venue</th>
                <th>Status</th>
                <th>Tickets</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tableEvents.map((event) => {
                const status = getStatusClasses(event.status);
                const ratio = event.attendees / event.maxAttendees;
                return (
                  <tr key={event.id}>
                    <td>
                      <div className={styles.eventCell}>
                        <img
                          className={styles.eventThumb}
                          src={event.image}
                          alt=""
                        />
                        <span className={styles.eventName}>{event.title}</span>
                      </div>
                    </td>
                    <td className={styles.dateCell}>
                      {formatDate(event.date)}
                    </td>
                    <td className={styles.venueCell}>{event.venue}</td>
                    <td>
                      <span
                        className={`${styles.statusPill} ${status.className}`}
                      >
                        <span className={styles.statusDot} />
                        {status.label}
                      </span>
                    </td>
                    <td>
                      <div className={styles.ticketCell}>
                        <span className={styles.ticketText}>
                          {event.attendees}/{event.maxAttendees}
                        </span>
                        <div className={styles.progressBar}>
                          <div
                            className={`${styles.progressFill} ${getProgressClass(ratio)}`}
                            style={{ width: `${Math.min(ratio * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className={styles.actionsCell}>
                        <button
                          className={styles.actionBtn}
                          type="button"
                          aria-label={`Edit ${event.title}`}
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          className={styles.actionBtn}
                          type="button"
                          aria-label={`View ${event.title}`}
                        >
                          <Eye size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Activity Feed */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Recent Activity</h2>
            <button className={styles.cardAction} type="button">
              See all
            </button>
          </div>
          <ul className={styles.activityList}>
            {dashboardStats.recentActivity.map((item) => {
              const activityMeta = ACTIVITY_ICONS[item.type] || ACTIVITY_ICONS.message;
              const ActivityIcon = activityMeta.icon;
              return (
                <li key={item.id} className={styles.activityItem}>
                  <div
                    className={`${styles.activityIconWrap} ${
                      styles[activityMeta.style]
                    }`}
                  >
                    <ActivityIcon size={16} />
                  </div>
                  <div className={styles.activityContent}>
                    <p className={styles.activityText}>{item.text}</p>
                    <p className={styles.activityTime}>{item.time}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Quick Actions */}
      <div className={styles.quickActions}>
        <h3 className={styles.quickActionsTitle}>Quick Actions</h3>
        <div className={styles.quickActionsRow}>
          <button className={styles.btnPrimary} type="button">
            <Plus size={16} />
            Create Event
          </button>
          <button className={styles.btnOutline} type="button">
            <BarChart3 size={16} />
            View Analytics
          </button>
          <button className={styles.btnOutline} type="button">
            <Users size={16} />
            Manage Users
          </button>
          <button className={styles.btnOutline} type="button">
            <Settings size={16} />
            Settings
          </button>
        </div>
      </div>
    </div>
  );
}
