export const metadata = {
  title: 'ShipDeck — container tracking',
  description: 'Track shipments. Get notified. Stop guessing.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
          background: '#fafafa',
          color: '#111',
        }}
      >
        {children}
      </body>
    </html>
  );
}
