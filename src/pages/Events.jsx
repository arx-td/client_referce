import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Calendar,
  MapPin,
  ArrowRight,
  LayoutGrid,
  List,
  SearchX,
  Users,
} from 'lucide-react';
import { events, categories } from '../data/mock';
import styles from './Events.module.css';

const STATUS_OPTIONS = [
  { key: 'all', label: 'All' },
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'live', label: 'Live' },
  { key: 'sold-out', label: 'Sold Out' },
];

function getStatusClasses(status) {
  switch (status) {
    case 'live':
      return styles.statusLive;
    case 'sold-out':
      return styles.statusSoldOut;
    default:
      return styles.statusUpcoming;
  }
}

function getStatusLabel(status) {
  switch (status) {
    case 'live':
      return 'Live';
    case 'sold-out':
      return 'Sold Out';
    default:
      return 'Upcoming';
  }
}

function StatusBadge({ status }) {
  return (
    <span className={`${styles.statusBadge} ${getStatusClasses(status)}`}>
      {status === 'live' && <span className={styles.pulseIndicator} />}
      {getStatusLabel(status)}
    </span>
  );
}

function ProgressBar({ current, max }) {
  const pct = Math.min((current / max) * 100, 100);
  return (
    <div className={styles.attendeesInfo}>
      <div className={styles.attendeesText}>
        {current.toLocaleString()} / {max.toLocaleString()}
      </div>
      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

/* ── Grid Card ── */
function EventCard({ event }) {
  return (
    <article className={styles.eventCard}>
      <div className={styles.cardImageWrapper}>
        <img
          className={styles.cardImage}
          src={event.image}
          alt={event.title}
          loading="lazy"
        />
        <div className={styles.cardImageOverlay} />
        <span className={styles.categoryBadge}>{event.category}</span>
        <StatusBadge status={event.status} />
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{event.title}</h3>

        <div className={styles.cardMeta}>
          <div className={styles.cardMetaRow}>
            <Calendar />
            <span>
              {event.date} &middot; {event.time}
            </span>
          </div>
          <div className={styles.cardMetaRow}>
            <MapPin />
            <span>
              {event.venue}, {event.city}
            </span>
          </div>
        </div>

        <div className={styles.cardStats}>
          <span className={styles.cardPrice}>{event.price}</span>
          <ProgressBar current={event.attendees} max={event.maxAttendees} />
        </div>

        <div className={styles.organizerRow}>
          <div className={styles.organizerInfo}>
            <img
              className={styles.organizerAvatar}
              src={event.organizer.avatar}
              alt={event.organizer.name}
              loading="lazy"
            />
            <span className={styles.organizerName}>{event.organizer.name}</span>
          </div>
          <Link to={`/events/${event.id}`} className={styles.viewDetailsLink}>
            View Details <ArrowRight />
          </Link>
        </div>
      </div>
    </article>
  );
}

/* ── List Card ── */
function EventListCard({ event }) {
  return (
    <article className={styles.eventListCard}>
      <div className={styles.listImageWrapper}>
        <img
          className={styles.listImage}
          src={event.image}
          alt={event.title}
          loading="lazy"
        />
        <div className={styles.listImageOverlay} />
        <span className={styles.categoryBadge}>{event.category}</span>
      </div>

      <div className={styles.listBody}>
        <div className={styles.listHeader}>
          <h3 className={styles.listTitle}>{event.title}</h3>
          <div className={styles.listBadges}>
            <StatusBadge status={event.status} />
          </div>
        </div>

        <div className={styles.listMetaRow}>
          <span className={styles.listMetaItem}>
            <Calendar /> {event.date} &middot; {event.time}
          </span>
          <span className={styles.listMetaItem}>
            <MapPin /> {event.venue}, {event.city}
          </span>
          <span className={styles.listMetaItem}>
            <Users /> {event.attendees.toLocaleString()} attending
          </span>
        </div>

        <div className={styles.listFooter}>
          <div className={styles.listLeft}>
            <span className={styles.cardPrice}>{event.price}</span>
            <div className={styles.organizerInfo}>
              <img
                className={styles.organizerAvatar}
                src={event.organizer.avatar}
                alt={event.organizer.name}
                loading="lazy"
              />
              <span className={styles.organizerName}>
                {event.organizer.name}
              </span>
            </div>
          </div>
          <Link to={`/events/${event.id}`} className={styles.viewDetailsLink}>
            View Details <ArrowRight />
          </Link>
        </div>
      </div>
    </article>
  );
}

/* ═══════════════════════════════════════════════════════════════
   Events Page
   ═══════════════════════════════════════════════════════════════ */

export default function Events() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeStatus, setActiveStatus] = useState('all');
  const [view, setView] = useState('grid');

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      const matchesSearch = e.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory =
        activeCategory === 'All' || e.category === activeCategory;
      const matchesStatus =
        activeStatus === 'all' || e.status === activeStatus;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [search, activeCategory, activeStatus]);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.headerTop}>
            <div className={styles.headerText}>
              <h1>Events</h1>
              <p>Discover upcoming nightlife events near you</p>
            </div>
            <span className={styles.resultCount}>
              <strong>{filteredEvents.length}</strong> event
              {filteredEvents.length !== 1 ? 's' : ''} found
            </span>
          </div>

          {/* Search */}
          <div className={styles.searchRow}>
            <div className={styles.searchWrapper}>
              <Search className={styles.searchIcon} size={18} />
              <input
                className={styles.searchInput}
                type="text"
                placeholder="Search events by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Filters */}
          <div className={styles.filterRow}>
            <div className={styles.filterGroup}>
              <span className={styles.filterLabel}>Category</span>
              <button
                className={
                  activeCategory === 'All'
                    ? styles.filterBtnActive
                    : styles.filterBtn
                }
                onClick={() => setActiveCategory('All')}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  className={
                    activeCategory === cat.name
                      ? styles.filterBtnActive
                      : styles.filterBtn
                  }
                  onClick={() => setActiveCategory(cat.name)}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>

            <div className={styles.filterGroup}>
              <span className={styles.filterLabel}>Status</span>
              {STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  className={
                    activeStatus === opt.key
                      ? styles.statusBtnActive
                      : styles.filterBtn
                  }
                  onClick={() => setActiveStatus(opt.key)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className={styles.viewToggle}>
              <button
                className={
                  view === 'grid' ? styles.viewBtnActive : styles.viewBtn
                }
                onClick={() => setView('grid')}
                aria-label="Grid view"
              >
                <LayoutGrid size={18} />
              </button>
              <button
                className={
                  view === 'list' ? styles.viewBtnActive : styles.viewBtn
                }
                onClick={() => setView('list')}
                aria-label="List view"
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        {filteredEvents.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              <SearchX size={36} />
            </div>
            <h2 className={styles.emptyTitle}>No events found</h2>
            <p className={styles.emptyText}>
              We couldn't find any events matching your filters. Try adjusting
              your search or clearing the filters.
            </p>
            <button
              className={styles.emptyBtn}
              onClick={() => {
                setSearch('');
                setActiveCategory('All');
                setActiveStatus('all');
              }}
            >
              Clear all filters
            </button>
          </div>
        ) : view === 'grid' ? (
          <div className={styles.eventsGrid}>
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className={styles.eventsList}>
            {filteredEvents.map((event) => (
              <EventListCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
