export default function HomePage() {
  return (
    <main style={{ maxWidth: 720, margin: '60px auto', padding: '0 24px' }}>
      <h1 style={{ fontSize: 42, fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>
        ShipDeck
      </h1>
      <p style={{ fontSize: 18, color: '#555', margin: '12px 0 32px' }}>
        Track every container from origin to door. Get notified before your customers do.
      </p>

      <a
        href="/sign-in"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          padding: '10px 18px',
          borderRadius: 8,
          background: '#111',
          color: '#fff',
          textDecoration: 'none',
          fontWeight: 600,
        }}
      >
        Try ShipDeck free →
      </a>

      <section style={{ marginTop: 48 }}>
        <h2 style={{ fontSize: 18, fontWeight: 600 }}>Features</h2>
        <ul style={{ color: '#444', lineHeight: 1.7 }}>
          <li>Real-time tracking across DHL, FedEx, Maersk, MSC, and 30 more carriers</li>
          <li>AI-powered delay summaries</li>
          <li>Team shipment notes &amp; collaborative dashboards</li>
          <li>Stripe-backed billing — Free, Pro ($29/mo), Team ($99/mo)</li>
        </ul>
      </section>

      <footer style={{ marginTop: 64, paddingTop: 24, borderTop: '1px solid #eee', fontSize: 13, color: '#888' }}>
        <p>
          Need help? <a href="/contact">Contact us</a>.
        </p>
        <p>© 2026 ShipDeck</p>
      </footer>
    </main>
  );
}
