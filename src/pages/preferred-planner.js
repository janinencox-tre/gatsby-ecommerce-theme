import * as React from 'react';

import Layout from '../components/Layout/Layout';
import { toOptimizedImage } from '../helpers/general';

import * as styles from './preferred-planner.module.css';

const PreferredPlannerPage = () => {
  const fontSize = 16;
  const textColor = '#f5f5f5';
  const accentColor = '#d8b77f';
  const cardColor = '#1a1a1a';

  const defaultConfig = {
    hero_title: 'Preferred Planner Access',
    hero_subtitle:
      'An elevated, design-forward bar-and-lounge environment crafted for planners who want unforgettable guest experiences.',
    intro_text:
      'We collaborate with a select group of planners to deliver signature environments anchored by our custom 10-foot Black Bar. Every detail is considered to help you create a seamless, high-impact moment for your clients.',
    hero_image: '/banner2.png',
    cta_link: '/contact',
  };

  const config = {};

  const plannerBenefits = [
    'Access to Signature Collection experiences',
    'Preferred Planner pricing with built-in client margin',
    'Priority communication and scheduling',
    'Client-ready presentation assets',
    'Design-forward environments that photograph beautifully',
  ];

  const heroImage = toOptimizedImage(
    config.hero_image || defaultConfig.hero_image
  );

  return (
    <Layout>
      <div className={styles.root}>
        <div className={styles.container}>
          <section className={`${styles.textCenter} ${styles.sectionMd}`}>
            <h1
              className={styles.heroTitle}
              style={{
                fontSize: `${fontSize * 3}px`,
                fontWeight: 500,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                marginBottom: '18px',
                color: textColor,
              }}
            >
              {config.hero_title || defaultConfig.hero_title}
            </h1>

            <p
              className={styles.heroSubtitle}
              style={{
                fontSize: `${fontSize * 1.25}px`,
                color: '#cfcfcf',
              }}
            >
              {config.hero_subtitle || defaultConfig.hero_subtitle}
            </p>
          </section>

          <section
            className={`${styles.sectionLg} ${styles.heroImageWrapper}`}
            style={{ backgroundColor: cardColor }}
          >
            <div className={styles.heroImageOverlay} />
            <div
              className={styles.heroImage}
              style={{ backgroundImage: `url('${heroImage}')` }}
            />
            <div className={styles.heroCaption}>
              <span
                style={{
                  color: accentColor,
                  letterSpacing: '2px',
                  fontSize: '12px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                }}
              >
                The Signature Environment
              </span>
            </div>
          </section>

          <section className={`${styles.textCenter} ${styles.sectionLg}`}>
            <p
              className={styles.introText}
              style={{
                fontSize: `${fontSize * 1.125}px`,
                color: textColor,
              }}
            >
              {config.intro_text || defaultConfig.intro_text}
            </p>
          </section>

          <section className={styles.sectionXl}>
            <h2
              className={styles.sectionTitle}
              style={{
                fontSize: `${fontSize * 1.6}px`,
                color: textColor,
                borderLeft: `3px solid ${accentColor}`,
              }}
            >
              What Planners Receive
            </h2>

            <div className={styles.benefitGrid}>
              {plannerBenefits.map((item) => (
                <div
                  key={item}
                  className={styles.benefitCard}
                  style={{
                    background: cardColor,
                    color: textColor,
                    fontSize: `${fontSize}px`,
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </section>

          <section className={`${styles.sectionXl} ${styles.experienceSection}`}>
            <h3
              style={{
                fontSize: `${fontSize * 2}px`,
                marginBottom: '20px',
                color: textColor,
              }}
            >
              The Black Bar Society Experience
            </h3>

            <p
              className={styles.experienceCopy}
              style={{ fontSize: `${fontSize * 1.1}px` }}
            >
              A fully styled bar-and-lounge environment centered around our
              custom 10-foot Black Bar, paired with sculptural greenery and
              lounge seating to create a cohesive, elevated guest experience.
            </p>

            <p
              className={styles.experienceNote}
              style={{
                color: accentColor,
                fontSize: `${fontSize * 1.05}px`,
              }}
            >
              Designed to anchor the room.<br />
              Built to support your vision.
            </p>
          </section>

          <section className={`${styles.textCenter} ${styles.sectionXl}`}>
            <a
              className={styles.ctaButton}
              href={config.cta_link || defaultConfig.cta_link}
              style={{
                background: accentColor,
                fontSize: `${fontSize}px`,
              }}
            >
              Apply for Preferred Planner Access
            </a>
          </section>

          <section className={styles.textCenter}>
            <p className={styles.trustLine}>
              Availability for Signature Experiences is intentionally limited
              per event date.
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default PreferredPlannerPage;
