export default function ProductMockup({ width = 268, height = 330, animate = false, showPhotoNote = false }) {
  return (
    <div style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute', inset: -60,
        background: 'radial-gradient(circle, rgba(212,175,55,0.09) 0%, transparent 65%)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />
      <div style={{
        width, height,
        background: 'linear-gradient(160deg, #1E1811 0%, #0D0B08 55%, #1A1410 100%)',
        border: '1px solid rgba(212,175,55,0.22)', borderRadius: 10,
        position: 'relative', overflow: 'hidden',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: 32,
        animation: animate ? 'float 7s ease-in-out infinite' : undefined,
        boxShadow: '0 50px 120px rgba(0,0,0,0.8), inset 0 1px 0 rgba(212,175,55,0.1)',
      }}>
        {/* Top accent line */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, #C89B3C 30%, #E7D39A 50%, #C89B3C 70%, transparent)' }} />

        {/* Decorative circles */}
        <div style={{ position: 'absolute', width: 210, height: 210, borderRadius: '50%', border: '1px solid rgba(212,175,55,0.05)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', width: 155, height: 155, borderRadius: '50%', border: '1px solid rgba(212,175,55,0.04)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none' }} />

        {/* Content */}
        <div style={{ position: 'relative', textAlign: 'center', zIndex: 1 }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 8, letterSpacing: '.4em', color: 'var(--color-text-muted)', textTransform: 'uppercase', marginBottom: 10 }}>
            AROVYRA WELLNESS
          </div>
          <div style={{ width: 36, height: 1, background: 'linear-gradient(90deg, transparent, var(--color-gold-primary), transparent)', margin: '0 auto 14px' }} />
          <div className="shimmer-text" style={{ fontFamily: 'var(--font-serif)', fontSize: 44, fontWeight: 700, lineHeight: 1, letterSpacing: '.04em' }}>
            GOLDVYRA
          </div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 7, letterSpacing: '.35em', color: 'var(--color-text-muted)', textTransform: 'uppercase', marginTop: 5 }}>
            WELLNESS BITES
          </div>
          <div style={{ width: 50, height: 1, background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.4), transparent)', margin: '14px auto' }} />
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 9, letterSpacing: '.18em', color: 'var(--color-text-warm)', textTransform: 'uppercase' }}>
            10 Premium Bites
          </div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 12, fontStyle: 'italic', color: 'var(--color-text-muted)', marginTop: 6 }}>
            When Confidence Matters
          </div>
          {showPhotoNote && (
            <div style={{ marginTop: 16, background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.15)', borderRadius: 2, padding: '7px 12px' }}>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 8, letterSpacing: '.18em', color: 'var(--color-gold-primary)', textTransform: 'uppercase' }}>Product Photography Coming Soon</div>
            </div>
          )}
        </div>

        {/* Decorative corners */}
        <div style={{ position: 'absolute', bottom: 16, right: 16, color: 'rgba(212,175,55,0.3)', fontSize: 16, zIndex: 1 }}>❋</div>
        <div style={{ position: 'absolute', top: 16, left: 16, color: 'rgba(212,175,55,0.2)', fontSize: 12, zIndex: 1 }}>◆</div>

        {/* Bottom accent line */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.25), transparent)' }} />
      </div>
    </div>
  )
}
