import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  Instagram,
  Twitter,
  Linkedin,
  HelpCircle,
  ArrowRight,
} from 'lucide-react';
import styles from './Contact.module.css';

const SUBJECTS = [
  'General Inquiry',
  'Event Support',
  'Partnership',
  'Bug Report',
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <h1 className={styles.heading}>Get in Touch</h1>
        <p className={styles.subtitle}>
          Have questions? We'd love to hear from you
        </p>
      </header>

      {/* Two-column layout */}
      <div className={styles.grid}>
        {/* Left — Form */}
        <div className={styles.formCard}>
          <h2 className={styles.formTitle}>Send us a message</h2>
          <form onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="contact-name">
                Name
              </label>
              <input
                id="contact-name"
                className={styles.input}
                type="text"
                name="name"
                placeholder="Your full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="contact-email">
                Email
              </label>
              <input
                id="contact-email"
                className={styles.input}
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="contact-subject">
                Subject
              </label>
              <select
                id="contact-subject"
                className={styles.select}
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Select a subject
                </option>
                {SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="contact-message">
                Message
              </label>
              <textarea
                id="contact-message"
                className={styles.textarea}
                name="message"
                placeholder="Tell us what's on your mind..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button className={styles.submitBtn} type="submit">
              <Send size={16} />
              Send Message
            </button>

            {submitted && (
              <div className={styles.successMessage}>
                <CheckCircle size={20} />
                Thanks for reaching out! We'll get back to you within 24 hours.
              </div>
            )}
          </form>
        </div>

        {/* Right — Info */}
        <div className={styles.infoColumn}>
          {/* Email */}
          <div className={styles.infoCard}>
            <div
              className={`${styles.infoIconWrap} ${styles.infoIconPrimary}`}
            >
              <Mail size={22} />
            </div>
            <div className={styles.infoContent}>
              <p className={styles.infoLabel}>support@referce.nl</p>
              <p className={styles.infoDetail}>We reply within 24 hours</p>
            </div>
          </div>

          {/* Phone */}
          <div className={styles.infoCard}>
            <div
              className={`${styles.infoIconWrap} ${styles.infoIconSecondary}`}
            >
              <Phone size={22} />
            </div>
            <div className={styles.infoContent}>
              <p className={styles.infoLabel}>+31 (0)20 123 4567</p>
              <p className={styles.infoDetail}>Mon - Fri, 09:00 - 18:00 CET</p>
            </div>
          </div>

          {/* Location */}
          <div className={styles.infoCard}>
            <div className={`${styles.infoIconWrap} ${styles.infoIconInfo}`}>
              <MapPin size={22} />
            </div>
            <div className={styles.infoContent}>
              <p className={styles.infoLabel}>Amsterdam, Netherlands</p>
              <p className={styles.infoDetail}>
                Keizersgracht 520, 1017 EK Amsterdam
              </p>
            </div>
          </div>

          {/* Social */}
          <div className={styles.socialCard}>
            <p className={styles.socialTitle}>Follow Us</p>
            <div className={styles.socialLinks}>
              <button
                className={styles.socialBtn}
                type="button"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </button>
              <button
                className={styles.socialBtn}
                type="button"
                aria-label="Twitter / X"
              >
                <Twitter size={18} />
              </button>
              <button
                className={styles.socialBtn}
                type="button"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </button>
            </div>
          </div>

          {/* FAQ */}
          <div className={styles.faqCard} role="link" tabIndex={0}>
            <div className={styles.faqIconWrap}>
              <HelpCircle size={22} />
            </div>
            <div className={styles.faqContent}>
              <p className={styles.faqLabel}>Check our FAQ</p>
              <p className={styles.faqDetail}>
                Find instant answers to common questions
              </p>
            </div>
            <ArrowRight size={20} className={styles.faqArrow} />
          </div>
        </div>
      </div>

      {/* Map placeholder */}
      <section className={styles.mapSection}>
        <div className={styles.mapPlaceholder}>
          <div className={styles.mapPin}>
            <MapPin size={24} />
          </div>
          <span className={styles.mapLabel}>
            Amsterdam, Netherlands
          </span>
        </div>
      </section>
    </div>
  );
}
