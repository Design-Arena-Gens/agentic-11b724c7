export const metadata = {
  title: "n8n WhatsApp Audio Transcription Workflow",
  description: "Downloadable n8n workflow to transcribe WhatsApp audio to text.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{
        fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
        background: '#0b1020',
        color: 'white',
        minHeight: '100dvh',
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '56px 24px' }}>
          {children}
        </div>
      </body>
    </html>
  );
}
