export default function Page() {
  return (
    <main>
      <h1 style={{ fontSize: 40, fontWeight: 800, marginBottom: 16 }}>
        WhatsApp Audio ? Text (n8n Workflow)
      </h1>
      <p style={{ opacity: 0.9, marginBottom: 24 }}>
        Import this workflow JSON into your n8n instance. It listens for WhatsApp webhooks,
        fetches the audio media, transcribes it with OpenAI Whisper, and returns the text.
      </p>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <a
          href="/workflows/whatsapp-transcribe.json"
          download
          style={{
            background: 'linear-gradient(135deg, #34d399, #10b981)',
            color: '#051013',
            borderRadius: 8,
            padding: '12px 16px',
            fontWeight: 700,
            textDecoration: 'none',
          }}
        >
          Download n8n Workflow JSON
        </a>
        <a
          href="/workflows/whatsapp-transcribe.json"
          style={{ color: '#93c5fd', textDecoration: 'underline', opacity: 0.9 }}
        >
          View JSON
        </a>
      </div>

      <section style={{ marginTop: 32, opacity: 0.9 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Environment variables</h2>
        <ul style={{ lineHeight: 1.8 }}>
          <li><code>WHATSAPP_TOKEN</code> ? Meta WhatsApp Cloud API token</li>
          <li><code>OPENAI_API_KEY</code> ? OpenAI API key for Whisper transcription</li>
        </ul>
      </section>
    </main>
  );
}
