import styles from './Contact.module.scss'

const contacts = [
  {
    name: 'Rudi Janse Van Rensburg',
    phone: '+234 906 223 0075',
    role: 'Executive Director — Operations',
  },
  {
    name: 'Paul Umoh',
    phone: '+234 803 307 5414',
    role: 'Chairman',
  },
]

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>Get In Touch</span>
          <h2>Contact Us</h2>
          <div className={styles.divider} />
          <p>Ready to transform your hospitality asset? Reach out and let's talk.</p>
        </div>

        <div className={styles.layout}>
          <div className={styles.info}>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <strong>Address</strong>
                <p>5 Adamu Fika Street, Life-Camp<br />Abuja, Nigeria</p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div>
                <strong>Email</strong>
                <p><a href="mailto:info@cuttingedgeltd.com">info@cuttingedgeltd.com</a></p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <div>
                <strong>Registration</strong>
                <p>RC: 8358277</p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
              </div>
              <div>
                <strong>Website</strong>
                <p><a href="https://www.cuttingedgeltd.com" target="_blank" rel="noopener noreferrer">www.cuttingedgeltd.com</a></p>
              </div>
            </div>
          </div>

          <div className={styles.team}>
            <h3>Executive Leadership</h3>
            <div className={styles.directors}>
              {contacts.map((c) => (
                <div key={c.name} className={styles.director}>
                  <div className={styles.avatar}>
                    {c.name.charAt(0)}
                  </div>
                  <div>
                    <strong>{c.name}</strong>
                    <span>{c.role}</span>
                    <a href={`tel:${c.phone.replace(/\s/g, '')}`} className={styles.phone}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.06 6.06l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                      </svg>
                      {c.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.cta}>
              <p>
                CEPSL is more than a solution provider — we are the bridge between vision and
                reality. Join us as we redefine asset value across Nigeria and beyond.
              </p>
              <a href="mailto:info@cuttingedgeltd.com" className={styles.btn}>
                Send Us an Email
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
