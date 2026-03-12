import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  MapPin,
  Users,
  Sparkles,
  TrendingUp,
  Building2,
  Ticket,
} from 'lucide-react';
import { events, stats, categories } from '../data/mock';
import styles from './Home.module.css';

const statItems = [
  { key: 'totalEvents', label: 'Total Events', icon: Ticket, value: stats.totalEvents },
  { key: 'activeUsers', label: 'Active Users', icon: Users, value: stats.activeUsers },
  { key: 'citiesCovered', label: 'Cities Covered', icon: Building2, value: stats.citiesCovered },
  { key: 'upcomingEvents', label: 'Upcoming', icon: TrendingUp, value: stats.upcomingEvents },
];

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function Home() {
  const featuredEvents = events.filter((e) => e.isFeatured).slice(0, 3);

  return (
    <div className={styles.page}>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <h1 className={styles.heroHeading}>
            Discover the best{' '}
            <span>nightlife events</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Referce connects you to the hottest clubs, festivals, and live shows
            across the Netherlands. Find your next unforgettable night out.
          </p>

          <div className={styles.heroCtas}>
            <Link to="/events" className={styles.btnPrimary}>
              <Sparkles size={18} />
              Explore Events
            </Link>
            <Link to="/about" className={styles.btnOutline}>
              Learn More
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className={styles.statsRow}>
            {statItems.map((s) => (
              <div key={s.key} className={styles.statCard}>
                <p className={styles.statValue}>{s.value.toLocaleString()}</p>
                <p className={styles.statLabel}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Events ── */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Featured Events</h2>
            <Link to="/events" className={styles.viewAll}>
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className={styles.eventsGrid}>
            {featuredEvents.map((event) => {
              const pct = Math.round((event.attendees / event.maxAttendees) * 100);
              return (
                <div key={event.id} className={styles.eventCard}>
                  <div className={styles.eventImageWrap}>
                    <img
                      className={styles.eventImage}
                      src={event.image}
                      alt={event.title}
                      loading="lazy"
                    />
                    <div className={styles.eventImageOverlay} />
                    <span className={styles.categoryBadge}>{event.category}</span>
                    {event.status === 'sold-out' && (
                      <span className={styles.soldOutBadge}>Sold Out</span>
                    )}
                  </div>

                  <div className={styles.eventBody}>
                    <h3 className={styles.eventTitle}>{event.title}</h3>
                    <div className={styles.eventMeta}>
                      <span className={styles.eventMetaItem}>
                        <Calendar />
                        {formatDate(event.date)} &middot; {event.time}
                      </span>
                      <span className={styles.eventMetaItem}>
                        <MapPin />
                        {event.venue}, {event.city}
                      </span>
                    </div>

                    <div className={styles.eventFooter}>
                      <p className={styles.eventPrice}>{event.price}</p>
                      <div className={styles.attendeesWrap}>
                        <span className={styles.attendeesText}>
                          {event.attendees.toLocaleString()} / {event.maxAttendees.toLocaleString()}
                        </span>
                        <div className={styles.progressBar}>
                          <div
                            className={styles.progressFill}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <Link
                      to={`/events/${event.slug}`}
                      className={styles.eventBtn}
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Browse by Category</h2>
          </div>

          <div className={styles.categoriesGrid}>
            {categories.map((cat) => (
              <div key={cat.name} className={styles.categoryCard}>
                <div
                  className={styles.categoryIcon}
                  style={{ background: `${cat.color}18` }}
                >
                  {cat.icon}
                </div>
                <p className={styles.categoryName}>{cat.name}</p>
                <p className={styles.categoryCount}>{cat.count} events</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.ctaBanner}>
            <h2 className={styles.ctaHeading}>
              Ready to discover your next event?
            </h2>
            <p className={styles.ctaSubtext}>
              Join thousands of nightlife lovers across the Netherlands.
            </p>
            <Link to="/events" className={styles.btnWhite}>
              Get Started
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
