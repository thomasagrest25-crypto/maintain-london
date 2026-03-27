import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Wrench,
  Flame,
  Zap,
  Home,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  Camera,
  ChevronRight,
} from 'lucide-react'
import './index.css'

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768)
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])
  return isMobile
}

// ─── FadeInUp wrapper ─────────────────────────────────────────────────────────
function FadeInUp({ children, delay = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

// ─── Header ───────────────────────────────────────────────────────────────────
function Header() {
  const isMobile = useIsMobile()
  return (
    <header
      className="sticky top-0 z-50"
      style={{ boxShadow: '0 2px 10px rgba(0,0,0,0.08)' }}
    >
      {/* Top bar */}
      <div style={{ backgroundColor: '#141419' }}>
        <div
          style={{ maxWidth: '1280px', margin: '0 auto', padding: '6px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <a
            href="tel:07XXXXXXXXX"
            style={{
              color: '#ffffff',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: '10px',
              fontWeight: 400,
              textDecoration: 'none',
            }}
          >
            07XXX XXX XXX
          </a>
          {!isMobile && (
            <span
              style={{
                color: '#ffffff',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: '10px',
                fontWeight: 400,
              }}
            >
              East London's Trusted Plumbers
            </span>
          )}
        </div>
      </div>

      {/* Main nav */}
      <div style={{ backgroundColor: '#ffffff' }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: isMobile ? '12px 16px' : '16px 24px',
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr auto' : '1fr auto 1fr',
          alignItems: 'center',
        }}>
          {/* Logo */}
          <img
            src="/images/maintain_london_logo.jpg"
            alt="Maintain London"
            style={{ height: isMobile ? '52px' : '120px', width: 'auto', maxWidth: isMobile ? '150px' : '280px', objectFit: 'contain' }}
          />

          {/* Nav links */}
          {!isMobile && (
            <nav style={{ display: 'flex', alignItems: 'center', gap: '32px', justifySelf: 'center' }}>
              {[
                ['Services', '#services'],
                ['About', '#about'],
                ['Our Work', '#work'],
                ['Landlords', '#landlords'],
                ['Contact', '#contact'],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontWeight: 500,
                    fontSize: '12px',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    color: '#141419',
                    textDecoration: 'none',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => (e.target.style.color = '#FF6B00')}
                  onMouseLeave={(e) => (e.target.style.color = '#141419')}
                >
                  {label}
                </a>
              ))}
            </nav>
          )}

          {/* CTA button */}
          <a
            href="#contact"
            style={{
              justifySelf: 'end',
              border: '2px solid #FF6B00',
              color: '#FF6B00',
              backgroundColor: 'transparent',
              borderRadius: '3px',
              padding: isMobile ? '7px 14px' : '8px 20px',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 500,
              fontSize: isMobile ? '11px' : '13px',
              textDecoration: 'none',
              transition: 'background-color 0.2s, color 0.2s',
              display: 'inline-block',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#FF6B00'
              e.target.style.color = '#ffffff'
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent'
              e.target.style.color = '#FF6B00'
            }}
          >
            Get a Free Quote
          </a>
        </div>
      </div>
    </header>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const isMobile = useIsMobile()
  return (
    <section style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#141419', minHeight: isMobile ? '80vh' : 'auto' }}>
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'absolute',
          top: 0, left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
        }}
      >
        <source src="/images/hero-video.mp4" type="video/mp4" />
      </video>
      {/* Dark overlay so text stays readable */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.6)',
        zIndex: 1,
      }} />
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: isMobile ? '80px 20px 60px' : '100px 24px 80px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
          width: '100%',
        }}
      >
        {/* H1 first */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 700,
            fontSize: isMobile ? '28px' : '52px',
            color: '#ffffff',
            lineHeight: 1.15,
            marginBottom: '20px',
          }}
        >
          Plumbing &amp; Heating Specialists
        </motion.h1>

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
        >
          <span
            style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: '#FF6B00',
              display: 'block',
              marginBottom: '20px',
            }}
          >
            Based in Hackney, East London
          </span>
        </motion.div>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          style={{
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            fontSize: isMobile ? '15px' : '18px',
            fontWeight: 400,
            color: '#aaaaaa',
            marginBottom: '36px',
            maxWidth: '600px',
          }}
        >
          Family-run. 30+ years experience. Transparent pricing.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
          style={{
            display: 'flex',
            gap: '16px',
            flexDirection: isMobile ? 'column' : 'row',
            alignItems: 'stretch',
            width: isMobile ? '100%' : 'auto',
            justifyContent: 'center',
          }}
        >
          <a
            href="#contact"
            style={{
              backgroundColor: '#FF6B00',
              color: '#ffffff',
              borderRadius: '3px',
              padding: '14px 28px',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 600,
              fontSize: '14px',
              textDecoration: 'none',
              display: 'block',
              textAlign: 'center',
            }}
          >
            Get a Free Quote
          </a>
          <a
            href="#services"
            style={{
              border: '2px solid #ffffff',
              color: '#ffffff',
              backgroundColor: 'transparent',
              borderRadius: '3px',
              padding: '12px 28px',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 600,
              fontSize: '14px',
              textDecoration: 'none',
              display: 'block',
              textAlign: 'center',
            }}
          >
            Our Services
          </a>
        </motion.div>
      </div>

      {/* Wave divider */}
      <div style={{ lineHeight: 0, marginTop: '-1px', position: 'relative', zIndex: 2 }}>
        <svg
          viewBox="0 0 1440 60"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: 'block', width: '100%' }}
          preserveAspectRatio="none"
        >
          <path
            d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  )
}

// ─── Intro ────────────────────────────────────────────────────────────────────
function Intro() {
  const isMobile = useIsMobile()
  return (
    <section
      id="about"
      style={{ backgroundColor: '#ffffff', padding: isMobile ? '48px 16px' : '80px 24px' }}
    >
      <div
        style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}
      >
        <FadeInUp>
          <h2
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 600,
              fontSize: isMobile ? '22px' : '28px',
              color: '#141419',
              lineHeight: 1.5,
              marginBottom: '20px',
            }}
          >
            We specialise in domestic plumbing, heating, and gas services. Delivering quality workmanship across East London.
          </h2>
        </FadeInUp>
        <FadeInUp delay={0.15}>
          <p
            style={{
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: '16px',
              fontWeight: 400,
              color: '#666666',
              lineHeight: 1.7,
            }}
          >
            As a family-run business with 30+ years of experience, Maintain London
            provides complete plumbing and heating services tailored to homeowners,
            landlords, and estate agents.
          </p>
        </FadeInUp>
      </div>
    </section>
  )
}

// ─── Services ─────────────────────────────────────────────────────────────────
const services = [
  {
    icon: Wrench,
    title: 'General Plumbing',
    paragraphs: [
      'At Maintain London, we deliver professional plumbing services that homeowners and landlords across East London can rely on. From first and second fix installations to emergency repairs, every job is handled with precision and care. All installations are air tested and compliant with current regulations.',
      'We cover taps, sinks, toilets, baths, showers, burst pipe repairs, washing machine and dishwasher installations, cold water tanks, shower pumps, blocked drains, and general maintenance.',
    ],
  },
  {
    icon: Flame,
    title: 'Heating & Hot Water',
    paragraphs: [
      'We provide complete heating and hot water solutions for domestic properties across East London. Whether you need a new boiler installation, a power flush to restore system efficiency, or radiator repairs, our team delivers reliable results every time.',
      'Services include new boiler installations, power flushing, radiator and valve repairs, electric shower installations, unvented cylinders, open-vented hot water tanks, and immersion heater installations.',
    ],
  },
  {
    icon: Zap,
    title: 'Gas Services',
    paragraphs: [
      'Maintain London provides safe, professional gas appliance installations for domestic properties. All gas work is carried out to the highest safety standards and in full compliance with current UK regulations. We install gas cookers, ovens, and hob connections, correctly and safely.',
    ],
  },
  {
    icon: Home,
    title: 'Kitchens & Bathrooms',
    paragraphs: [
      'We offer a complete supply and fit service for new kitchens and bathrooms. From planning through to final finishes, our multi-trade capability means we coordinate all aspects in-house, delivering quality workmanship you can trust.',
    ],
  },
]

function Services() {
  const isMobile = useIsMobile()
  return (
    <section
      id="services"
      style={{ backgroundColor: '#ffffff', padding: isMobile ? '48px 16px' : '80px 24px' }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Label */}
        <FadeInUp>
          <div style={{ textAlign: 'center', marginBottom: '16px' }}>
            <span
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: '#FF6B00',
              }}
            >
              Our Services
            </span>
          </div>
        </FadeInUp>

        {/* H2 */}
        <FadeInUp delay={0.05}>
          <h2
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 700,
              fontSize: isMobile ? '28px' : '36px',
              color: '#141419',
              textAlign: 'center',
              marginBottom: '48px',
            }}
          >
            Every Trade. One Team.
          </h2>
        </FadeInUp>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(min(480px, 100%), 1fr))',
            gap: '40px',
          }}
        >
          {services.map((svc, i) => {
            const Icon = svc.icon
            return (
              <FadeInUp key={i} delay={i * 0.1}>
                <div
                  style={{
                    borderLeft: '4px solid #FF6B00',
                    paddingLeft: '24px',
                  }}
                >
                  <Icon size={24} color="#FF6B00" style={{ marginBottom: '12px' }} />
                  <h3
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                      fontWeight: 600,
                      fontSize: '20px',
                      color: '#141419',
                      marginBottom: '12px',
                    }}
                  >
                    {svc.title}
                  </h3>
                  {svc.paragraphs.map((p, j) => (
                    <p
                      key={j}
                      style={{
                        fontFamily: 'Plus Jakarta Sans, sans-serif',
                        fontSize: '15px',
                        color: '#666666',
                        lineHeight: 1.7,
                        marginBottom: j < svc.paragraphs.length - 1 ? '12px' : 0,
                      }}
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </FadeInUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─── Statement ────────────────────────────────────────────────────────────────
function Statement() {
  const isMobile = useIsMobile()
  return (
    <section
      style={{ backgroundColor: '#f9fafb', padding: isMobile ? '48px 16px' : '80px 24px', textAlign: 'center' }}
    >
      <div style={{ maxWidth: '750px', margin: '0 auto' }}>
        <FadeInUp>
          <h2
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 600,
              fontSize: isMobile ? '20px' : '26px',
              color: '#141419',
              lineHeight: 1.5,
              marginBottom: '16px',
            }}
          >
            With 30+ years of proven experience, Maintain London delivers reliable
            domestic services across East London — trusted by homeowners, landlords,
            and estate agents.
          </h2>
        </FadeInUp>
        <FadeInUp delay={0.15}>
          <p
            style={{
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: '15px',
              color: '#666666',
              lineHeight: 1.7,
            }}
          >
            We combine skilled workmanship with transparent pricing, ensuring every job
            is delivered safely, professionally, and to the highest standard.
          </p>
        </FadeInUp>
      </div>
    </section>
  )
}

// ─── Gallery ──────────────────────────────────────────────────────────────────
const galleryImages = [
  { src: '/images/plumbing_work_1.jpg', alt: 'Plumbing work' },
  { src: '/images/plumbing_work_2.jpg', alt: 'Plumbing installation' },
  { src: '/images/bathroom_work_1.jpg', alt: 'Bathroom renovation' },
  { src: '/images/bathroom_work_2.jpg', alt: 'Bathroom fitting' },
]

function Gallery() {
  const isMobile = useIsMobile()
  return (
    <section
      id="work"
      style={{ backgroundColor: '#ffffff', padding: isMobile ? '48px 16px' : '80px 24px' }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <FadeInUp>
          <span
            style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: '#FF6B00',
              display: 'block',
              marginBottom: '12px',
            }}
          >
            Our Work
          </span>
          <h2
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 700,
              fontSize: isMobile ? '26px' : '36px',
              color: '#141419',
              marginBottom: '32px',
            }}
          >
            Recent Projects
          </h2>
        </FadeInUp>

        <div
          className="gallery-masonry"
          style={{
            columnCount: isMobile ? 1 : 3,
            columnGap: '16px',
          }}
        >
          {galleryImages.map((img, i) => (
            <motion.img
              key={i}
              src={img.src}
              alt={img.alt}
              style={{
                breakInside: 'avoid',
                marginBottom: '16px',
                borderRadius: '8px',
                width: '100%',
                display: 'block',
                cursor: 'pointer',
              }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Checkatrade ──────────────────────────────────────────────────────────────
const vettingItems = [
  'Identity Verified',
  'Public Liability Insurance',
  'Trade Qualifications',
  '16+ Customer Reviews',
  'References Checked',
  'Ongoing Monitoring',
]

function Checkatrade() {
  const isMobile = useIsMobile()
  return (
    <section style={{ backgroundColor: '#f9fafb', padding: isMobile ? '48px 16px' : '80px 24px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div
          className="two-col"
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '45% 55%',
            gap: '60px',
            alignItems: 'center',
          }}
        >
          {/* Left */}
          <FadeInUp>
            <span
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: '#FF6B00',
                display: 'block',
                marginBottom: '12px',
              }}
            >
              Verified by Checkatrade
            </span>
            <h2
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 700,
                fontSize: isMobile ? '26px' : '36px',
                color: '#141419',
                marginBottom: '16px',
              }}
            >
              Vetted &amp; Verified
            </h2>
            <p
              style={{
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: '15px',
                color: '#666666',
                lineHeight: 1.7,
                marginBottom: '32px',
              }}
            >
              Maintain London has passed all 12 Checkatrade vetting checks — giving
              you complete peace of mind that you're hiring a trusted, qualified
              professional.
            </p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
              <span
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 800,
                  fontSize: isMobile ? '48px' : '64px',
                  color: '#FF6B00',
                  lineHeight: 1,
                }}
              >
                9.31
              </span>
              <span
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 600,
                  fontSize: '24px',
                  color: '#141419',
                }}
              >
                /10
              </span>
            </div>
            <p
              style={{
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: '14px',
                color: '#666666',
                marginTop: '8px',
              }}
            >
              Based on 16 verified reviews
            </p>
          </FadeInUp>

          {/* Right — 2-col grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
              gap: '12px',
            }}
          >
            {vettingItems.map((item, i) => (
              <FadeInUp key={i} delay={i * 0.07}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 16px',
                  }}
                >
                  <CheckCircle size={18} color="#22c55e" style={{ flexShrink: 0 }} />
                  <span
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                      fontWeight: 500,
                      fontSize: '14px',
                      color: '#141419',
                    }}
                  >
                    {item}
                  </span>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Landlords ────────────────────────────────────────────────────────────────
function Landlords() {
  const isMobile = useIsMobile()
  return (
    <section
      id="landlords"
      style={{ backgroundColor: '#141419', padding: isMobile ? '48px 16px' : '80px 24px' }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div
          className="two-col"
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
            gap: '60px',
            alignItems: 'start',
          }}
        >
          {/* Left */}
          <FadeInUp>
            <span
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: '#FF6B00',
                display: 'block',
                marginBottom: '12px',
              }}
            >
              For Landlords &amp; Estate Agents
            </span>
            <h2
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 700,
                fontSize: isMobile ? '26px' : '36px',
                color: '#ffffff',
                marginBottom: '20px',
              }}
            >
              Built for Landlords
            </h2>
            <p
              style={{
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: '15px',
                color: '#aaaaaa',
                lineHeight: 1.7,
              }}
            >
              With 15+ years of experience working directly with estate agents and
              landlords, we understand the demands of property management. We offer
              discounted rates for multi-property portfolios and are available at short
              notice to minimise disruption for your tenants.
            </p>
          </FadeInUp>

          {/* Right — stat boxes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              {
                stat: '15+',
                label: 'Years with landlords & estate agents',
              },
              {
                stat: 'Multi-Property',
                label: 'Discounted rates available',
              },
              {
                stat: 'Short Notice',
                label: 'Available for urgent call-outs',
              },
            ].map((item, i) => (
              <FadeInUp key={i} delay={i * 0.1}>
                <div
                  style={{
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '8px',
                    padding: '24px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                      fontWeight: 700,
                      fontSize: '28px',
                      color: '#FF6B00',
                      display: 'block',
                      marginBottom: '4px',
                    }}
                  >
                    {item.stat}
                  </span>
                  <span
                    style={{
                      fontFamily: 'Plus Jakarta Sans, sans-serif',
                      fontSize: '14px',
                      color: '#aaaaaa',
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── CTA Strip ────────────────────────────────────────────────────────────────
function CTAStrip() {
  const isMobile = useIsMobile()
  return (
    <section
      style={{
        backgroundColor: '#ffffff',
        borderTop: '1px solid #e2e2e2',
        borderBottom: '1px solid #e2e2e2',
        padding: isMobile ? '40px 16px' : '60px 24px',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div
          className="two-col"
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
            gap: '40px',
            alignItems: 'center',
          }}
        >
          {/* Left */}
          <div>
            <h3
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 600,
                fontSize: isMobile ? '20px' : '24px',
                color: '#141419',
                marginBottom: '8px',
              }}
            >
              Contact Maintain London
            </h3>
            <p
              style={{
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: '16px',
                color: '#666666',
              }}
            >
              Get in touch with us today!
            </p>
          </div>

          {/* Right */}
          <div>
            <p
              style={{
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: '15px',
                color: '#666666',
                marginBottom: '20px',
                lineHeight: 1.7,
              }}
            >
              Looking to book a job or need a free quote? Fill in the form below or
              call us directly.
            </p>
            <a
              href="#contact"
              style={{
                backgroundColor: '#FF6B00',
                color: '#ffffff',
                borderRadius: '3px',
                padding: '12px 28px',
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 600,
                fontSize: '14px',
                textDecoration: 'none',
                display: isMobile ? 'block' : 'inline-block',
                textAlign: 'center',
              }}
            >
              Get a Free Quote →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Contact Form ─────────────────────────────────────────────────────────────
function Contact() {
  const isMobile = useIsMobile()
  return (
    <section
      id="contact"
      style={{ backgroundColor: '#ffffff', padding: isMobile ? '48px 16px' : '80px 24px' }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div
          className="two-col"
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
            gap: '60px',
          }}
        >
          {/* Left */}
          <FadeInUp>
            <h2
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 700,
                fontSize: isMobile ? '26px' : '32px',
                color: '#141419',
                marginBottom: '16px',
              }}
            >
              Get a Free Quote
            </h2>
            <p
              style={{
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: '15px',
                color: '#666666',
                lineHeight: 1.7,
                marginBottom: '36px',
              }}
            >
              Whether it's a dripping tap or a full bathroom refit — we're ready.
              Fill in the form or reach us directly.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {[
                { icon: Phone, label: 'Phone', value: '07XXX XXX XXX' },
                { icon: Mail, label: 'Email', value: 'hello@maintainlondon.co.uk' },
                { icon: MapPin, label: 'Location', value: 'Hackney, East London' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label}>
                  <span
                    style={{
                      fontFamily: 'Outfit, sans-serif',
                      fontSize: '11px',
                      fontWeight: 500,
                      letterSpacing: '1.5px',
                      textTransform: 'uppercase',
                      color: '#FF6B00',
                      display: 'block',
                      marginBottom: '4px',
                    }}
                  >
                    {label}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Icon size={16} color="#FF6B00" />
                    <span
                      style={{
                        fontFamily: 'Plus Jakarta Sans, sans-serif',
                        fontSize: '15px',
                        color: '#141419',
                        fontWeight: 500,
                      }}
                    >
                      {value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </FadeInUp>

          {/* Right — form */}
          <FadeInUp delay={0.15}>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { id: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                { id: 'phone', label: 'Phone', type: 'tel', placeholder: '07XXX XXX XXX' },
              ].map(({ id, label, type, placeholder }) => (
                <div key={id}>
                  <label
                    htmlFor={id}
                    style={{
                      fontFamily: 'Plus Jakarta Sans, sans-serif',
                      fontSize: '13px',
                      color: '#666666',
                      display: 'block',
                      marginBottom: '6px',
                    }}
                  >
                    {label}
                  </label>
                  <input
                    id={id}
                    type={type}
                    placeholder={placeholder}
                    style={{
                      border: '1px solid #e2e2e2',
                      borderRadius: '4px',
                      padding: '12px 16px',
                      width: '100%',
                      fontFamily: 'Plus Jakarta Sans, sans-serif',
                      fontSize: '15px',
                      color: '#141419',
                      backgroundColor: '#ffffff',
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
              ))}

              <div>
                <label
                  htmlFor="service"
                  style={{
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                    fontSize: '13px',
                    color: '#666666',
                    display: 'block',
                    marginBottom: '6px',
                  }}
                >
                  Service
                </label>
                <select
                  id="service"
                  style={{
                    border: '1px solid #e2e2e2',
                    borderRadius: '4px',
                    padding: '12px 16px',
                    width: '100%',
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                    fontSize: '15px',
                    color: '#141419',
                    backgroundColor: '#ffffff',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                >
                  <option value="">Select a service...</option>
                  <option value="plumbing">General Plumbing</option>
                  <option value="heating">Heating &amp; Hot Water</option>
                  <option value="boiler">Boiler Installation</option>
                  <option value="gas">Gas Services</option>
                  <option value="kitchen">Kitchen Installation</option>
                  <option value="bathroom">Bathroom Installation</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  style={{
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                    fontSize: '13px',
                    color: '#666666',
                    display: 'block',
                    marginBottom: '6px',
                  }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Tell us about your job..."
                  style={{
                    border: '1px solid #e2e2e2',
                    borderRadius: '4px',
                    padding: '12px 16px',
                    width: '100%',
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                    fontSize: '15px',
                    color: '#141419',
                    backgroundColor: '#ffffff',
                    outline: 'none',
                    resize: 'vertical',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  width: '100%',
                  backgroundColor: '#FF6B00',
                  color: '#ffffff',
                  borderRadius: '3px',
                  padding: '14px',
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 600,
                  fontSize: '15px',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Get My Free Quote
              </button>
            </form>
          </FadeInUp>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const isMobile = useIsMobile()
  return (
    <footer style={{ backgroundColor: '#ffffff', borderTop: '1px solid #e2e2e2' }}>
      {/* Top row */}
      <div style={{ padding: isMobile ? '40px 16px' : '60px 24px' }}>
        <div
          className="footer-grid"
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 2fr 1fr',
            gap: '48px',
          }}
        >
          {/* Col 1 — Main Menu */}
          <div>
            <h5
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 500,
                fontSize: '14px',
                color: '#141419',
                marginBottom: '20px',
              }}
            >
              Main Menu
            </h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                ['Services', '#services'],
                ['About', '#about'],
                ['Our Work', '#work'],
                ['Landlords', '#landlords'],
                ['Contact', '#contact'],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    style={{
                      fontFamily: 'Plus Jakarta Sans, sans-serif',
                      fontSize: '14px',
                      color: '#666666',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={(e) => (e.target.style.color = '#FF6B00')}
                    onMouseLeave={(e) => (e.target.style.color = '#666666')}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2 — About */}
          <div>
            <h5
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 500,
                fontSize: '14px',
                color: '#141419',
                marginBottom: '20px',
              }}
            >
              About Maintain London
            </h5>
            <p
              style={{
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: '14px',
                color: '#666666',
                lineHeight: 1.7,
                marginBottom: '12px',
              }}
            >
              Maintain London is a family-run plumbing and heating business based in
              Hackney, East London. We've been delivering professional domestic services
              to homeowners, landlords, and estate agents for over 30 years.
            </p>
            <p
              style={{
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: '14px',
                color: '#666666',
                lineHeight: 1.7,
                marginBottom: '16px',
              }}
            >
              Every job is carried out to the highest standard — on time, on budget,
              and with full transparency from start to finish.
            </p>
            <a
              href="#"
              style={{
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: '14px',
                color: '#FF6B00',
                textDecoration: 'none',
              }}
            >
              Privacy Policy
            </a>
          </div>

          {/* Col 3 — Contact */}
          <div>
            <h5
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 500,
                fontSize: '14px',
                color: '#141419',
                marginBottom: '20px',
              }}
            >
              Contact Details
            </h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={14} color="#FF6B00" />
                <span
                  style={{
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                    fontSize: '14px',
                    color: '#666666',
                  }}
                >
                  07XXX XXX XXX
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={14} color="#FF6B00" />
                <span
                  style={{
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                    fontSize: '14px',
                    color: '#666666',
                  }}
                >
                  hello@maintainlondon.co.uk
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Camera size={14} color="#FF6B00" />
                <a
                  href="https://instagram.com/maintainlondon"
                  style={{
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                    fontSize: '14px',
                    color: '#666666',
                    textDecoration: 'none',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => (e.target.style.color = '#FF6B00')}
                  onMouseLeave={(e) => (e.target.style.color = '#666666')}
                >
                  @maintainlondon
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: '1px solid #e2e2e2',
          backgroundColor: '#f9fafb',
          padding: '20px 24px',
        }}
      >
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <img
            src="/images/maintain_london_logo.jpg"
            alt="Maintain London"
            style={{ height: '32px', width: 'auto', maxWidth: '120px', objectFit: 'contain' }}
          />
          <p
            style={{
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: '13px',
              color: '#aaaaaa',
            }}
          >
            &copy; 2026 Maintain London. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div style={{ overflowX: 'hidden' }}>
      <Header />
      <Hero />
      <Intro />
      <Services />
      <Statement />
      <Gallery />
      <Checkatrade />
      <Landlords />
      <CTAStrip />
      <Contact />
      <Footer />
    </div>
  )
}
