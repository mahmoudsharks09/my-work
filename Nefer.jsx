import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Reveal } from './components/Reveal';
import { NeferMark } from './components/NeferMark';
import { PieceArt } from './components/PieceArt';
import { PIECES } from './data';
import { T, serif, sans, mono } from './styles';

const storageKey = 'nefer-cart';

function formatPrice(value) {
  if (typeof value === 'string') return value;
  return new Intl.NumberFormat('en-EG', {
    style: 'currency',
    currency: 'EGP',
    maximumFractionDigits: 0,
  }).format(value);
}

function getItemTotal(item) {
  return item.price * item.quantity;
}

function MagButton({ children, primary, onClick, style = {}, type = 'button' }) {
  const ref = useRef(null);

  const onMove = (event) => {
    const rect = ref.current.getBoundingClientRect();
    const mx = event.clientX - (rect.left + rect.width / 2);
    const my = event.clientY - (rect.top + rect.height / 2);
    ref.current.style.transform = `translate(${mx * 0.16}px, ${my * 0.3}px)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate(0px,0px)';
  };

  return (
    <button
      ref={ref}
      type={type}
      data-cursor-big
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      style={{
        fontFamily: sans,
        fontSize: 13,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        padding: '16px 30px',
        borderRadius: 5,
        border: primary ? 'none' : `1px solid ${T.hair}`,
        background: primary ? T.ink : 'transparent',
        color: primary ? T.canvas : T.ink,
        cursor: 'pointer',
        transition: 'transform 260ms cubic-bezier(.16,1,.3,1), background 200ms, opacity 200ms',
        ...style,
      }}
      onMouseDown={(event) => (event.currentTarget.style.opacity = '0.82')}
      onMouseUp={(event) => (event.currentTarget.style.opacity = '1')}
    >
      {children}
    </button>
  );
}

function Nav({ cartCount, onOpenCart, onBackHome, isDetailPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkStyle = {
    fontFamily: sans,
    fontSize: 13,
    letterSpacing: '0.04em',
    color: T.ink,
    textDecoration: 'none',
    borderBottom: '1px solid transparent',
    paddingBottom: 2,
    transition: 'border-color 200ms',
  };

  const menuItems = isDetailPage
    ? [{ label: 'Back to collection', action: onBackHome }]
    : [
        { label: 'Collection', href: '#collection' },
        { label: 'The Story', href: '#story' },
        { label: 'Reserve', href: '#spotlight' },
      ];

  const handleMenuAction = (item) => {
    setMenuOpen(false);
    if (item.action) {
      item.action();
      return;
    }
    if (item.href) {
      window.location.hash = item.href;
    }
  };

  return (
    <nav
      className="nef-topbar"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 120,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        padding: scrolled ? '16px 40px' : '26px 40px',
        background: scrolled ? 'rgba(243,233,220,0.86)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? `1px solid ${T.hair}` : '1px solid transparent',
        transition: 'all 320ms cubic-bezier(.16,1,.3,1)',
      }}
    >
      <button
        type="button"
        onClick={onBackHome}
        className="nef-topbar-brand"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          fontFamily: serif,
          fontSize: 20,
          letterSpacing: '0.12em',
          color: T.ink,
          textDecoration: 'none',
          background: 'transparent',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          whiteSpace: 'nowrap',
        }}
      >
        <div style={{ width: 30, height: 42, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <NeferMark size={28} />
        </div>
        <span>NEFER</span>
      </button>

      <div style={{ display: 'flex', gap: 34, alignItems: 'center' }} className="nef-navlinks">
        {menuItems.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => handleMenuAction(item)}
            style={{ ...linkStyle, background: 'transparent', border: 'none', paddingBottom: 2, cursor: 'pointer' }}
            onMouseEnter={(event) => (event.currentTarget.style.borderColor = T.gold)}
            onMouseLeave={(event) => (event.currentTarget.style.borderColor = 'transparent')}
          >
            {item.label}
          </button>
        ))}
        <button
          type="button"
          onClick={onOpenCart}
          className="nef-cart-button"
          style={{
            fontFamily: mono,
            fontSize: 11,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            border: `1px solid ${T.hair}`,
            background: 'rgba(255,255,255,0.18)',
            color: T.ink,
            borderRadius: 999,
            padding: '10px 14px',
            cursor: 'pointer',
            position: 'relative',
            whiteSpace: 'nowrap',
          }}
        >
          Cart {cartCount > 0 ? `(${cartCount})` : ''}
        </button>
      </div>

      <div className="nef-mobile-menu-wrap" style={{ position: 'relative', display: 'none' }}>
        <button
          type="button"
          aria-label="Open navigation menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="nef-mobile-menu-toggle"
          style={{
            fontFamily: mono,
            fontSize: 10,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            border: `1px solid ${T.hair}`,
            background: 'rgba(255,255,255,0.2)',
            color: T.ink,
            borderRadius: 999,
            padding: '9px 12px',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          Menu
        </button>

        {menuOpen && (
          <div
            className="nef-mobile-menu"
            style={{
              position: 'absolute',
              top: 'calc(100% + 10px)',
              right: 0,
              minWidth: 180,
              background: T.canvas,
              border: `1px solid ${T.hair}`,
              borderRadius: 12,
              boxShadow: '0 16px 30px rgba(43,27,20,0.08)',
              overflow: 'hidden',
            }}
          >
            {menuItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleMenuAction(item)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '12px 14px',
                  border: 'none',
                  borderBottom: `1px solid ${T.hairSoft}`,
                  background: 'transparent',
                  fontFamily: sans,
                  fontSize: 14,
                  color: T.ink,
                  cursor: 'pointer',
                }}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenCart();
              }}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '12px 14px',
                border: 'none',
                background: 'transparent',
                fontFamily: mono,
                fontSize: 11,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: T.ink,
                cursor: 'pointer',
              }}
            >
              Cart {cartCount > 0 ? `(${cartCount})` : ''}
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

function Hero({ onViewCollection }) {
  return (
    <header
      id="top"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '0 24px',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(60% 50% at 50% 38%, rgba(176,138,74,0.10), transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      <svg
        style={{ position: 'absolute', inset: 0, opacity: 0.05, pointerEvents: 'none' }}
        width="100%"
        height="100%"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M64 0 L0 0 0 64" fill="none" stroke={T.terracotta} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <Reveal>
        <p
          style={{
            fontFamily: mono,
            fontSize: 12,
            letterSpacing: '0.22em',
            color: T.gold,
            textTransform: 'uppercase',
            marginBottom: 22,
          }}
        >
          Cairo — Est. 2026
        </p>
      </Reveal>

      <Reveal delay={90}>
        <h1
          style={{
            fontFamily: serif,
            fontStyle: 'italic',
            fontWeight: 400,
            fontSize: 'clamp(42px, 8vw, 92px)',
            lineHeight: 1.05,
            letterSpacing: '-0.01em',
            color: T.ink,
            maxWidth: 900,
            margin: 0,
          }}
        >
          Where beauty meets eternity.
        </h1>
      </Reveal>

      <Reveal delay={180}>
        <p
          style={{
            fontFamily: sans,
            fontSize: 17,
            lineHeight: 1.7,
            color: T.inkMuted,
            maxWidth: 480,
            marginTop: 26,
          }}
        >
          Sterling silver jewelry drawn from the language of ancient form,
          hand-finished in Cairo and cut for the present.
        </p>
      </Reveal>

      <Reveal delay={260}>
        <div style={{ display: 'flex', gap: 16, marginTop: 42, flexWrap: 'wrap', justifyContent: 'center' }}>
          <MagButton primary onClick={onViewCollection}>
            View the collection
          </MagButton>
          <MagButton onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}>
            The story
          </MagButton>
        </div>
      </Reveal>

      <div
        style={{
          position: 'absolute',
          bottom: 34,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <span
          style={{
            fontFamily: mono,
            fontSize: 10,
            letterSpacing: '0.3em',
            color: T.inkMuted,
            writingMode: 'vertical-rl',
          }}
        >
          SCROLL
        </span>
        <div className="nef-scrollline" style={{ width: 1, height: 30, background: T.hair, position: 'relative', overflow: 'hidden' }}>
          <div className="nef-scrolldrop" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '40%', background: T.gold }} />
        </div>
      </div>
    </header>
  );
}

function MarkSection() {
  return (
    <section style={{ padding: '120px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
      <Reveal>
        <p style={{ fontFamily: mono, fontSize: 12, letterSpacing: '0.22em', color: T.gold, textTransform: 'uppercase', marginBottom: 8 }}>
          The Mark of Nefer
        </p>
      </Reveal>
      <Reveal delay={80}>
        <NeferMark />
      </Reveal>
      <Reveal delay={140}>
        <p style={{ fontFamily: sans, fontSize: 14, color: T.inkMuted, marginTop: 8 }}>
          Move your cursor across the mark to see the metal catch the light.
        </p>
      </Reveal>
    </section>
  );
}

function PieceCard({ p, big, onSelect }) {
  const [hover, setHover] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(p)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        border: `1px solid ${T.hair}`,
        borderRadius: 10,
        padding: big ? '38px 34px' : '26px 24px',
        background: T.surface,
        gridColumn: big ? 'span 2' : 'span 1',
        cursor: 'pointer',
        transition: 'transform 320ms cubic-bezier(.16,1,.3,1), box-shadow 320ms',
        transform: hover ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hover ? '0 14px 30px rgba(43,27,20,0.07)' : '0 0 0 rgba(0,0,0,0)',
        display: 'flex',
        flexDirection: 'column',
        textAlign: 'left',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span
          style={{
            fontFamily: mono,
            fontSize: 10,
            letterSpacing: '0.08em',
            padding: '5px 10px',
            borderRadius: 999,
            background: '#EFE2CD',
            color: T.terracotta,
          }}
        >
          925 SILVER
        </span>
        <span style={{ fontFamily: mono, fontSize: 11, color: T.inkMuted }}>NEFER / {p.id}</span>
      </div>

      <div
        style={{
          height: big ? 220 : 130,
          margin: '22px 0',
          transform: hover ? 'scale(1.03) rotate(-1deg)' : 'scale(1)',
          transition: 'transform 420ms cubic-bezier(.16,1,.3,1)',
        }}
      >
        <PieceArt type={p.type} tone={hover ? T.gold : T.terracotta} />
      </div>

      <div style={{ marginTop: 'auto' }}>
        <h3
          style={{
            fontFamily: serif,
            fontStyle: 'italic',
            fontSize: big ? 30 : 21,
            color: T.ink,
            margin: '0 0 6px 0',
          }}
        >
          {p.name}
        </h3>
        <p style={{ fontFamily: sans, fontSize: 13, color: T.inkMuted, margin: '0 0 14px 0' }}>{p.note}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: mono, fontSize: 14, color: T.ink }}>{formatPrice(p.price)}</span>
          <span
            style={{
              fontFamily: sans,
              fontSize: 13,
              color: T.terracotta,
              opacity: hover ? 1 : 0,
              transform: hover ? 'translateX(0)' : 'translateX(-6px)',
              transition: 'all 260ms cubic-bezier(.16,1,.3,1)',
            }}
          >
            View piece →
          </span>
        </div>
      </div>
    </button>
  );
}

function Collection({ onSelectProduct }) {
  return (
    <section id="collection" style={{ padding: '60px 24px 140px', maxWidth: 1080, margin: '0 auto' }}>
      <Reveal>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 50, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <p style={{ fontFamily: mono, fontSize: 12, letterSpacing: '0.22em', color: T.gold, textTransform: 'uppercase', marginBottom: 10 }}>
              The Collection
            </p>
            <h2 style={{ fontFamily: serif, fontStyle: 'italic', fontSize: 'clamp(28px,4vw,44px)', color: T.ink, margin: 0 }}>
              Five pieces, one language of form.
            </h2>
          </div>
          <p style={{ fontFamily: sans, fontSize: 14, color: T.inkMuted, maxWidth: 280 }}>
            Each piece is cast in 925 sterling silver and finished by hand in a small Cairo workshop.
          </p>
        </div>
      </Reveal>

      <div
        className="nef-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 20,
        }}
      >
        {PIECES.map((p, i) => (
          <Reveal key={p.id} delay={i * 70} style={{ gridColumn: p.featured ? 'span 2' : 'span 1' }}>
            <PieceCard p={p} big={p.featured} onSelect={onSelectProduct} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="story" style={{ position: 'relative', padding: '140px 24px', overflow: 'hidden' }}>
      <svg
        style={{ position: 'absolute', inset: 0, opacity: 0.05, pointerEvents: 'none' }}
        width="100%"
        height="100%"
        preserveAspectRatio="none"
      >
        <line x1="0" y1="20%" x2="100%" y2="20%" stroke={T.terracotta} strokeWidth="1" />
        <line x1="0" y1="80%" x2="100%" y2="80%" stroke={T.terracotta} strokeWidth="1" />
        <line x1="15%" y1="0" x2="15%" y2="100%" stroke={T.terracotta} strokeWidth="1" />
        <line x1="85%" y1="0" x2="85%" y2="100%" stroke={T.terracotta} strokeWidth="1" />
      </svg>

      <div
        style={{
          maxWidth: 1080,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1.1fr 1fr',
          gap: 60,
          position: 'relative',
        }}
        className="nef-story-grid"
      >
        <Reveal>
          <p style={{ fontFamily: mono, fontSize: 12, letterSpacing: '0.22em', color: T.gold, textTransform: 'uppercase', marginBottom: 20 }}>
            Philosophy
          </p>
          <h2
            style={{
              fontFamily: serif,
              fontStyle: 'italic',
              fontSize: 'clamp(30px,5vw,52px)',
              lineHeight: 1.15,
              color: T.ink,
              margin: 0,
            }}
          >
            Beauty was never meant to disappear.
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <div style={{ fontFamily: sans, fontSize: 16, lineHeight: 1.8, color: T.inkMuted }}>
            <p style={{ marginTop: 0 }}>
              Nefer takes its name from an ancient Egyptian word for beauty and completeness — a
              symbol carved into temple walls to mark what was considered worth preserving. We
              borrow that same discipline: quiet geometry, exact proportion, nothing added that
              doesn't earn its place.
            </p>
            <p>
              Every piece begins as a hand-cut wax model in our Cairo workshop, cast in 925
              sterling silver and finished by the same person who shaped it. No two pieces leave
              the bench looking identical, and we consider that a feature of the process, not a
              flaw in it.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Spotlight({ onSelectProduct }) {
  const wrapRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (event) => {
    const rect = wrapRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setTilt({ rx: (0.5 - py) * 10, ry: (px - 0.5) * 12 });
  };

  const featured = PIECES[0];

  return (
    <section id="spotlight" style={{ background: T.surface, borderTop: `1px solid ${T.hair}`, borderBottom: `1px solid ${T.hair}` }}>
      <div
        style={{
          maxWidth: 1080,
          margin: '0 auto',
          padding: '120px 24px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 70,
          alignItems: 'center',
        }}
        className="nef-spot-grid"
      >
        <Reveal>
          <div
            ref={wrapRef}
            onMouseMove={onMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            style={{
              border: `1px solid ${T.hair}`,
              borderRadius: 12,
              padding: 50,
              background: T.canvas,
              perspective: 900,
            }}
          >
            <div
              style={{
                height: 280,
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: 'transform 120ms linear',
              }}
            >
              <PieceArt type={featured.type} tone={T.terracotta} />
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p style={{ fontFamily: mono, fontSize: 12, letterSpacing: '0.15em', color: T.inkMuted, marginBottom: 14 }}>
            NEFER / {featured.id}
          </p>
          <h2 style={{ fontFamily: serif, fontStyle: 'italic', fontSize: 'clamp(30px,4vw,44px)', color: T.ink, margin: '0 0 20px 0' }}>
            {featured.name}
          </h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px 0', fontFamily: sans, fontSize: 14, color: T.inkMuted }}>
            {featured.details.map((s) => (
              <li key={s} style={{ padding: '10px 0', borderBottom: `1px solid ${T.hairSoft}` }}>
                {s}
              </li>
            ))}
          </ul>
          <p style={{ fontFamily: sans, fontSize: 15, lineHeight: 1.75, color: T.inkMuted, marginBottom: 30 }}>
            {featured.story}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'wrap' }}>
            <span style={{ fontFamily: mono, fontSize: 20, color: T.ink }}>{formatPrice(featured.price)}</span>
            <MagButton primary onClick={() => onSelectProduct(featured)}>
              View piece
            </MagButton>
          </div>
          <p style={{ fontFamily: sans, fontSize: 12, color: T.inkMuted, marginTop: 16 }}>
            Made to order — ships in 2–3 weeks.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function ProductPage({ product, onBack, onAddToCart, onOpenCheckout }) {
  const related = PIECES.filter((piece) => piece.id !== product.id).slice(0, 3);

  return (
    <section style={{ maxWidth: 1200, margin: '0 auto', padding: '130px 24px 80px' }}>
      <button
        type="button"
        onClick={onBack}
        style={{
          fontFamily: sans,
          fontSize: 13,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: T.terracotta,
          background: 'transparent',
          border: 'none',
          padding: 0,
          marginBottom: 30,
          cursor: 'pointer',
        }}
      >
        ← Back to collection
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 52, alignItems: 'center' }}>
        <div
          style={{
            border: `1px solid ${T.hair}`,
            background: T.surface,
            borderRadius: 18,
            padding: 40,
          }}
        >
          <div style={{ height: 420 }}>
            <PieceArt type={product.type} tone={T.terracotta} />
          </div>
        </div>

        <div>
          <p style={{ fontFamily: mono, fontSize: 12, letterSpacing: '0.18em', color: T.gold, marginBottom: 12 }}>
            NEFER / {product.id}
          </p>
          <h1
            style={{
              fontFamily: serif,
              fontStyle: 'italic',
              fontSize: 'clamp(38px,5vw,64px)',
              color: T.ink,
              margin: '0 0 10px',
            }}
          >
            {product.name}
          </h1>
          <p style={{ fontFamily: sans, fontSize: 14, color: T.inkMuted, marginBottom: 22, textTransform: 'uppercase' }}>
            {product.category}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap', marginBottom: 26 }}>
            <span style={{ fontFamily: mono, fontSize: 24, color: T.ink }}>{formatPrice(product.price)}</span>
            {product.compareAt ? (
              <span style={{ fontFamily: sans, fontSize: 14, color: T.inkMuted, textDecoration: 'line-through' }}>
                {formatPrice(product.compareAt)}
              </span>
            ) : null}
          </div>

          <p style={{ fontFamily: sans, fontSize: 16, lineHeight: 1.8, color: T.inkMuted, marginBottom: 26 }}>
            {product.story}
          </p>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 28 }}>
            <MagButton primary onClick={() => onAddToCart(product)}>
              Add to cart
            </MagButton>
            <MagButton onClick={() => { onAddToCart(product); onOpenCheckout(); }}>
              Buy now
            </MagButton>
          </div>

          <div style={{ borderTop: `1px solid ${T.hair}`, paddingTop: 20 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, fontFamily: sans, fontSize: 14 }}>
              <div>
                <div style={{ color: T.gold, marginBottom: 6, fontFamily: mono, fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Material</div>
                <div style={{ color: T.inkMuted }}>{product.material}</div>
              </div>
              <div>
                <div style={{ color: T.gold, marginBottom: 6, fontFamily: mono, fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Size</div>
                <div style={{ color: T.inkMuted }}>{product.size}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginTop: 76 }}>
        <div style={{ border: `1px solid ${T.hair}`, borderRadius: 14, padding: 28, background: T.surface }}>
          <p style={{ fontFamily: mono, fontSize: 11, letterSpacing: '0.15em', color: T.gold, marginBottom: 18, textTransform: 'uppercase' }}>
            Details
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: T.inkMuted, lineHeight: 2.2, fontFamily: sans, fontSize: 15 }}>
            {product.details.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>

        <div style={{ border: `1px solid ${T.hair}`, borderRadius: 14, padding: 28, background: T.surface }}>
          <p style={{ fontFamily: mono, fontSize: 11, letterSpacing: '0.15em', color: T.gold, marginBottom: 18, textTransform: 'uppercase' }}>
            Care
          </p>
          <p style={{ fontFamily: sans, fontSize: 15, lineHeight: 1.8, color: T.inkMuted, margin: 0 }}>
            {product.care}
          </p>
        </div>
      </div>

      <div style={{ marginTop: 76 }}>
        <p style={{ fontFamily: mono, fontSize: 11, letterSpacing: '0.18em', color: T.gold, marginBottom: 22, textTransform: 'uppercase' }}>
          You may also like
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 20 }}>
          {related.map((piece) => (
            <button
              key={piece.id}
              type="button"
              onClick={() => onBack(piece)}
              style={{
                border: `1px solid ${T.hair}`,
                background: T.surface,
                borderRadius: 12,
                padding: 22,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <div style={{ height: 150, marginBottom: 18 }}>
                <PieceArt type={piece.type} tone={T.terracotta} />
              </div>
              <div style={{ fontFamily: serif, fontStyle: 'italic', fontSize: 24, color: T.ink }}>{piece.name}</div>
              <div style={{ fontFamily: sans, fontSize: 13, color: T.inkMuted, marginTop: 6 }}>{piece.note}</div>
              <div style={{ fontFamily: mono, fontSize: 14, color: T.ink, marginTop: 12 }}>{formatPrice(piece.price)}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function CartDrawer({ items, isOpen, onClose, onChangeQuantity, onRemove, onCheckout, subtotal }) {
  if (!isOpen) return null;

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(43,27,20,0.3)',
          zIndex: 140,
        }}
      />
      <aside
        style={{
          position: 'fixed',
          right: 0,
          top: 0,
          bottom: 0,
          width: 'min(420px, 100%)',
          background: T.canvas,
          borderLeft: `1px solid ${T.hair}`,
          zIndex: 150,
          padding: '28px 24px',
          overflowY: 'auto',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h3 style={{ fontFamily: serif, fontStyle: 'italic', fontSize: 28, margin: 0, color: T.ink }}>Your cart</h3>
          <button type="button" onClick={onClose} style={{ border: 'none', background: 'transparent', fontSize: 22, color: T.ink, cursor: 'pointer' }}>×</button>
        </div>

        {items.length === 0 ? (
          <div style={{ fontFamily: sans, fontSize: 15, color: T.inkMuted, lineHeight: 1.8 }}>
            Your cart is empty. Add a piece to begin your collection.
          </div>
        ) : (
          <>
            {items.map((item) => (
              <div key={item.id} style={{ borderBottom: `1px solid ${T.hair}`, padding: '18px 0' }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <div style={{ width: 72, height: 72, background: T.surface, border: `1px solid ${T.hair}` }}>
                    <PieceArt type={item.type} tone={T.terracotta} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: serif, fontStyle: 'italic', fontSize: 24, color: T.ink }}>{item.name}</div>
                    <div style={{ fontFamily: mono, fontSize: 12, color: T.inkMuted, marginTop: 4 }}>{formatPrice(item.price)}</div>
                  </div>
                  <button type="button" onClick={() => onRemove(item.id)} style={{ border: 'none', background: 'transparent', color: T.terracotta, fontFamily: sans, cursor: 'pointer' }}>Remove</button>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', border: `1px solid ${T.hair}`, borderRadius: 999 }}>
                    <button type="button" onClick={() => onChangeQuantity(item.id, -1)} style={{ border: 'none', background: 'transparent', width: 32, height: 32, cursor: 'pointer', color: T.ink }}>−</button>
                    <span style={{ fontFamily: sans, minWidth: 22, textAlign: 'center' }}>{item.quantity}</span>
                    <button type="button" onClick={() => onChangeQuantity(item.id, 1)} style={{ border: 'none', background: 'transparent', width: 32, height: 32, cursor: 'pointer', color: T.ink }}>+</button>
                  </div>
                  <div style={{ fontFamily: mono, fontSize: 14, color: T.ink }}>{formatPrice(getItemTotal(item))}</div>
                </div>
              </div>
            ))}
          </>
        )}

        <div style={{ marginTop: 26, borderTop: `1px solid ${T.hair}`, paddingTop: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <span style={{ fontFamily: sans, fontSize: 15, color: T.inkMuted }}>Subtotal</span>
            <span style={{ fontFamily: mono, fontSize: 18, color: T.ink }}>{formatPrice(subtotal)}</span>
          </div>
          <MagButton primary onClick={onCheckout} style={{ width: '100%' }}>
            Proceed to checkout
          </MagButton>
        </div>
      </aside>
    </>
  );
}

function CheckoutPage({ cartItems, onClose, onSubmitOrder, subtotal }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.address) return;
    onSubmitOrder({ ...form, items: cartItems, total: subtotal });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section style={{ maxWidth: 720, margin: '120px auto 80px', padding: '0 24px', textAlign: 'center' }}>
        <div style={{ border: `1px solid ${T.hair}`, borderRadius: 18, background: T.surface, padding: '48px 32px' }}>
          <p style={{ fontFamily: mono, fontSize: 12, letterSpacing: '0.18em', color: T.gold, textTransform: 'uppercase', marginBottom: 18 }}>
            Order confirmed
          </p>
          <h2 style={{ fontFamily: serif, fontStyle: 'italic', fontSize: 'clamp(30px,5vw,48px)', color: T.ink, margin: '0 0 16px' }}>
            Thank you for your order.
          </h2>
          <p style={{ fontFamily: sans, fontSize: 16, color: T.inkMuted, lineHeight: 1.8 }}>
            We will contact you shortly to confirm your piece, sizing, and delivery details. Your order total is {formatPrice(subtotal)}.
          </p>
          <div style={{ marginTop: 28, display: 'flex', justifyContent: 'center' }}>
            <MagButton primary onClick={onClose}>Continue shopping</MagButton>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section style={{ maxWidth: 1100, margin: '120px auto 80px', padding: '0 24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 32 }}>
        <form onSubmit={handleSubmit} style={{ border: `1px solid ${T.hair}`, borderRadius: 18, background: T.surface, padding: 28 }}>
          <p style={{ fontFamily: mono, fontSize: 12, letterSpacing: '0.18em', color: T.gold, marginBottom: 18, textTransform: 'uppercase' }}>
            Checkout
          </p>

          <div style={{ display: 'grid', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <label style={{ fontFamily: sans, fontSize: 14, color: T.inkMuted }}>
                Full name
                <input name="name" value={form.name} onChange={handleChange} required style={inputStyle} />
              </label>
              <label style={{ fontFamily: sans, fontSize: 14, color: T.inkMuted }}>
                Email
                <input type="email" name="email" value={form.email} onChange={handleChange} required style={inputStyle} />
              </label>
            </div>

            <label style={{ fontFamily: sans, fontSize: 14, color: T.inkMuted }}>
              Phone number
              <input name="phone" value={form.phone} onChange={handleChange} style={inputStyle} />
            </label>

            <label style={{ fontFamily: sans, fontSize: 14, color: T.inkMuted }}>
              Delivery address
              <textarea name="address" value={form.address} onChange={handleChange} required rows={4} style={{ ...inputStyle, resize: 'vertical' }} />
            </label>

            <label style={{ fontFamily: sans, fontSize: 14, color: T.inkMuted }}>
              Notes for the studio
              <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
            </label>
          </div>

          <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" onClick={onClose} style={{ ...secondaryButtonStyle }}>Keep shopping</button>
            <MagButton primary type="submit">Place order</MagButton>
          </div>
        </form>

        <aside style={{ border: `1px solid ${T.hair}`, borderRadius: 18, background: T.surface, padding: 28 }}>
          <p style={{ fontFamily: mono, fontSize: 12, letterSpacing: '0.18em', color: T.gold, marginBottom: 18, textTransform: 'uppercase' }}>
            Order summary
          </p>

          {cartItems.map((item) => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 18, padding: '12px 0', borderBottom: `1px solid ${T.hair}` }}>
              <div>
                <div style={{ fontFamily: serif, fontStyle: 'italic', fontSize: 24, color: T.ink }}>{item.name}</div>
                <div style={{ fontFamily: sans, fontSize: 13, color: T.inkMuted }}>Qty: {item.quantity}</div>
              </div>
              <div style={{ fontFamily: mono, fontSize: 14, color: T.ink }}>{formatPrice(getItemTotal(item))}</div>
            </div>
          ))}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18, fontFamily: mono, fontSize: 18 }}>
            <span>Total</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}

const inputStyle = {
  width: '100%',
  marginTop: 8,
  border: `1px solid ${T.hair}`,
  background: T.canvas,
  borderRadius: 8,
  padding: '12px 14px',
  fontFamily: sans,
  fontSize: 14,
  color: T.ink,
  outline: 'none',
};

const secondaryButtonStyle = {
  fontFamily: sans,
  fontSize: 12,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  padding: '16px 26px',
  borderRadius: 5,
  border: `1px solid ${T.hair}`,
  background: 'transparent',
  color: T.ink,
  cursor: 'pointer',
};

function Footer() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    if (!email) return;
    setSent(true);
  };

  const col = { fontFamily: sans, fontSize: 13, color: T.inkMuted, lineHeight: 2.1 };

  return (
    <footer style={{ padding: '90px 24px 40px', maxWidth: 1080, margin: '0 auto' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.3fr 1fr 1fr 1.2fr',
          gap: 40,
          paddingBottom: 60,
        }}
        className="nef-footer-grid"
      >
        <div>
          <p style={{ fontFamily: serif, fontSize: 22, letterSpacing: '0.1em', color: T.ink, margin: '0 0 14px 0' }}>NEFER</p>
          <p style={{ ...col, maxWidth: 240 }}>Hand-finished 925 silver jewelry, designed and made in Cairo.</p>
        </div>

        <div>
          <p style={{ fontFamily: mono, fontSize: 11, letterSpacing: '0.12em', color: T.gold, marginBottom: 10 }}>SHOP</p>
          <div style={col}>
            <div>Collection</div>
            <div>Care guide</div>
            <div>Sizing</div>
          </div>
        </div>

        <div>
          <p style={{ fontFamily: mono, fontSize: 11, letterSpacing: '0.12em', color: T.gold, marginBottom: 10 }}>STUDIO</p>
          <div style={col}>
            <div>The story</div>
            <div>Journal</div>
            <div>Contact</div>
          </div>
        </div>

        <div>
          <p style={{ fontFamily: mono, fontSize: 11, letterSpacing: '0.12em', color: T.gold, marginBottom: 10 }}>NEWSLETTER</p>
          {sent ? (
            <p style={{ ...col }}>You're on the list — we'll write when new pieces arrive.</p>
          ) : (
            <form onSubmit={submit} style={{ display: 'flex', gap: 8 }}>
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email address"
                style={{
                  fontFamily: sans,
                  fontSize: 13,
                  padding: '10px 12px',
                  border: `1px solid ${T.hair}`,
                  borderRadius: 5,
                  background: T.surface,
                  color: T.ink,
                  outline: 'none',
                  flex: 1,
                  minWidth: 0,
                }}
              />
              <button
                type="submit"
                style={{
                  fontFamily: sans,
                  fontSize: 12,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  padding: '10px 16px',
                  borderRadius: 5,
                  border: 'none',
                  background: T.ink,
                  color: T.canvas,
                  cursor: 'pointer',
                }}
              >
                Join
              </button>
            </form>
          )}
        </div>
      </div>

      <div
        style={{
          borderTop: `1px solid ${T.hair}`,
          paddingTop: 24,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <span style={{ fontFamily: mono, fontSize: 11, color: T.inkMuted }}>
          © 2026 NEFER · 925 Sterling Silver · Cairo
        </span>
        <div style={{ display: 'flex', gap: 18 }}>
          {[
            { label: 'Instagram', d: 'M4 4h16v16H4z' },
            { label: 'Pinterest', d: 'M12 4a8 8 0 100 16 8 8 0 000-16z' },
          ].map((s) => (
            <a
              key={s.label}
              href="#top"
              aria-label={s.label}
              data-cursor-big
              style={{ display: 'inline-flex' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={T.inkMuted} strokeWidth="1.4">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                {s.label === 'Instagram' ? <circle cx="12" cy="12" r="4.2" /> : <circle cx="12" cy="12" r="3" />}
              </svg>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [view, setView] = useState('home');

  useEffect(() => {
    const storedCart = localStorage.getItem(storageKey);
    if (storedCart) {
      try {
        setCartItems(JSON.parse(storedCart));
      } catch (error) {
        console.error('Unable to parse cart', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(cartItems));
  }, [cartItems]);

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems],
  );

  const addToCart = (product) => {
    const existing = cartItems.find((item) => item.id === product.id);
    if (existing) {
      setCartItems((current) =>
        current.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)),
      );
      return;
    }

    setCartItems((current) => [...current, { ...product, quantity: 1 }]);
    setCartOpen(true);
  };

  const updateQuantity = (id, delta) => {
    setCartItems((current) =>
      current
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (id) => {
    setCartItems((current) => current.filter((item) => item.id !== id));
  };

  useEffect(() => {
    if (view === 'product' || view === 'checkout') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [view]);

  const handleCheckout = () => {
    setCartOpen(false);
    setSelectedProduct(null);
    setCheckoutOpen(true);
    setView('checkout');
  };

  const handleOrderSubmit = (form) => {
    console.log('Order submitted', form);
    setCartItems([]);
    setCheckoutOpen(false);
    setSelectedProduct(null);
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    setSelectedProduct(null);
    setCheckoutOpen(false);
    setCartOpen(false);
    setView('home');
    window.scrollTo({ top: 0, behavior: 'auto' });

    window.setTimeout(() => {
      const collection = document.getElementById('collection');
      if (collection) {
        collection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const handleBackHome = () => {
    goHome();
  };

  const productCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div style={{ background: T.canvas, minHeight: '100vh', cursor: 'auto' }} className="nef-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;1,9..144,400&family=Jost:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');

        .nef-root { font-family: ${sans}; }
        .nef-root, .nef-root * { box-sizing: border-box; }

        @media (hover: hover) and (pointer: fine) {
          .nef-root { cursor: none; }
          .nef-root a, .nef-root button, .nef-root input, .nef-root textarea { cursor: none; }
        }

        @keyframes neferIdle {
          0%, 100% { transform: rotateY(-6deg) rotateX(2deg); }
          50% { transform: rotateY(6deg) rotateX(-2deg); }
        }
        .nefer-idle { animation: neferIdle 7s ease-in-out infinite; }

        @keyframes scrollDrop {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(250%); }
        }
        .nef-scrolldrop { animation: scrollDrop 1.8s ease-in-out infinite; }

        @media (max-width: 900px) {
          .nef-topbar { padding: 14px 18px !important; }
          .nef-topbar-brand { font-size: 18px !important; letter-spacing: 0.08em !important; }
          .nef-navlinks { display: none !important; }
          .nef-mobile-menu-wrap { display: block !important; }
          .nef-cart-button { padding: 8px 10px !important; font-size: 9px !important; }
          .nef-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .nef-story-grid { grid-template-columns: 1fr !important; }
          .nef-spot-grid { grid-template-columns: 1fr !important; }
          .nef-footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 560px) {
          .nef-topbar { padding: 12px 14px !important; }
          .nef-topbar-brand { font-size: 16px !important; }
          .nef-mobile-menu-toggle { padding: 8px 10px !important; }
          .nef-cart-button { padding: 7px 9px !important; }
          .nef-grid { grid-template-columns: 1fr !important; }
          .nef-grid > * { grid-column: span 1 !important; }
        }

        @media (prefers-reduced-motion: reduce) {
          .nefer-idle, .nef-scrolldrop { animation: none !important; }
          .nef-root * { transition: none !important; }
        }
      `}</style>

      <CustomCursor />
      <Nav
        cartCount={productCount}
        onOpenCart={() => setCartOpen(true)}
        onBackHome={handleBackHome}
        isDetailPage={Boolean(selectedProduct) || checkoutOpen}
      />

      {view === 'checkout' ? (
        <CheckoutPage cartItems={cartItems} onClose={() => { setCheckoutOpen(false); setView('home'); }} onSubmitOrder={handleOrderSubmit} subtotal={subtotal} />
      ) : view === 'product' && selectedProduct ? (
        <ProductPage
          product={selectedProduct}
          onBack={(piece) => {
            if (piece) {
              setSelectedProduct(piece);
              setView('product');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              goHome();
            }
          }}
          onAddToCart={addToCart}
          onOpenCheckout={() => {
            setCartOpen(false);
            setSelectedProduct(null);
            setCheckoutOpen(true);
            setView('checkout');
          }}
        />
      ) : (
        <>
          <Hero onViewCollection={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })} />
          <MarkSection />
          <Collection onSelectProduct={(product) => {
            setSelectedProduct(product);
            setView('product');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }} />
          <Story />
          <Spotlight onSelectProduct={(product) => {
            setSelectedProduct(product);
            setView('product');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }} />
        </>
      )}

      <Footer />

      <CartDrawer
        items={cartItems}
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onChangeQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
        subtotal={subtotal}
      />
    </div>
  );
}
