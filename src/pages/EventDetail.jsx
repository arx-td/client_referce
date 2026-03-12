import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Building2,
  Ticket,
  Users,
  Copy,
  Check,
  SearchX,
} from 'lucide-react';
import { events } from '../data/mock';
import styles from './EventDetail.module.css';

function getStatusClass(status) {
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
      return 'Live Now';
    case 'sold-out':
      return 'Sold Out';
    default:
      return 'Upcoming';
  }
}

export default function EventDetail() {
  const { id } = useParams();
  const [copied, setCopied] = useState(false);

  const event = events.find((e) => String(e.id) === String(id));

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  if (!event) {
    return (
      <div className={styles.page}>
        <div className={styles.notFound}>
          <div className={styles.notFoundIcon}>
            <SearchX size={42} />
          </div>
          <h1 className={styles.notFoundTitle}>Event not found</h1>
          <p className={styles.notFoundText}>
            The event you're looking for doesn't exist or may have been removed.
            Head back to browse all available events.
          </p>
          <Link to="/events" className={styles.notFoundLink}>
            <ArrowLeft size={16} />
            Back to Events
          </Link>
        </div>
      </div>
    );
  }

  const attendeesPct = Math.min(
    (event.attendees / event.maxAttendees) * 100,
    100
  );
  const isSoldOut = event.status === 'sold-out';

  return (
    <div className={styles.page}>
      {/* Back */}
      <Link to="/events" className={styles.backLink}>
        <ArrowLeft />
        Back to Events
      </Link>

      {/* Hero */}
      <div className={styles.hero}>
        <img
          className={styles.heroImage}
          src={event.image}
          alt={event.title}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <div className={styles.heroBadges}>
            <span className={styles.heroCategoryBadge}>{event.category}</span>
            <span
              className={`${styles.heroStatusBadge} ${getStatusClass(event.status)}`}
            >
              {event.status === 'live' && (
                <span className={styles.pulseIndicator} />
              )}
              {getStatusLabel(event.status)}
            </span>
          </div>
          <h1 className={styles.heroTitle}>{event.title}</h1>
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        {/* Main Column */}
        <div className={styles.mainCol}>
          {/* About */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>About this Event</h2>
            <p className={styles.description}>{event.description}</p>
          </section>

          {/* Details */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Event Details</h2>
            <div className={styles.detailsList}>
              <div className={styles.detailItem}>
                <div className={styles.detailIcon}>
                  <Calendar />
                </div>
                <div className={styles.detailText}>
                  <span className={styles.detailLabel}>Date</span>
                  <span className={styles.detailValue}>{event.date}</span>
                </div>
              </div>

              <div className={styles.detailItem}>
                <div className={styles.detailIcon}>
                  <Clock />
                </div>
                <div className={styles.detailText}>
                  <span className={styles.detailLabel}>Time</span>
                  <span className={styles.detailValue}>{event.time}</span>
                </div>
              </div>

              <div className={styles.detailItem}>
                <div className={styles.detailIcon}>
                  <Building2 />
                </div>
                <div className={styles.detailText}>
                  <span className={styles.detailLabel}>Venue</span>
                  <span className={styles.detailValue}>{event.venue}</span>
                </div>
              </div>

              <div className={styles.detailItem}>
                <div className={styles.detailIcon}>
                  <MapPin />
                </div>
                <div className={styles.detailText}>
                  <span className={styles.detailLabel}>City</span>
                  <span className={styles.detailValue}>{event.city}</span>
                </div>
              </div>

              <div className={styles.detailItem}>
                <div className={styles.detailIcon}>
                  <Ticket />
                </div>
                <div className={styles.detailText}>
                  <span className={styles.detailLabel}>Price</span>
                  <span className={styles.detailValue}>{event.price}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Tags */}
          {event.tags && event.tags.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Tags</h2>
              <div className={styles.tagsGrid}>
                {event.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    #{tag}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className={styles.sidebar}>
          {/* Ticket Card */}
          <div className={styles.ticketCard}>
            <div className={styles.priceRow}>
              <span className={styles.priceLabel}>Price</span>
              <span className={styles.priceValue}>{event.price}</span>
            </div>

            <div className={styles.attendeesSection}>
              <div className={styles.attendeesHeader}>
                <span className={styles.attendeesLabel}>
                  <Users size={14} style={{ marginRight: 6, verticalAlign: 'text-bottom' }} />
                  Attendees
                </span>
                <span className={styles.attendeesCount}>
                  {event.attendees.toLocaleString()} /{' '}
                  {event.maxAttendees.toLocaleString()}
                </span>
              </div>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${attendeesPct}%` }}
                />
              </div>
            </div>

            <button
              className={
                isSoldOut ? styles.ticketBtnDisabled : styles.ticketBtn
              }
              disabled={isSoldOut}
            >
              {isSoldOut ? 'Sold Out' : 'Get Tickets'}
            </button>
          </div>

          {/* Organizer Card */}
          <div className={styles.organizerCard}>
            <span className={styles.organizerCardTitle}>Organized by</span>
            <img
              className={styles.organizerAvatar}
              src={event.organizer.avatar}
              alt={event.organizer.name}
            />
            <h3 className={styles.organizerName}>{event.organizer.name}</h3>
          </div>

          {/* Share Card */}
          <div className={styles.shareCard}>
            <p className={styles.shareTitle}>Share this event</p>
            <button className={styles.shareBtn} onClick={handleCopyLink}>
              {copied ? (
                <>
                  <Check /> Copied!
                </>
              ) : (
                <>
                  <Copy /> Copy link
                </>
              )}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
