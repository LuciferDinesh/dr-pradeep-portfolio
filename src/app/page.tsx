"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Menu, Phone, X } from "lucide-react";

const phoneHref = "tel:+919052632777";
const phoneDisplay = "+91 90526 32777";
const email = "pradeep.kowri@gmail.com";

const navItems = [
  ["Practice", "expertise"],
  ["Profile", "about"],
  ["Appointments", "experience"],
  ["Education", "education"],
  ["Contact", "contact"],
] as const;

const specialtyGroups = [
  {
    index: "01",
    group: "Joint & Reconstruction",
    items: [
      {
        title: "Joint Replacement",
        description: "Primary and complex joint replacement to restore mobility and relieve pain",
      },
      {
        title: "Arthroplasty",
        description: "Surgical reconstruction of damaged articular surfaces to restore joint function",
      },
      {
        title: "Knee Surgery",
        description: "Operative care for ligament injuries, meniscal tears, and knee degeneration",
      },
    ],
  },
  {
    index: "02",
    group: "Arthroscopy & Sports",
    items: [
      {
        title: "Arthroscopy",
        description: "Minimally invasive keyhole procedures for diagnosing and treating joint conditions",
      },
      {
        title: "Shoulder Surgery",
        description: "Surgical management of shoulder instability, rotator cuff tears, and joint stiffness",
      },
      {
        title: "Sports Injury Surgery",
        description: "Repair of tendon, cartilage, and ligament injuries from athletic activity",
      },
    ],
  },
  {
    index: "03",
    group: "Trauma, Spine & Pediatric",
    items: [
      {
        title: "Trauma Surgery",
        description: "Emergency and definitive surgical fixation of fractures and complex injuries",
      },
      {
        title: "Spine Surgery",
        description: "Targeted surgical management of selected spinal conditions",
      },
      {
        title: "Pediatric Orthopedics",
        description: "Assessment and surgical care for bone and joint conditions in children",
      },
    ],
  },
];

const experiences = [
  {
    hospital: "JJ Hospital",
    location: "Tuni, Andhra Pradesh",
    role: "Managing Director & Chief Consultant – Orthopedics",
    period: "2024 – Present",
    points: [
      "Leading orthopedic services and clinical practice",
      "Trauma surgery and fracture management",
      "Arthroplasty and arthroscopy procedures",
    ],
    current: true,
  },
  {
    hospital: "Jupiter Hospitals",
    location: "Rajahmundry, Andhra Pradesh",
    role: "Chief Consultant – Orthopedics",
    period: "2022 – 2024",
    points: [
      "Trauma and fracture management",
      "Joint replacement procedures",
      "Knee and shoulder arthroscopy",
    ],
    current: false,
  },
  {
    hospital: "Sun Star Hospitals",
    location: "Rajahmundry, Andhra Pradesh",
    role: "Chief Consultant – Orthopedics",
    period: "2018 – 2022",
    points: [
      "Orthopedic trauma management",
      "Arthroplasty procedures",
      "Clinical practice with a focus on arthroscopy",
    ],
    current: false,
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <div className="nav-wrap">
          <a
            href="#home"
            className="masthead-brand"
            onClick={() => {
              setActive("");
              closeMenu();
            }}
          >
            <strong>Dr. Kowri Pradeep Kumar</strong>
            <span className="mono">MS Orthopedics</span>
          </a>

          <div className="nav-right">
            <nav
              className={menuOpen ? "nav-links open" : "nav-links"}
              aria-label="Main navigation"
            >
              {navItems.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={active === id ? "active" : ""}
                  onClick={() => {
                    setActive(id);
                    closeMenu();
                  }}
                >
                  {label}
                </a>
              ))}
              <a className="mobile-call" href={phoneHref} onClick={closeMenu}>
                <Phone size={16} strokeWidth={1.5} /> Call {phoneDisplay}
              </a>
            </nav>

            <a className="nav-call mono" href={phoneHref}>
              {phoneDisplay}
            </a>

            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={16} strokeWidth={1.5} /> : <Menu size={16} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="container">
          <div className="hero-grid">
            <div>
              <p className="hero-meta mono">Orthopedic Surgeon · Reg. No. 72384</p>
              <h1>Dr. Kowri Pradeep Kumar</h1>
              <p className="hero-title-sub">
                MS Orthopedics — Managing Director &amp; Chief Consultant
              </p>
              <p className="hero-lead">
                Surgical practice focused on joint replacement, arthroscopy, sports injury repair,
                and fracture trauma at JJ Hospital in Tuni, open 24/7.
              </p>
              <div className="hero-actions">
                <a className="btn-primary" href={phoneHref}>
                  <Phone size={16} strokeWidth={1.5} /> Call for Appointment
                </a>
                <a className="link-inline" href="#about">
                  Curriculum Vitae <ArrowDownRight size={16} strokeWidth={1.5} />
                </a>
              </div>
            </div>

            <figure className="hero-figure">
              <div className="hero-portrait">
                <Image
                  src="/images/doctor-pradeep.jpg"
                  alt="Dr. Kowri Pradeep Kumar, Orthopedic Surgeon"
                  fill
                  priority
                  sizes="(max-width: 960px) 100vw, 40vw"
                />
              </div>
              <figcaption className="hero-figcaption">
                <span>Dr. Kowri Pradeep Kumar, MS</span>
                <span className="mono">JJ Hospital, Tuni</span>
              </figcaption>
            </figure>
          </div>

          <div className="hero-ledger" aria-label="Practice summary">
            <div className="ledger-item">
              <span>Surgeries performed</span>
              <strong className="tabular">5,000+</strong>
            </div>
            <div className="ledger-item">
              <span>In surgical practice</span>
              <strong className="tabular">Since 2016</strong>
            </div>
            <div className="ledger-item">
              <span>JJ Hospital, Tuni</span>
              <strong>Open 24/7</strong>
            </div>
            <div className="ledger-item">
              <span>Medical registration</span>
              <strong className="tabular">No. 72384</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="expertise">
        <div className="container split-layout">
          <div className="sticky-aside">
            <span className="section-index mono">01 / Surgical practice</span>
            <h2 className="section-heading">Areas of clinical focus</h2>
            <p className="section-note">
              Operative and conservative orthopedic care across joint reconstruction, keyhole
              arthroscopy, trauma, spine, and pediatric orthopedics.
            </p>
          </div>

          <div className="practice-groups">
            {specialtyGroups.map((group) => (
              <div key={group.index}>
                <div className="practice-group-head">
                  <h3>{group.group}</h3>
                  <span className="mono">{group.index}</span>
                </div>
                <ul className="practice-list">
                  {group.items.map((item) => (
                    <li className="practice-row" key={item.title}>
                      <strong>{item.title}</strong>
                      <span>{item.description}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container">
          <span className="section-index mono">02 / Clinical profile</span>
          <div className="profile-grid">
            <div className="profile-prose">
              <p className="profile-lead">
                Practicing orthopedic surgery since 2016, with 5,000+ procedures
                performed across trauma, arthroplasty, and arthroscopy.
              </p>
              <p>
                Dr. Kowri Pradeep Kumar currently serves as Managing Director and Chief Consultant
                of Orthopedics at JJ Hospital in Tuni, Andhra Pradesh, where emergency trauma and
                orthopedic consultations operate 24/7.
              </p>
              <p>
                Prior to leading JJ Hospital, he served as Chief Consultant of Orthopedics at
                Jupiter Hospitals and Sun Star Hospitals in Rajahmundry, building a surgical
                practice centered on joint replacement, knee and shoulder arthroscopy, sports
                injuries, spine care, and pediatric orthopedics.
              </p>
            </div>

            <dl className="profile-specs">
              <div className="spec-row">
                <dt>Primary qualification</dt>
                <dd>MS Orthopedics</dd>
              </div>
              <div className="spec-row">
                <dt>Fellowship</dt>
                <dd>Joint Replacement &amp; Sports Medicine</dd>
              </div>
              <div className="spec-row">
                <dt>Current appointment</dt>
                <dd>Managing Director &amp; Chief Consultant, JJ Hospital</dd>
              </div>
              <div className="spec-row">
                <dt>Medical registration</dt>
                <dd className="mono">72384</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section" id="experience">
        <div className="container">
          <span className="section-index mono">03 / Curriculum vitae</span>
          <h2 className="section-heading">Hospital appointments</h2>

          <div className="cv-list">
            {experiences.map((item) => (
              <article className="cv-row" key={item.hospital}>
                <div className="cv-period">
                  <span className="mono">{item.period}</span>
                  {item.current && <strong className="cv-current">Current position</strong>}
                </div>
                <div className="cv-place">
                  <h3>{item.hospital}</h3>
                  <p>{item.location}</p>
                </div>
                <div className="cv-detail">
                  <h4>{item.role}</h4>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="education">
        <div className="container">
          <span className="section-index mono">04 / Academic credentials</span>
          <h2 className="section-heading">Education &amp; recognition</h2>

          <div className="edu-columns">
            <div>
              <h3 className="edu-col-title mono">Degrees &amp; training</h3>
              <div className="edu-entry">
                <div>
                  <strong>MS Orthopedics</strong>
                  <span>GSL Medical College, Rajahmundry</span>
                </div>
                <small className="mono">2013 – 2016</small>
              </div>
              <div className="edu-entry">
                <div>
                  <strong>MBBS</strong>
                  <span>GSL Medical College, Rajahmundry</span>
                </div>
                <small className="mono">2005 – 2011</small>
              </div>
              <div className="edu-entry">
                <div>
                  <strong>Fellowship — Joint Replacement &amp; Sports Medicine</strong>
                  <span>Postgraduate surgical fellowship training</span>
                </div>
                <small className="mono">Fellowship</small>
              </div>
            </div>

            <div>
              <h3 className="edu-col-title mono">Recognition &amp; languages</h3>
              <div className="edu-entry">
                <div>
                  <strong>Best Paper Presentation</strong>
                  <span>State annual conference during MS final year</span>
                </div>
                <small className="mono">Award</small>
              </div>
              <div className="edu-entry">
                <div>
                  <strong>Consultation languages</strong>
                  <span>English, Telugu (Native), Hindi</span>
                </div>
                <small className="mono">3 languages</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="container contact-grid">
          <figure className="hospital-figure">
            <div className="hospital-frame">
              <Image
                src="/images/jj-hospital.png"
                alt="Exterior entrance of JJ Hospitals in Tuni"
                fill
                sizes="(max-width: 960px) 100vw, 45vw"
              />
            </div>
            <figcaption className="hospital-caption">
              JJ Hospital — Tuni, Kakinada, Andhra Pradesh
            </figcaption>
          </figure>

          <div>
            <span className="section-index mono">05 / Consultations</span>
            <h2 className="section-heading">Appointments &amp; hospital location</h2>
            <p className="contact-lead">
              For fracture emergencies, joint replacement consultations, or arthroscopy evaluation,
              contact Dr. Kowri Pradeep Kumar directly at JJ Hospital, Tuni.
            </p>

            <div className="contact-ledger">
              <div className="contact-row">
                <span className="mono">Phone</span>
                <a className="mono" href={phoneHref}>
                  {phoneDisplay}
                </a>
              </div>
              <div className="contact-row">
                <span className="mono">Email</span>
                <a href={`mailto:${email}`}>{email}</a>
              </div>
              <div className="contact-row">
                <span className="mono">Hospital</span>
                <strong>JJ Hospital, Tuni, Kakinada, Andhra Pradesh, India</strong>
              </div>
              <div className="contact-row">
                <span className="mono">Hours</span>
                <strong>Open 24/7</strong>
              </div>
            </div>

            <div className="contact-actions">
              <a className="btn-primary" href={phoneHref}>
                <Phone size={16} strokeWidth={1.5} /> Call {phoneDisplay}
              </a>
              <a className="btn-secondary" href={`mailto:${email}`}>
                Email Clinic <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-left">
            <strong>Dr. Kowri Pradeep Kumar, MS Orthopedics</strong>
            <span>Managing Director &amp; Chief Consultant — JJ Hospital, Tuni · Open 24/7</span>
          </div>
          <div className="footer-right">
            <span className="mono">Medical Registration No. 72384</span>
            <span>© 2026 Dr. Kowri Pradeep Kumar. All rights reserved.</span>
          </div>
        </div>
      </footer>

      <div className="mobile-bottom-bar">
        <a className="mobile-bar-primary" href={phoneHref}>
          <Phone size={16} strokeWidth={1.5} /> Call {phoneDisplay}
        </a>
        <a className="mobile-bar-secondary" href="#contact">
          Location
        </a>
      </div>
    </main>
  );
}
