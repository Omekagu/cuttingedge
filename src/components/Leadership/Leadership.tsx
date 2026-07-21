import styles from './Leadership.module.scss'

const team = [
  {
    name: 'Paul Ugiagbe Umoh',
    title: 'Chairman',
    bio: 'With over twenty-eight years of hospitality experience, Paul combines professionalism with strong communication skills to support effective business operations. His expertise spans Accounting, Branding & Marketing, Information Technology, and Management — making him a valuable contributor to strategic and operational decision-making.',
    initials: 'PU',
  },
  {
    name: 'Tola Osunkiyesi',
    title: 'Managing Director',
    bio: null,
    initials: 'TO',
  },
  {
    name: 'Rudi Janse van Rensburg',
    title: 'Executive Director — Operations',
    bio: 'Rudi leads operational excellence and quality assurance across the portfolio, bringing extensive experience in hotel operations and performance optimisation. His structured approach ensures every property achieves its full operational potential.',
    initials: 'RJ',
  },
  {
    name: 'Sandra Ogbahor',
    title: 'Executive Director — Commercial',
    bio: 'Sandra is a hospitality strategist with strong pre-opening expertise and a brand-led approach. She helps hospitality brands build strong foundations, sharpen positioning, and improve visibility — turning strategic insight into practical, commercial action.',
    initials: 'SO',
  },
  {
    name: 'John Eseigbe',
    title: 'Executive Director — Finance',
    bio: null,
    initials: 'JE',
  },
  {
    name: 'Catherine Edeigba',
    title: 'Executive Director',
    bio: null,
    initials: 'CE',
  },
]

export default function Leadership () {
  return (
    <section id="leadership" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>The People Behind the Work</span>
          <h2>Executive Leadership</h2>
          <div className={styles.divider} />
          <p>Experience. Stability. Vision.</p>
        </div>

        <div className={styles.grid}>
          {team.map((member) => (
            <div key={member.name} className={styles.card}>
              <div className={styles.avatar}>
                <span>{member.initials}</span>
              </div>
              <div className={styles.info}>
                <h3>{member.name}</h3>
                <span className={styles.role}>{member.title}</span>
                {member.bio && <p>{member.bio}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
