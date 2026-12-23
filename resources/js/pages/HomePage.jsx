import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowDownToLine, Check, ChevronLeft, ChevronRight, Clock, Globe, Layers, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/asset';
import { HOME_DEFAULTS } from '../data/homeDefaults';

const benchmarkIcons = [
  <Layers key="layers" size={20} />,
  <Clock key="clock" size={20} />,
  <ShieldCheck key="shield" size={20} />,
  <Globe key="globe" size={20} />,
];

function ServiceIcon({ type }) {
  const paths = {
    development: <><path d="M4 20l1-5L16 4l4 4L9 19z" /><path d="m14 6 4 4" /></>,
    sourcing: <><circle cx="12" cy="6" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="19" cy="18" r="2" /><path d="M12 8v4M12 12l-6 4M12 12l6 4" /></>,
    quality: <><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z" /><path d="m9 12 2 2 4-4" /></>,
    production: <><path d="M3 20V10l6 3v-3l6 3V6h3v14z" /><path d="M17 6V3h3v3" /></>,
    export: <><path d="M3 15l2 5h14l2-5zM6 15V9h9v6M10 9V5h3" /><path d="M16 5h5m-2-2 2 2-2 2" /></>,
  };

  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[type]}</svg>;
}

export default function HomePage() {
  const [pageData, setPageData] = useState(null);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [heroSlideDirection, setHeroSlideDirection] = useState('next');
  const [isHeroControlsHovered, setIsHeroControlsHovered] = useState(false);
  const [showCmtFlyer, setShowCmtFlyer] = useState(false);
  const heroGridRef = useRef(null);
  const previousHeroSlide = useRef(activeHeroSlide);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const sections = pageData?.sections_data || {};

  const startupPill = {
    ...HOME_DEFAULTS.startup_pill,
    ...(sections.startup_pill || {}),
  };

  const heroSlides = Array.isArray(sections.editorial_hero_slides) && sections.editorial_hero_slides.length > 0
    ? sections.editorial_hero_slides
    : HOME_DEFAULTS.editorial_hero_slides;

  const solutionsSec = {
    ...HOME_DEFAULTS.editorial_solutions,
    ...(sections.editorial_solutions || {}),
    cards: Array.isArray(sections.editorial_solutions?.cards) && sections.editorial_solutions.cards.length > 0
      ? sections.editorial_solutions.cards
      : HOME_DEFAULTS.editorial_solutions.cards,
    startup_banner: {
      ...HOME_DEFAULTS.editorial_solutions.startup_banner,
      ...(sections.editorial_solutions?.startup_banner || {}),
    },
  };

  const collectionsSec = {
    ...HOME_DEFAULTS.editorial_collections,
    ...(sections.editorial_collections || {}),
    items: Array.isArray(sections.editorial_collections?.items) && sections.editorial_collections.items.length > 0
      ? sections.editorial_collections.items
      : HOME_DEFAULTS.editorial_collections.items,
  };

  const processSec = {
    ...HOME_DEFAULTS.editorial_process,
    ...(sections.editorial_process || {}),
    steps: Array.isArray(sections.editorial_process?.steps) && sections.editorial_process.steps.length > 0
      ? sections.editorial_process.steps
      : HOME_DEFAULTS.editorial_process.steps,
  };

  const qualitySec = {
    ...HOME_DEFAULTS.editorial_quality,
    ...(sections.editorial_quality || {}),
    badges: Array.isArray(sections.editorial_quality?.badges) && sections.editorial_quality.badges.length > 0
      ? sections.editorial_quality.badges
      : HOME_DEFAULTS.editorial_quality.badges,
    images: Array.isArray(sections.editorial_quality?.images) && sections.editorial_quality.images.length > 0
      ? sections.editorial_quality.images
      : HOME_DEFAULTS.editorial_quality.images,
  };

  const capabilitiesSec = {
    ...HOME_DEFAULTS.editorial_capabilities,
    ...(sections.editorial_capabilities || {}),
    items: Array.isArray(sections.editorial_capabilities?.items) && sections.editorial_capabilities.items.length > 0
      ? sections.editorial_capabilities.items
      : HOME_DEFAULTS.editorial_capabilities.items,
  };

  const gf = sections.global_footprint || {};
  const gfDefaults = HOME_DEFAULTS.global_footprint;
  const footprintSec = {
    ...gfDefaults,
    ...gf,
    uk_card: {
      ...gfDefaults.uk_card,
      ...(gf.uk_card || {}),
      bullets: Array.isArray(gf.uk_card?.bullets) && gf.uk_card.bullets.length > 0
        ? gf.uk_card.bullets
        : gfDefaults.uk_card.bullets,
    },
    morocco_card: {
      ...gfDefaults.morocco_card,
      ...(gf.morocco_card || {}),
      bullets: Array.isArray(gf.morocco_card?.bullets) && gf.morocco_card.bullets.length > 0
        ? gf.morocco_card.bullets
        : gfDefaults.morocco_card.bullets,
    },
    china_card: {
      ...gfDefaults.china_card,
      ...(gf.china_card || {}),
      bullets: Array.isArray(gf.china_card?.bullets) && gf.china_card.bullets.length > 0
        ? gf.china_card.bullets
        : gfDefaults.china_card.bullets,
    },
    pillars: Array.isArray(gf.pillars) && gf.pillars.length > 0 ? gf.pillars : gfDefaults.pillars,
    photos: Array.isArray(gf.photos) && gf.photos.length > 0 ? gf.photos : gfDefaults.photos,
    flyer: { ...gfDefaults.flyer, ...(gf.flyer || {}) },
    partnership_banner: { ...gfDefaults.partnership_banner, ...(gf.partnership_banner || {}) },
  };

  const trustSec = {
    ...HOME_DEFAULTS.editorial_trust,
    ...(sections.editorial_trust || {}),
  };

  const ctaSec = {
    ...HOME_DEFAULTS.editorial_cta,
    ...(sections.editorial_cta || {}),
  };

  const cmsCounters = Array.isArray(sections.counter_section?.counters)
    ? sections.counter_section.counters
    : [];
  const counters = [
    { value: cmsCounters[0]?.value || '100+', label: (cmsCounters[0]?.title && cmsCounters[0].title !== 'Catagories') ? cmsCounters[0].title : 'Garment categories' },
    { value: cmsCounters[1]?.value || '5+', label: (cmsCounters[1]?.title && cmsCounters[1].title !== 'Years') ? cmsCounters[1].title : 'Years of experience' },
    { value: cmsCounters[2]?.value || '230+', label: (cmsCounters[2]?.title && cmsCounters[2].title !== 'Assigned') ? cmsCounters[2].title : 'Manufacturing units' },
    { value: cmsCounters[3]?.value || '17+', label: (cmsCounters[3]?.title && cmsCounters[3].title !== 'Associated') ? cmsCounters[3].title : 'Associated countries' },
  ];

  const certificationBadges = Array.isArray(sections.cert_logos) && sections.cert_logos.length > 0
    ? sections.cert_logos.map((c) => ({
        name: c.name,
        logo: c.img || c.logo,
        desc: c.desc || 'Certified Standard',
      }))
    : HOME_DEFAULTS.cert_logos.map((c) => ({
        name: c.name,
        logo: c.img,
        desc: c.desc,
      }));

  const handleImageRetry = (event) => {
    const img = event.currentTarget;
    if (img.dataset.retried) return;
    img.dataset.retried = '1';
    const src = img.getAttribute('src');
    if (!src) return;
    window.setTimeout(() => {
      img.src = src + (src.includes('?') ? '&' : '?') + 'retry=1';
    }, 350);
  };

  const safeSlideIndex = activeHeroSlide < heroSlides.length ? activeHeroSlide : 0;
  const currentSlide = heroSlides[safeSlideIndex] || heroSlides[0];

  const changeHeroSlide = (direction) => {
    setHeroSlideDirection(direction);
    setActiveHeroSlide((current) => (
      direction === 'next'
        ? (current + 1) % heroSlides.length
        : (current - 1 + heroSlides.length) % heroSlides.length
    ));
  };

  const handleTouchStart = (e) => {
    if (e.touches && e.touches[0]) {
      touchStartX.current = e.touches[0].clientX;
      setIsHeroControlsHovered(true);
    }
  };

  const handleTouchEnd = (e) => {
    if (e.changedTouches && e.changedTouches[0]) {
      touchEndX.current = e.changedTouches[0].clientX;
      setIsHeroControlsHovered(false);
      const diff = touchStartX.current - touchEndX.current;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          changeHeroSlide('next');
        } else {
          changeHeroSlide('prev');
        }
      }
    }
  };

  useEffect(() => {
    if (isHeroControlsHovered || heroSlides.length <= 1) return undefined;

    const timer = window.setInterval(() => {
      setHeroSlideDirection('next');
      setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isHeroControlsHovered, activeHeroSlide, heroSlides.length]);

  useEffect(() => {
    if (previousHeroSlide.current === activeHeroSlide) return;
    previousHeroSlide.current = activeHeroSlide;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const offset = heroSlideDirection === 'next' ? 36 : -36;
    heroGridRef.current?.animate(
      [
        { opacity: 0, transform: `translateX(${offset}px) scale(0.98)`, filter: 'blur(4px)' },
        { opacity: 1, transform: 'translateX(0) scale(1)', filter: 'blur(0)' },
      ],
      { duration: 700, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
  }, [activeHeroSlide, heroSlideDirection]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.softtex-reveal, .softtex-reveal-scale, .softtex-reveal-left, .softtex-reveal-right')
        .forEach((el) => el.classList.add('is-revealed'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.1,
    });

    document.querySelectorAll('.softtex-reveal, .softtex-reveal-scale, .softtex-reveal-left, .softtex-reveal-right')
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const base = (window.__SOFTTEX_BASE_URL__ || '').replace(/\/$/, '');
    let active = true;

    fetch(`${base}/api/cms/pages/home`)
      .then((response) => (response.ok ? response.json() : null))
      .then((result) => {
        if (active && result?.page) setPageData(result.page);
      })
      .catch(() => {
        // Curated defaults remain available when offline or unseeded.
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="softtex-home-page softtex-editorial-home">
      <section
        className={`softtex-editorial-hero softtex-editorial-hero-fullscreen ${!currentSlide?.hasOverlayText ? 'is-pure-banner' : ''}`}
        aria-labelledby="home-heading"
        aria-roledescription="carousel"
        aria-label="Softtex fashion highlights"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Full-bleed background slider layer */}
        <div className="softtex-editorial-hero-bg-layer" aria-hidden="true">
          {heroSlides.map((slide, index) => (
            <div
              key={`${slide.path}-${index}`}
              className={`softtex-editorial-hero-bg-slide ${index === safeSlideIndex ? 'active' : ''}`}
              style={{ backgroundImage: `url(${assetUrl(slide.path)})` }}
            />
          ))}
          {currentSlide?.hasOverlayText && (
            <div className="softtex-editorial-hero-overlay" />
          )}
        </div>

        {/* Floating Start-Up Quick Link Pill */}
        <Link
          to={startupPill.link || '/startup-services'}
          className="softtex-hero-startup-pill"
          aria-label="Start-Up & Emerging Brands Support - Learn More"
        >
          <span className="softtex-startup-dot" />
          <span className="softtex-startup-text">{startupPill.text}</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>

        {/* Foreground Content */}
        <div className="softtex-editorial-wrap softtex-editorial-hero-inner">
          {currentSlide?.hasOverlayText ? (
            <div
              ref={heroGridRef}
              className="softtex-editorial-hero-copy"
              aria-live="polite"
            >
              <p className="softtex-editorial-eyebrow softtex-editorial-eyebrow-left">
                {currentSlide.eyebrow || 'SOFTTEX FASHIONS WEAR LIMITED'}
              </p>
              <h1 id="home-heading">
                {currentSlide.headlineLead || 'Quality in Every Detail.'}
                {currentSlide.headlineAccent ? <em>{currentSlide.headlineAccent}</em> : null}
              </h1>
              <p className="softtex-editorial-lead">{currentSlide.description}</p>
              <div className="softtex-editorial-actions">
                <Link
                  className="softtex-editorial-button"
                  to={currentSlide.primaryBtnLink || '/services'}
                >
                  {currentSlide.primaryBtnText || 'Explore our capabilities'} <ArrowRight size={16} />
                </Link>
                <Link
                  className="softtex-editorial-button softtex-editorial-button-outline"
                  to={currentSlide.secondaryBtnLink || '/contact'}
                >
                  {currentSlide.secondaryBtnText || 'Start a conversation'}
                </Link>
              </div>
              <div className="softtex-editorial-values" aria-label="Our commitments">
                {(Array.isArray(currentSlide.values) && currentSlide.values.length > 0
                  ? currentSlide.values
                  : ['Reliable sourcing', 'Quality focused', 'Start-up friendly']
                ).map((val) => (
                  <span key={val}>{val}</span>
                ))}
              </div>
            </div>
          ) : (
            <h1 id="home-heading" className="sr-only">SOFTTEX FASHIONS WEAR LIMITED - 100% Export-Oriented Garments Manufacturer &amp; Buying House</h1>
          )}

          {/* Floating Hero Carousel Controls */}
          <div
            className="softtex-editorial-hero-controls-wrap"
            onMouseEnter={() => setIsHeroControlsHovered(true)}
            onMouseLeave={() => setIsHeroControlsHovered(false)}
          >
            <div className="softtex-editorial-photo-controls" aria-label="Choose hero slide">
              <button
                type="button"
                aria-label="Previous hero slide"
                onClick={() => changeHeroSlide('prev')}
              >
                <ChevronLeft size={17} aria-hidden="true" />
              </button>
              <div className="softtex-editorial-photo-indicators" aria-label="Choose hero slide">
                {heroSlides.map((slide, index) => (
                  <button
                    type="button"
                    key={`${slide.path}-${index}`}
                    className={index === safeSlideIndex ? 'active' : ''}
                    aria-label={`Show hero slide ${index + 1}`}
                    aria-current={index === safeSlideIndex ? 'true' : undefined}
                    onClick={() => {
                      setHeroSlideDirection(index > safeSlideIndex ? 'next' : 'prev');
                      setActiveHeroSlide(index);
                    }}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next hero slide"
                onClick={() => changeHeroSlide('next')}
              >
                <ChevronRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Capability Strip */}
      <section className="softtex-editorial-service-strip softtex-reveal" aria-label="Our capabilities">
        <div className="softtex-editorial-wrap softtex-editorial-service-grid">
          <div className="softtex-reveal delay-1"><ServiceIcon type="development" /><span>Product<br />development</span></div>
          <div className="softtex-reveal delay-2"><ServiceIcon type="sourcing" /><span>Sourcing &amp;<br />merchandising</span></div>
          <div className="softtex-reveal delay-3"><ServiceIcon type="quality" /><span>Quality<br />assurance</span></div>
          <div className="softtex-reveal delay-4"><ServiceIcon type="production" /><span>Production<br />follow-up</span></div>
          <div className="softtex-reveal delay-5"><ServiceIcon type="export" /><span>Export<br />coordination</span></div>
        </div>
      </section>

      {/* Comprehensive Apparel Solutions */}
      <section className="softtex-editorial-section" id="solutions">
        <div className="softtex-editorial-wrap">
          <div className="softtex-editorial-heading softtex-reveal">
            <p className="softtex-editorial-eyebrow">{solutionsSec.eyebrow}</p>
            <h2>{solutionsSec.title}</h2>
            <p>{solutionsSec.subtitle}</p>
          </div>
          <div className="softtex-editorial-solutions-grid">
            {solutionsSec.cards.map((card, idx) => (
              <article className={`softtex-editorial-solution-card softtex-reveal delay-${(idx % 4) + 1}`} key={`${card.title}-${idx}`}>
                <div className="softtex-editorial-solution-img-wrap">
                  <img src={assetUrl(card.image)} alt={card.title} decoding="async" onError={handleImageRetry} />
                  <span className="softtex-editorial-solution-tag">{card.tag}</span>
                </div>
                <div className="softtex-editorial-solution-body">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <Link className="softtex-editorial-solution-link" to={card.link || '/startup-services'}>
                    Learn more <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Start-Up Accelerator Callout Banner */}
          <div className="softtex-startup-banner softtex-reveal">
            <div className="softtex-startup-banner-content">
              <span className="softtex-startup-banner-badge">
                <Zap size={13} />
                <span>{solutionsSec.startup_banner.badge}</span>
              </span>
              <h3 className="softtex-startup-banner-title">{solutionsSec.startup_banner.title}</h3>
              <p className="softtex-startup-banner-text">{solutionsSec.startup_banner.text}</p>
            </div>
            <Link className="softtex-startup-banner-cta" to={solutionsSec.startup_banner.cta_link || '/startup-services'}>
              {solutionsSec.startup_banner.cta_text} <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Versatile Collections for Global Markets */}
      <section className="softtex-editorial-section softtex-editorial-alt" id="products">
        <div className="softtex-editorial-wrap">
          <div className="softtex-editorial-heading softtex-reveal">
            <p className="softtex-editorial-eyebrow">{collectionsSec.eyebrow}</p>
            <h2>{collectionsSec.title}</h2>
            <p>{collectionsSec.subtitle}</p>
          </div>
          <div className="softtex-editorial-photo-collections-grid">
            {collectionsSec.items.map((col, idx) => (
              <Link className={`softtex-editorial-photo-collection-card softtex-reveal delay-${(idx % 4) + 1}`} key={`${col.title}-${idx}`} to={col.path || '/catalogue/womens'}>
                <div className="softtex-editorial-photo-collection-thumb">
                  <img src={assetUrl(col.image)} alt={col.title} decoding="async" onError={handleImageRetry} />
                  <span className="softtex-editorial-photo-collection-count">{col.count}</span>
                </div>
                <div className="softtex-editorial-photo-collection-body">
                  <span className="softtex-editorial-photo-collection-category">{col.category}</span>
                  <h3 className="softtex-editorial-photo-collection-title">
                    {col.title} <ArrowRight size={15} />
                  </h3>
                  <p className="softtex-editorial-photo-collection-desc">{col.description}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Quick PDF Catalogue Download Bar for Buyers */}
          <div
            className="softtex-reveal"
            style={{
              marginTop: '36px',
              padding: '24px 28px',
              background: '#ffffff',
              border: '1px solid var(--editorial-line)',
              borderRadius: '8px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '18px',
              boxShadow: '0 4px 16px rgba(11,26,43,0.04)',
            }}
          >
            <div>
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--editorial-bronze)', display: 'block', marginBottom: '2px' }}>
                Buyer Resources
              </span>
              <h3 style={{ margin: 0, fontSize: '18px', fontFamily: 'Newsreader, Georgia, serif', color: 'var(--editorial-ink)' }}>
                Download Complete PDF Catalogues
              </h3>
              <p style={{ margin: 0, fontSize: '13px', color: 'var(--editorial-muted)' }}>
                Full technical specifications, fabric compositions, and style portfolios ready for offline review.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <a
                href={assetUrl('pdf/Softtex_Fashions_Wear_Limited_Womens.pdf')}
                download="Softtex_Fashions_Wear_Limited_Womens.pdf"
                className="softtex-editorial-button"
                style={{ fontSize: '12px', padding: '10px 16px', textDecoration: 'none' }}
              >
                <ArrowDownToLine size={15} /> Women&apos;s PDF (1.75 MB)
              </a>
              <a
                href={assetUrl('pdf/Softtex_Fashions_Wear_Limited_Mens.pdf')}
                download="Softtex_Fashions_Wear_Limited_Mens.pdf"
                className="softtex-editorial-button"
                style={{ fontSize: '12px', padding: '10px 16px', textDecoration: 'none' }}
              >
                <ArrowDownToLine size={15} /> Men&apos;s PDF (1.48 MB)
              </a>
              <a
                href={assetUrl('pdf/Softtex_Fashions_Wear_Limited_Kids.pdf')}
                download="Softtex_Fashions_Wear_Limited_Kids.pdf"
                className="softtex-editorial-button"
                style={{ fontSize: '12px', padding: '10px 16px', textDecoration: 'none' }}
              >
                <ArrowDownToLine size={15} /> Children&apos;s PDF (902 KB)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="softtex-editorial-section softtex-editorial-process-section" id="process">
        <div className="softtex-editorial-wrap">
          <div className="softtex-editorial-heading softtex-reveal">
            <p className="softtex-editorial-eyebrow">{processSec.eyebrow}</p>
            <h2>{processSec.title}</h2>
            <p>{processSec.subtitle}</p>
          </div>
          <div className="softtex-editorial-process-grid">
            {processSec.steps.map((step, idx) => (
              <article key={`${step.number}-${idx}`} className={`softtex-reveal delay-${(idx % 4) + 1}`}>
                <span className="softtex-editorial-step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance Section with 3-Image Collage */}
      <section className="softtex-editorial-section softtex-editorial-alt" id="quality">
        <div className="softtex-editorial-wrap softtex-editorial-quality-grid">
          <div className="softtex-reveal-left">
            <p className="softtex-editorial-eyebrow softtex-editorial-eyebrow-left">{qualitySec.eyebrow}</p>
            <h2>{qualitySec.title}</h2>
            <p>{qualitySec.description}</p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '16px', marginBottom: '24px' }}>
              {qualitySec.badges.map((badge) => (
                <span key={badge} style={{ fontSize: '11px', fontWeight: 650, color: 'var(--editorial-bronze)', border: '1px solid var(--editorial-line)', padding: '5px 10px', background: '#fff' }}>
                  • {badge}
                </span>
              ))}
            </div>
            <Link className="softtex-editorial-button" to={qualitySec.cta_link || '/quality'}>
              {qualitySec.cta_text} <ArrowRight size={16} />
            </Link>
          </div>
          <div className="softtex-editorial-quality-collage softtex-reveal-right">
            {qualitySec.images.slice(0, 3).map((img, idx) => (
              <img key={`${img.src}-${idx}`} src={assetUrl(img.src)} alt={img.alt || 'Softtex quality assurance'} decoding="async" onError={handleImageRetry} />
            ))}
          </div>
        </div>
      </section>

      {/* Operational Intelligence & Sourcing Benchmarks Dossier */}
      <section className="softtex-editorial-dossier-section" id="capabilities">
        <div className="softtex-editorial-wrap">
          <div className="softtex-editorial-heading softtex-reveal">
            <p className="softtex-editorial-eyebrow">{capabilitiesSec.eyebrow}</p>
            <h2>{capabilitiesSec.title}</h2>
            <p>{capabilitiesSec.subtitle}</p>
          </div>
          <div className="softtex-editorial-dossier-grid">
            {capabilitiesSec.items.map((bench, idx) => (
              <div key={`${bench.title}-${idx}`} className={`softtex-editorial-dossier-card softtex-reveal delay-${(idx % 4) + 1}`}>
                <div className="softtex-editorial-dossier-icon-wrap">{benchmarkIcons[idx % benchmarkIcons.length]}</div>
                <span className="dossier-subtitle">{bench.subtitle}</span>
                <strong>{bench.title}</strong>
                <p>{bench.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Manufacturing & Sourcing Footprint (UK & Morocco C.M.T. Partnership + China Sourcing Office) */}
      <section className="softtex-editorial-section softtex-global-footprint" id="global-footprint">
        <div className="softtex-editorial-wrap">
          <div className="softtex-editorial-heading softtex-reveal">
            <p className="softtex-editorial-eyebrow">{footprintSec.eyebrow}</p>
            <h2>{footprintSec.title}</h2>
            <p>{footprintSec.subtitle}</p>
          </div>

          <div className="softtex-footprint-grid softtex-footprint-grid-3">
            {/* UK C.M.T. Factory Card */}
            <article className="softtex-footprint-card softtex-reveal delay-1">
              <div className="softtex-footprint-card-header">
                <span className="softtex-footprint-badge">{footprintSec.uk_card.badge}</span>
                <h3>{footprintSec.uk_card.title}</h3>
                <p>{footprintSec.uk_card.description}</p>
              </div>
              <div className="softtex-footprint-moq-grid">
                <div className="softtex-footprint-moq-item">
                  <span>{footprintSec.uk_card.catalogue_moq_label}</span>
                  <strong>{footprintSec.uk_card.catalogue_moq_value}</strong>
                  <small>{footprintSec.uk_card.catalogue_moq_note}</small>
                </div>
                <div className="softtex-footprint-moq-item">
                  <span>{footprintSec.uk_card.oem_moq_label}</span>
                  <strong>{footprintSec.uk_card.oem_moq_value}</strong>
                  <small>{footprintSec.uk_card.oem_moq_note}</small>
                </div>
              </div>
              <ul className="softtex-footprint-list">
                {footprintSec.uk_card.bullets.map((bullet, idx) => (
                  <li key={idx}><Check size={15} aria-hidden="true" /><span>{bullet}</span></li>
                ))}
              </ul>
              <Link className="softtex-editorial-solution-link softtex-footprint-card-cta" to="/contact">
                Enquire UK C.M.T. production <ArrowRight size={14} />
              </Link>
            </article>

            {/* Morocco C.M.T. Card */}
            <article className="softtex-footprint-card softtex-reveal delay-2">
              <div className="softtex-footprint-card-header">
                <span className="softtex-footprint-badge">{footprintSec.morocco_card.badge}</span>
                <h3>{footprintSec.morocco_card.title}</h3>
                <p>{footprintSec.morocco_card.description}</p>
              </div>
              <div className="softtex-footprint-moq-single">
                <div className="softtex-footprint-moq-item">
                  <span>{footprintSec.morocco_card.moq_label}</span>
                  <strong>{footprintSec.morocco_card.moq_value}</strong>
                  <small>{footprintSec.morocco_card.moq_note}</small>
                </div>
              </div>
              <ul className="softtex-footprint-list">
                {footprintSec.morocco_card.bullets.map((bullet, idx) => (
                  <li key={idx}><Check size={15} aria-hidden="true" /><span>{bullet}</span></li>
                ))}
              </ul>
              <Link className="softtex-editorial-solution-link softtex-footprint-card-cta" to="/contact">
                Enquire Morocco C.M.T. programme <ArrowRight size={14} />
              </Link>
            </article>

            {/* China Sourcing Office Card */}
            <article className="softtex-footprint-card softtex-footprint-card-navy softtex-reveal delay-3">
              <div className="softtex-footprint-card-header">
                <span className="softtex-footprint-badge softtex-footprint-badge-navy">{footprintSec.china_card.badge}</span>
                <h3>{footprintSec.china_card.title}</h3>
                <p>{footprintSec.china_card.description}</p>
              </div>
              <ul className="softtex-footprint-list softtex-footprint-list-spaced">
                {footprintSec.china_card.bullets.map((bullet, idx) => (
                  <li key={idx}>
                    <Check size={15} aria-hidden="true" />
                    <span>
                      {bullet.label ? <strong>{bullet.label}: </strong> : null}
                      {bullet.text || bullet}
                    </span>
                  </li>
                ))}
              </ul>
              <Link className="softtex-editorial-solution-link softtex-footprint-card-cta" to={footprintSec.china_card.cta_link || '/contact'}>
                {footprintSec.china_card.cta_text} <ArrowRight size={14} />
              </Link>
            </article>
          </div>

          {/* Full-Width Capability & Quality Pillars Strip */}
          <div className="softtex-footprint-pillars-bar softtex-reveal">
            <div className="softtex-footprint-pillars">
              {footprintSec.pillars.map((pillar) => (
                <span key={pillar}>
                  <Check size={13} aria-hidden="true" />
                  {pillar}
                </span>
              ))}
            </div>
          </div>

          {/* Balanced Atelier Gallery + Uncropped Partner Fact Sheet Showcase */}
          <div className="softtex-footprint-showcase softtex-reveal">
            <div className="softtex-footprint-atelier-panel">
              <div className="softtex-footprint-atelier-head">
                <div>
                  <span className="softtex-footprint-atelier-kicker">Production &amp; Sampling Floor</span>
                  <h3>Modern C.M.T. Atelier &amp; Quality Finishing</h3>
                </div>
                <span className="softtex-footprint-atelier-tag">Leicester, UK · Morocco · Bangladesh</span>
              </div>

              <div className="softtex-footprint-gallery softtex-footprint-gallery-compact">
                {footprintSec.photos.map((photo, idx) => (
                  <figure className="softtex-footprint-photo" key={`${photo.image}-${idx}`}>
                    <img
                      src={assetUrl(photo.image)}
                      alt={photo.alt || photo.caption || 'Apparel production workshop'}
                      decoding="async"
                      onError={handleImageRetry}
                    />
                    <figcaption>{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <div className="softtex-partner-flyer-card">
              <div className="softtex-partner-flyer-meta">
                <span>{footprintSec.flyer.kicker}</span>
                <strong>{footprintSec.flyer.title}</strong>
              </div>
              <button
                type="button"
                className="softtex-partner-flyer-thumb"
                onClick={() => setShowCmtFlyer(true)}
                aria-label="Enlarge CMT Partner Fact Sheet"
              >
                <div className="softtex-partner-flyer-frame">
                  <img
                    src={assetUrl(footprintSec.flyer.image)}
                    alt={footprintSec.flyer.title}
                    decoding="async"
                    onError={handleImageRetry}
                  />
                </div>
                <span className="softtex-partner-flyer-zoom">{footprintSec.flyer.button_label}</span>
              </button>
            </div>
          </div>

          {/* Partnership Callout Strip */}
          <div className="softtex-partnership-banner softtex-reveal">
            <div>
              <span className="softtex-partnership-eyebrow">{footprintSec.partnership_banner.eyebrow}</span>
              <h3>{footprintSec.partnership_banner.title}</h3>
              <p>{footprintSec.partnership_banner.description}</p>
            </div>
            <Link className="softtex-editorial-button" to={footprintSec.partnership_banner.cta_link || '/contact'}>
              {footprintSec.partnership_banner.cta_text} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {showCmtFlyer && (
        <div
          className="softtex-flyer-modal"
          role="dialog"
          aria-modal="true"
          aria-label={footprintSec.flyer.title}
          onClick={() => setShowCmtFlyer(false)}
        >
          <div className="softtex-flyer-modal-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="softtex-flyer-modal-close"
              onClick={() => setShowCmtFlyer(false)}
              aria-label="Close fact sheet preview"
            >
              ×
            </button>
            <img
              src={assetUrl(footprintSec.flyer.image)}
              alt={footprintSec.flyer.title}
            />
          </div>
        </div>
      )}

      {/* Trusted Worldwide Section */}
      <section className="softtex-editorial-section softtex-editorial-alt" id="trust">
        <div className="softtex-editorial-wrap">
          <div className="softtex-editorial-heading softtex-reveal">
            <p className="softtex-editorial-eyebrow">{trustSec.eyebrow}</p>
            <h2>{trustSec.title}</h2>
            <p>{trustSec.subtitle}</p>
          </div>

          <div className="softtex-editorial-metrics softtex-reveal-scale">
            {counters.map((counter, idx) => (
              <div key={`${counter.label}-${idx}`} className={`delay-${idx + 1}`}>
                <strong>{counter.value}</strong>
                <span>{counter.label}</span>
              </div>
            ))}
          </div>

          {/* Certification Emblems Marquee */}
          <div className="softtex-editorial-certs-block softtex-reveal" style={{ marginTop: '48px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
              <div>
                <h3 style={{ marginBottom: '4px' }}>International Compliance &amp; Certifications</h3>
                <p style={{ margin: 0, fontSize: '13px', color: 'var(--editorial-muted)' }}>
                  Assigned facilities meet stringent social, chemical, structural and environmental safety standards.
                </p>
              </div>
              <span style={{ fontSize: '11.5px', color: 'var(--editorial-muted)', letterSpacing: '0.04em' }}>
                Audited &amp; Accredited Partner Facilities
              </span>
            </div>
            <div className="softtex-editorial-cert-marquee-wrap" aria-label="International compliance and certification partners marquee">
              <div className="softtex-editorial-cert-marquee-track">
                {[...certificationBadges, ...certificationBadges].map((cert, index) => (
                  <div className="softtex-editorial-cert-big-card" key={`${cert.name}-${index}`}>
                    <div className="softtex-editorial-cert-big-card-logo">
                      <img src={assetUrl(cert.logo)} alt={cert.name} decoding="async" onError={handleImageRetry} />
                    </div>
                    <div className="softtex-editorial-cert-big-card-text">
                      <strong>{cert.name}</strong>
                      <span>{cert.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sourcing Inquiry CTA */}
      <section className="softtex-editorial-cta softtex-reveal">
        <div className="softtex-editorial-wrap">
          <div>
            <p className="softtex-editorial-eyebrow softtex-editorial-eyebrow-left">{ctaSec.eyebrow}</p>
            <h2>{ctaSec.title}</h2>
            <p>{ctaSec.description}</p>
          </div>
          <Link className="softtex-editorial-button" to={ctaSec.cta_link || '/contact'}>
            {ctaSec.cta_text} <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
