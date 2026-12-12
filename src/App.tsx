import { useState, useEffect } from 'react'

const NAV_LINKS = ['MODELS', 'CUSTOM BUILDS', 'OUR STORY', 'GALLERY', 'CONTACT']

const BIKES = [
  {
    id: 1,
    name: 'THE SOVEREIGN',
    tagline: 'Old-school soul. Modern muscle.',
    engine: '124ci S&S V-Twin',
    power: '120 HP',
    torque: '130 lb-ft',
    price: '$44,500',
    img: 'https://images.unsplash.com/photo-1759776421813-42b77e5ae090?w=800&h=560&fit=crop&auto=format',
  },
  {
    id: 2,
    name: 'IRON GHOST',
    tagline: 'Stripped down. Wide open.',
    engine: '107ci Milwaukee-Eight',
    power: '98 HP',
    torque: '114 lb-ft',
    price: '$37,900',
    img: 'https://images.unsplash.com/photo-1775264047146-9d937a189bb1?w=800&h=560&fit=crop&auto=format',
  },
  {
    id: 3,
    name: 'CHROME WIDOW',
    tagline: 'Every inch hand-finished.',
    engine: "131ci Screamin' Eagle",
    power: '135 HP',
    torque: '147 lb-ft',
    price: '$59,000',
    img: 'https://images.unsplash.com/photo-1758385857922-1c388fbf6c09?w=800&h=560&fit=crop&auto=format',
  },
]

const BUILD_STEPS = [
  {
    num: '01',
    title: 'CONSULT',
    desc: "We sit down with you — in person or by phone — to understand your vision, your riding style, and the story you want your bike to tell. No rush.",
  },
  {
    num: '02',
    title: 'DESIGN',
    desc: 'Our builders sketch every curve, every weld line, every chrome detail until the silhouette is unmistakably yours. You approve before metal moves.',
  },
  {
    num: '03',
    title: 'FABRICATE',
    desc: 'Skilled hands cut, bend, and weld American steel to spec in our First Street shop. No shortcuts. No outsourcing. Every part earned its place.',
  },
  {
    num: '04',
    title: 'DELIVER',
    desc: 'Paint, chrome, and final assembly are performed one bolt at a time. We hand-deliver within 500 miles. You ride it off our floor.',
  },
]

const TESTIMONIALS = [
  {
    quote: "I've owned a dozen bikes. Nothing has ever turned heads like this one. First Street built exactly what I described — and then some.",
    name: 'Marcus T.',
    city: 'St. Louis, MO',
  },
  {
    quote: "Ray and his crew are the real deal. Old-school craftsmanship, modern engineering. My build took 11 weeks and was worth every day of waiting.",
    name: 'Deborah H.',
    city: 'Oklahoma City, OK',
  },
  {
    quote: 'They listened to what I wanted and pushed back when something wouldn\'t work. That honesty is rare. The bike they delivered is flawless.',
    name: 'Kevin L.',
    city: 'Tulsa, OK',
  },
]

// ─── Components ──────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        backgroundColor: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0)',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid #E0E0E0' : 'none',
        transition: 'background-color 0.35s ease, backdrop-filter 0.35s ease, border-color 0.35s ease',
      }}
    >
      <div
        className="px-6 md:px-10"
        style={{
          maxWidth: 1440,
          margin: '0 auto',
          height: 72,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <a href="#" style={{ textDecoration: 'none', lineHeight: 1 }}>
          <div
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 26,
              fontWeight: 900,
              letterSpacing: '0.14em',
              color: '#111',
              textTransform: 'uppercase',
              lineHeight: 1,
            }}
          >
            FIRST STREET
          </div>
          <div
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: 9,
              letterSpacing: '0.36em',
              color: '#CC0000',
              textTransform: 'uppercase',
              fontWeight: 700,
              marginTop: 2,
            }}
          >
            CUSTOM CYCLES
          </div>
        </a>

        {/* Desktop nav links */}
        <div
          style={{
            display: 'flex',
            gap: 36,
            alignItems: 'center',
          }}
          className="hidden-mobile"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item}
              href="#"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: '0.2em',
                color: '#111',
                textDecoration: 'none',
                textTransform: 'uppercase',
              }}
            >
              {item}
            </a>
          ))}
          <a
            href="#"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: '0.2em',
              color: '#fff',
              textDecoration: 'none',
              textTransform: 'uppercase',
              backgroundColor: '#CC0000',
              padding: '11px 22px',
              display: 'inline-block',
            }}
          >
            START A BUILD
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 8,
            flexDirection: 'column',
            gap: 5,
          }}
          className="show-mobile"
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: 'block',
                width: 24,
                height: 2,
                backgroundColor: '#111',
                transition: 'transform 0.2s',
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="px-6 pt-6 pb-8 md:px-10"
          style={{
            backgroundColor: '#fff',
            borderTop: '1px solid #E0E0E0',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item}
              href="#"
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: '0.16em',
                color: '#111',
                textDecoration: 'none',
                textTransform: 'uppercase',
              }}
            >
              {item}
            </a>
          ))}
          <a
            href="#"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.2em',
              color: '#fff',
              textDecoration: 'none',
              textTransform: 'uppercase',
              backgroundColor: '#CC0000',
              padding: '14px 24px',
              display: 'inline-block',
              marginTop: 8,
              alignSelf: 'flex-start',
            }}
          >
            START A BUILD
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}

function Hero() {
  return (
    <section
      className="flex flex-col lg:min-h-screen lg:flex-row lg:items-center"
      style={{
        position: 'relative',
        backgroundColor: '#F4F4F4',
        overflow: 'hidden',
      }}
    >
      {/* Photo: below the text on small screens, right-side full bleed on desktop */}
      <div
        className="relative order-2 h-[300px] w-full md:h-[440px] lg:absolute lg:top-0 lg:right-0 lg:order-none lg:h-full lg:w-[65%]"
        style={{ backgroundColor: '#DCDCDC' }}
      >
        <img
          src="https://images.unsplash.com/photo-1780853740000-441ba8208ed5?w=1600&h=1100&fit=crop&auto=format"
          alt="Black custom motorcycle with chrome exhaust pipes"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
        />
        {/* Fade toward the text: upward on small screens, left on desktop */}
        <div
          className="absolute inset-x-0 -top-px bottom-0 lg:top-0 bg-[linear-gradient(to_bottom,#F4F4F4_0%,rgba(244,244,244,0)_35%)] lg:bg-[linear-gradient(to_right,#F4F4F4_0%,rgba(244,244,244,0.85)_20%,rgba(244,244,244,0.3)_50%,rgba(244,244,244,0)_70%)]"
        />
      </div>

      {/* Left content */}
      <div
        className="order-1 px-6 pt-28 pb-8 md:px-10 lg:order-none lg:pt-[120px] lg:pb-40"
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 1440,
          margin: '0 auto',
          width: '100%',
        }}
      >
        <div style={{ maxWidth: 580 }}>
          {/* Red rule */}
          <div style={{ width: 52, height: 3, backgroundColor: '#CC0000', marginBottom: 28 }} />

          <p
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.36em',
              color: '#888',
              textTransform: 'uppercase',
              marginBottom: 20,
            }}
          >
            Kansas City, Missouri — Est. 1998
          </p>

          <h1
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 'clamp(72px, 10vw, 136px)',
              fontWeight: 900,
              lineHeight: 0.88,
              letterSpacing: '-0.01em',
              color: '#111',
              textTransform: 'uppercase',
              marginBottom: 32,
            }}
          >
            HAND<br />
            <span style={{ color: '#A0A0A0' }}>BUILT</span><br />
            IRON
          </h1>

          <p
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: 17,
              lineHeight: 1.7,
              color: '#555',
              maxWidth: 400,
              marginBottom: 44,
            }}
          >
            Every First Street machine is conceived, fabricated, and finished by hand. No two are alike. No production runs. Just one rider, one vision, one bike.
          </p>

          <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
            <a
              href="#"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: '0.22em',
                color: '#fff',
                textDecoration: 'none',
                textTransform: 'uppercase',
                backgroundColor: '#CC0000',
                padding: '15px 34px',
                display: 'inline-block',
              }}
            >
              EXPLORE MODELS
            </a>
            <a
              href="#"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: '0.22em',
                color: '#111',
                textDecoration: 'none',
                textTransform: 'uppercase',
                borderBottom: '2px solid #111',
                paddingBottom: 2,
              }}
            >
              OUR STORY →
            </a>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div
        className="relative order-3 lg:absolute lg:inset-x-0 lg:bottom-0 lg:order-none"
        style={{
          backgroundColor: '#111',
          zIndex: 3,
        }}
      >
        <div
          className="grid grid-cols-2 px-6 md:grid-cols-4 md:px-10"
          style={{
            maxWidth: 1440,
            margin: '0 auto',
          }}
        >
          {[
            { value: '26+', label: 'Years in Business' },
            { value: '900+', label: 'Custom Builds Delivered' },
            { value: '42', label: 'States Represented' },
            { value: '8–16 wks', label: 'Average Build Time' },
          ].map((stat, i) => (
            <div
              key={i}
              className={`border-white/10 px-4 py-5 lg:px-8 lg:py-6 ${
                ['', 'border-l', 'border-t md:border-t-0 md:border-l', 'border-t border-l md:border-t-0'][i]
              }`}
            >
              <div
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: 36,
                  fontWeight: 900,
                  color: '#fff',
                  lineHeight: 1,
                  letterSpacing: '-0.01em',
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: 10,
                  fontWeight: 600,
                  color: '#888',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  marginTop: 6,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function RedDivider() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
      <div style={{ flex: 1, height: 1, backgroundColor: '#E8E8E8' }} />
      <div style={{ width: 48, height: 3, backgroundColor: '#CC0000' }} />
    </div>
  )
}

function Models() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null)

  return (
    <section id="models" className="px-6 py-20 md:px-10 lg:py-[120px]" style={{ backgroundColor: '#fff' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto' }}>
        {/* Header */}
        <div
          className="mb-10 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between lg:mb-14"
          style={{
            paddingBottom: 32,
            borderBottom: '1px solid #E8E8E8',
          }}
        >
          <div>
            <span
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.36em',
                color: '#CC0000',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: 12,
              }}
            >
              PRODUCTION LINEUP
            </span>
            <h2
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 'clamp(48px, 6vw, 80px)',
                fontWeight: 900,
                lineHeight: 0.92,
                letterSpacing: '-0.01em',
                color: '#111',
                textTransform: 'uppercase',
              }}
            >
              OUR MACHINES
            </h2>
          </div>
          <a
            href="#"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.2em',
              color: '#111',
              textDecoration: 'none',
              textTransform: 'uppercase',
              borderBottom: '2px solid #CC0000',
              paddingBottom: 3,
            }}
          >
            VIEW ALL MODELS →
          </a>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-[2px]">
          {BIKES.map((bike, i) => (
            <div
              key={bike.id}
              onMouseEnter={() => setActiveIdx(i)}
              onMouseLeave={() => setActiveIdx(null)}
              style={{
                border: '1px solid #EBEBEB',
                cursor: 'pointer',
                transition: 'box-shadow 0.25s ease',
                boxShadow: activeIdx === i ? '0 8px 40px rgba(0,0,0,0.09)' : 'none',
              }}
            >
              {/* Image */}
              <div
                style={{
                  height: 270,
                  backgroundColor: '#F0F0F0',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={bike.img}
                  alt={bike.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.55s ease',
                    transform: activeIdx === i ? 'scale(1.05)' : 'scale(1)',
                  }}
                />
              </div>

              {/* Body */}
              <div className="px-6 pt-7 pb-8 lg:px-[30px]">
                <div style={{ width: 28, height: 2, backgroundColor: '#CC0000', marginBottom: 14 }} />
                <h3
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: 34,
                    fontWeight: 900,
                    letterSpacing: '0.04em',
                    color: '#111',
                    textTransform: 'uppercase',
                    marginBottom: 6,
                  }}
                >
                  {bike.name}
                </h3>
                <p
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: 14,
                    color: '#777',
                    marginBottom: 24,
                  }}
                >
                  {bike.tagline}
                </p>

                {/* Specs */}
                <div style={{ borderTop: '1px solid #EBEBEB', paddingTop: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    ['ENGINE', bike.engine],
                    ['POWER', bike.power],
                    ['TORQUE', bike.torque],
                  ].map(([label, val]) => (
                    <div
                      key={label}
                      style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                    >
                      <span
                        style={{
                          fontFamily: "'Barlow', sans-serif",
                          fontSize: 10,
                          fontWeight: 700,
                          letterSpacing: '0.22em',
                          color: '#ABABAB',
                          textTransform: 'uppercase',
                        }}
                      >
                        {label}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Barlow Condensed', sans-serif",
                          fontSize: 16,
                          fontWeight: 700,
                          color: '#111',
                          letterSpacing: '0.04em',
                        }}
                      >
                        {val}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Price + CTA */}
                <div
                  style={{
                    marginTop: 24,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: 30,
                      fontWeight: 900,
                      color: '#111',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {bike.price}
                  </span>
                  <a
                    href="#"
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: '0.2em',
                      color: '#fff',
                      textDecoration: 'none',
                      textTransform: 'uppercase',
                      backgroundColor: '#111',
                      padding: '10px 18px',
                    }}
                  >
                    DETAILS →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section className="px-6 py-20 md:px-10 lg:py-[120px]" style={{ backgroundColor: '#F4F4F4' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto' }}>
        {/* Header row */}
        <div className="mb-10 grid grid-cols-1 items-end gap-6 lg:mb-14 lg:grid-cols-2 lg:gap-[60px]">
          <div>
            <span
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.36em',
                color: '#CC0000',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: 12,
              }}
            >
              RECENT COMMISSIONS
            </span>
            <h2
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 'clamp(48px, 5.5vw, 76px)',
                fontWeight: 900,
                lineHeight: 0.92,
                letterSpacing: '-0.01em',
                color: '#111',
                textTransform: 'uppercase',
              }}
            >
              BUILT<br />TO ORDER
            </h2>
          </div>
          <p
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: 16,
              lineHeight: 1.75,
              color: '#555',
            }}
          >
            Every bike that rolls off our floor is a singular object. Different frames, different engines, different paint — different soul. Below is a selection of recent builds from riders across the country.
          </p>
        </div>

        {/* Photo grid */}
        <div className="grid grid-cols-2 grid-rows-[260px_170px_170px] gap-1 md:grid-rows-[420px_260px_260px] lg:grid-cols-[2fr_1fr_1fr] lg:grid-rows-[300px_300px]">
          {/* Large photo: full width on small screens, left side spanning 2 rows on desktop */}
          <div className="col-span-2 lg:col-span-1 lg:row-span-2" style={{ backgroundColor: '#D8D8D8', overflow: 'hidden' }}>
            <img
              src="https://images.unsplash.com/photo-1758405170507-16bf7adec7b3?w=900&h=800&fit=crop&auto=format"
              alt="Two custom motorcycles outside a brick wall"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div style={{ backgroundColor: '#D0D0D0', overflow: 'hidden' }}>
            <img
              src="https://images.unsplash.com/photo-1604260324056-45f7c778754a?w=500&h=360&fit=crop&auto=format"
              alt="White and black motorcycle in garage"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div style={{ backgroundColor: '#D4D4D4', overflow: 'hidden' }}>
            <img
              src="https://images.unsplash.com/photo-1581858544302-c40e2254ff87?w=500&h=360&fit=crop&auto=format"
              alt="Black and silver cruiser motorcycle"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div style={{ backgroundColor: '#CCCCCC', overflow: 'hidden' }}>
            <img
              src="https://images.unsplash.com/photo-1771402629542-75b3e10578b2?w=500&h=360&fit=crop&auto=format"
              alt="Custom motorcycle being assembled in workshop"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          {/* CTA tile */}
          <div
            style={{
              backgroundColor: '#CC0000',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              cursor: 'pointer',
            }}
          >
            <span
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 20,
                fontWeight: 900,
                color: '#fff',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                textAlign: 'center',
                lineHeight: 1.2,
              }}
            >
              VIEW FULL<br />GALLERY
            </span>
            <div style={{ width: 32, height: 2, backgroundColor: 'rgba(255,255,255,0.6)' }} />
            <span
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 24,
                fontWeight: 900,
                color: '#fff',
              }}
            >
              →
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="px-6 py-20 md:px-10 lg:py-[120px]" style={{ backgroundColor: '#111' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto' }}>
        <div className="mb-12 lg:mb-[72px]">
          <span
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.36em',
              color: '#CC0000',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: 14,
            }}
          >
            HOW WE WORK
          </span>
          <h2
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 'clamp(48px, 6vw, 80px)',
              fontWeight: 900,
              lineHeight: 0.92,
              letterSpacing: '-0.01em',
              color: '#fff',
              textTransform: 'uppercase',
            }}
          >
            THE BUILD<br />PROCESS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {BUILD_STEPS.map((step, i) => (
            <div
              key={step.num}
              className={`border-t border-white/[0.08] pt-9 pb-10 md:pr-10 lg:pb-12 ${
                ['', 'md:border-l md:pl-10', 'lg:border-l lg:pl-10', 'md:border-l md:pl-10'][i]
              }`}
            >
              <span
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: 80,
                  fontWeight: 900,
                  color: 'rgba(255,255,255,0.05)',
                  lineHeight: 1,
                  display: 'block',
                  marginBottom: 12,
                  letterSpacing: '-0.02em',
                }}
              >
                {step.num}
              </span>
              <div style={{ width: 24, height: 2, backgroundColor: '#CC0000', marginBottom: 18 }} />
              <h3
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: 28,
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  color: '#fff',
                  textTransform: 'uppercase',
                  marginBottom: 14,
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: 14,
                  lineHeight: 1.8,
                  color: 'rgba(255,255,255,0.45)',
                }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="px-6 py-20 md:px-10 lg:py-[120px]" style={{ backgroundColor: '#fff' }}>
      <div
        className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-[100px]"
        style={{
          maxWidth: 1440,
          margin: '0 auto',
        }}
      >
        {/* Image block */}
        <div style={{ position: 'relative' }}>
          <div
            className="aspect-[4/5] md:aspect-[16/10] lg:aspect-[4/5]"
            style={{
              overflow: 'hidden',
              backgroundColor: '#E0E0E0',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&h=1100&fit=crop&auto=format"
              alt="Rider on black cruiser motorcycle on highway"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          {/* Silver accent box behind */}
          <div
            style={{
              position: 'absolute',
              bottom: -24,
              left: -24,
              width: 140,
              height: 140,
              backgroundColor: '#BFBFBF',
              zIndex: -1,
            }}
          />
          {/* Red corner accent */}
          <div
            style={{
              position: 'absolute',
              top: -24,
              right: -24,
              width: 80,
              height: 80,
              backgroundColor: '#CC0000',
              zIndex: -1,
            }}
          />
        </div>

        {/* Text */}
        <div>
          <span
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.36em',
              color: '#CC0000',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: 16,
            }}
          >
            SINCE 1998
          </span>
          <h2
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 'clamp(48px, 5vw, 72px)',
              fontWeight: 900,
              lineHeight: 0.92,
              letterSpacing: '-0.01em',
              color: '#111',
              textTransform: 'uppercase',
              marginBottom: 36,
            }}
          >
            BORN ON<br />FIRST STREET
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 48 }}>
            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 16, lineHeight: 1.8, color: '#444' }}>
              First Street Custom Cycles started with a grease-stained floor, two welders, and a single belief: that a motorcycle should be an extension of the person riding it — not a product pulled off a shelf.
            </p>
            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 16, lineHeight: 1.8, color: '#444' }}>
              We've been on First Street in Kansas City since day one. Our team of eight master fabricators and three custom paint artists have collectively built over 900 machines for riders in 42 states. We still answer the phone ourselves.
            </p>
          </div>

          <RedDivider />

          {/* Mini stats */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: 40 }}>
            {[
              { value: '8', label: 'Master Fabricators' },
              { value: '3', label: 'Custom Paint Artists' },
              { value: '900+', label: 'Builds Completed' },
              { value: '42', label: 'States Served' },
            ].map((item) => (
              <div key={item.label} style={{ borderTop: '2px solid #E8E8E8', paddingTop: 16 }}>
                <div
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: 44,
                    fontWeight: 900,
                    color: '#111',
                    lineHeight: 1,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {item.value}
                </div>
                <div
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: '0.2em',
                    color: '#A0A0A0',
                    textTransform: 'uppercase',
                    marginTop: 8,
                  }}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const [active, setActive] = useState(0)

  return (
    <section
      className="px-6 py-20 md:px-10 lg:py-[100px]"
      style={{
        backgroundColor: '#F4F4F4',
        borderTop: '1px solid #E8E8E8',
        borderBottom: '1px solid #E8E8E8',
      }}
    >
      <div style={{ maxWidth: 960, margin: '0 auto', textAlign: 'center' }}>
        <span
          style={{
            fontFamily: "'Barlow', sans-serif",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.36em',
            color: '#CC0000',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: 16,
          }}
        >
          RIDER STORIES
        </span>
        <h2
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 'clamp(36px, 4vw, 56px)',
            fontWeight: 900,
            letterSpacing: '-0.01em',
            color: '#111',
            textTransform: 'uppercase',
            marginBottom: 56,
          }}
        >
          FROM THE ROAD
        </h2>

        {/* Quote */}
        <div
          className="px-6 py-8 md:px-16 md:py-14"
          style={{
            backgroundColor: '#fff',
            borderLeft: '4px solid #CC0000',
            textAlign: 'left',
            marginBottom: 32,
            minHeight: 200,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transition: 'all 0.3s ease',
          }}
        >
          <p
            className="text-[17px] md:text-[20px]"
            style={{
              fontFamily: "'Barlow', sans-serif",
              lineHeight: 1.7,
              color: '#333',
              fontStyle: 'italic',
              marginBottom: 32,
            }}
          >
            "{TESTIMONIALS[active].quote}"
          </p>
          <div>
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: '0.1em',
                color: '#111',
                textTransform: 'uppercase',
              }}
            >
              {TESTIMONIALS[active].name}
            </div>
            <div
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: 12,
                color: '#999',
                letterSpacing: '0.1em',
                marginTop: 4,
              }}
            >
              {TESTIMONIALS[active].city}
            </div>
          </div>
        </div>

        {/* Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                width: i === active ? 28 : 8,
                height: 8,
                borderRadius: 0,
                border: 'none',
                backgroundColor: i === active ? '#CC0000' : '#D0D0D0',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                padding: 0,
              }}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function RideBanner() {
  return (
    <section style={{ position: 'relative', overflow: 'hidden', height: 480, backgroundColor: '#111' }}>
      <img
        src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1600&h=600&fit=crop&auto=format&q=85"
        alt="Rider on motorcycle on open highway"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 40%',
          opacity: 0.35,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, rgba(17,17,17,0.95) 0%, rgba(17,17,17,0.5) 50%, rgba(17,17,17,0.3) 100%)',
        }}
      />
      <div
        className="px-6 md:px-10"
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 1440,
          margin: '0 auto',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div>
          <h2
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 'clamp(min(52px, 13vw), 7vw, 100px)',
              fontWeight: 900,
              lineHeight: 0.9,
              letterSpacing: '-0.01em',
              color: '#fff',
              textTransform: 'uppercase',
              marginBottom: 36,
            }}
          >
            READY TO BUILD<br />YOUR MACHINE?
          </h2>
          <a
            href="#"
            className="mb-5 sm:mb-0"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.22em',
              color: '#111',
              textDecoration: 'none',
              textTransform: 'uppercase',
              backgroundColor: '#fff',
              padding: '16px 36px',
              display: 'inline-block',
              marginRight: 16,
            }}
          >
            START THE CONVERSATION
          </a>
          <a
            href="#"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: '0.22em',
              color: '#fff',
              textDecoration: 'none',
              textTransform: 'uppercase',
              borderBottom: '2px solid rgba(255,255,255,0.5)',
              paddingBottom: 2,
            }}
          >
            CALL (816) 555-0198 →
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="px-6 pt-16 pb-10 md:px-10 lg:pt-[88px]" style={{ backgroundColor: '#0A0A0A' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto' }}>
        <div
          className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-16"
          style={{
            paddingBottom: 64,
            borderBottom: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          {/* Brand column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 30,
                fontWeight: 900,
                letterSpacing: '0.14em',
                color: '#fff',
                textTransform: 'uppercase',
                lineHeight: 1,
              }}
            >
              FIRST STREET
            </div>
            <div
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: 9,
                letterSpacing: '0.36em',
                color: '#CC0000',
                textTransform: 'uppercase',
                fontWeight: 700,
                marginBottom: 28,
                marginTop: 3,
              }}
            >
              CUSTOM CYCLES
            </div>
            <p
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: 14,
                lineHeight: 1.75,
                color: 'rgba(255,255,255,0.35)',
                maxWidth: 280,
                marginBottom: 28,
              }}
            >
              Hand-built custom motorcycles. First Street, Kansas City, Missouri. Est. 1998.
            </p>
            <p
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 15,
                fontWeight: 600,
                letterSpacing: '0.08em',
                color: 'rgba(255,255,255,0.5)',
              }}
            >
              (816) 555-0198
            </p>
            <p
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: 13,
                color: 'rgba(255,255,255,0.35)',
                marginTop: 4,
              }}
            >
              info@firststreetcycles.com
            </p>
          </div>

          {[
            {
              title: 'BIKES',
              links: ['Models', 'Custom Builds', 'Specifications', 'Pricing'],
            },
            {
              title: 'COMPANY',
              links: ['Our Story', 'The Shop', 'Press', 'Careers'],
            },
            {
              title: 'CONNECT',
              links: ['Start a Build', 'Service & Parts', 'Events', 'Dealer Inquiries'],
            },
          ].map((col) => (
            <div key={col.title}>
              <div
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.26em',
                  color: 'rgba(255,255,255,0.25)',
                  textTransform: 'uppercase',
                  marginBottom: 22,
                }}
              >
                {col.title}
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      style={{
                        fontFamily: "'Barlow', sans-serif",
                        fontSize: 15,
                        color: 'rgba(255,255,255,0.55)',
                        textDecoration: 'none',
                      }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          style={{
            paddingTop: 32,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <span
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: 12,
              color: 'rgba(255,255,255,0.2)',
              letterSpacing: '0.06em',
            }}
          >
            © 2024 First Street Custom Cycles, Kansas City MO. All rights reserved.
          </span>
          <div style={{ display: 'flex', gap: 28 }}>
            {['Privacy Policy', 'Terms of Use', 'Sitemap'].map((l) => (
              <a
                key={l}
                href="#"
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: 12,
                  color: 'rgba(255,255,255,0.2)',
                  textDecoration: 'none',
                  letterSpacing: '0.06em',
                }}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div style={{ backgroundColor: '#fff' }}>
      <Nav />
      <Hero />
      <Models />
      <Gallery />
      <Process />
      <About />
      <Testimonials />
      <RideBanner />
      <Footer />
    </div>
  )
}
