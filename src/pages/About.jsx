import {
  Target,
  Eye,
  Heart,
  Star,
  Twitter,
  Linkedin,
  Users,
  Building2,
  Ticket,
  TrendingUp,
} from 'lucide-react';
import { stats, testimonials, teamMembers } from '../data/mock';
import styles from './About.module.css';

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description:
      'To make nightlife accessible, discoverable, and unforgettable for everyone. We bridge the gap between event organizers and the people who live for the night.',
    color: 'var(--color-primary-500)',
    bg: 'var(--color-primary-50)',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description:
      'A world where every city has a thriving, inclusive night culture — and a single platform that connects it all. No more missed events, no more FOMO.',
    color: 'var(--color-secondary-500)',
    bg: 'var(--color-secondary-50)',
  },
  {
    icon: Heart,
    title: 'Our Values',
    description:
      'Community first, always. We champion independent venues, local artists, and safe spaces. Great nightlife is built on trust, creativity, and respect.',
    color: 'var(--color-success-500)',
    bg: 'var(--color-success-50)',
  },
];

const statItems = [
  { label: 'Total Events', value: stats.totalEvents, icon: Ticket },
  { label: 'Active Users', value: stats.activeUsers, icon: Users },
  { label: 'Cities Covered', value: stats.citiesCovered, icon: Building2 },
  { label: 'Upcoming', value: stats.upcomingEvents, icon: TrendingUp },
];

export default function About() {
  return (
    <div className={styles.page}>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <h1 className={styles.heroHeading}>About Referce</h1>
          <p className={styles.heroSubtitle}>
            We started Referce because we believe nightlife deserves better
            tools. Our platform brings together event organizers, venues, DJs,
            and partygoers into one vibrant ecosystem — powering the Dutch night
            scene from Amsterdam to Maastricht.
          </p>
        </div>
      </section>

      {/* ── Mission / Vision / Values ── */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>What Drives Us</h2>
          <p className={styles.sectionSubtitle}>
            Three pillars that shape everything we build and every decision we
            make.
          </p>

          <div className={styles.valuesGrid}>
            {values.map((v) => (
              <div key={v.title} className={styles.valueCard}>
                <div
                  className={styles.valueIconWrap}
                  style={{ background: v.bg, color: v.color }}
                >
                  <v.icon />
                </div>
                <h3 className={styles.valueTitle}>{v.title}</h3>
                <p className={styles.valueDesc}>{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Meet Our Team</h2>
          <p className={styles.sectionSubtitle}>
            A small crew with big ambitions — united by a love for music, tech,
            and late nights.
          </p>

          <div className={styles.teamGrid}>
            {teamMembers.map((member) => (
              <div key={member.id} className={styles.teamCard}>
                <img
                  className={styles.teamAvatar}
                  src={member.avatar}
                  alt={member.name}
                  loading="lazy"
                />
                <h3 className={styles.teamName}>{member.name}</h3>
                <p className={styles.teamRole}>{member.role}</p>
                <p className={styles.teamBio}>{member.bio}</p>
                <div className={styles.teamSocials}>
                  {member.socials.twitter && (
                    <a
                      href={member.socials.twitter}
                      className={styles.socialLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on Twitter`}
                    >
                      <Twitter />
                    </a>
                  )}
                  {member.socials.linkedin && (
                    <a
                      href={member.socials.linkedin}
                      className={styles.socialLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                    >
                      <Linkedin />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>What People Say</h2>
          <p className={styles.sectionSubtitle}>
            Organizers, DJs, venue owners, and nightlife lovers share their
            experience with Referce.
          </p>

          <div className={styles.testimonialsGrid}>
            {testimonials.map((t) => (
              <div key={t.id} className={styles.testimonialCard}>
                <div className={styles.stars}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <span
                      key={i}
                      className={
                        i < t.rating ? styles.starFilled : styles.starEmpty
                      }
                    >
                      <Star fill={i < t.rating ? 'currentColor' : 'none'} />
                    </span>
                  ))}
                </div>
                <p className={styles.testimonialQuote}>{t.quote}</p>
                <div className={styles.testimonialAuthor}>
                  <img
                    className={styles.testimonialAvatar}
                    src={t.avatar}
                    alt={t.name}
                    loading="lazy"
                  />
                  <div>
                    <p className={styles.testimonialName}>{t.name}</p>
                    <p className={styles.testimonialRole}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats Banner ── */}
      <section className={styles.statsBanner}>
        <div className={styles.statsGrid}>
          {statItems.map((s) => (
            <div key={s.label} className={styles.statItem}>
              <p className={styles.statValue}>{s.value.toLocaleString()}</p>
              <p className={styles.statLabel}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
