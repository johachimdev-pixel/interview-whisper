import { useState } from "react"
import { getSuggestion } from "./lib/mistral"

function App() {
  const [transcript, setTranscript] = useState("")
  const [suggestion, setSuggestion] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleAnalyze() {
    if (!transcript) return
    setLoading(true)
    const result = await getSuggestion(transcript)
    setSuggestion(result)
    setLoading(false)
  }

  return (
    <div style={{
      width: "100%",
      height: "100vh",
      background: "#1a1a1a",
      borderRadius: "12px",
      color: "white",
      padding: "16px",
      fontFamily: "system-ui",
      boxSizing: "border-box"
    }}>
      <h2 style={{ margin: 0, fontSize: "14px", opacity: 0.6 }}>
        Interview Whisper
      </h2>

      {/* Zone de saisie transcript */}
      <textarea
        value={transcript}
        onChange={(e) => setTranscript(e.target.value)}
        placeholder="Colle une question d'entretien ici..."
        style={{
          width: "100%",
          marginTop: "12px",
          background: "rgba(255,255,255,0.1)",
          border: "none",
          borderRadius: "8px",
          padding: "10px",
          color: "white",
          fontSize: "13px",
          resize: "none",
          height: "100px",
          boxSizing: "border-box"
        }}
      />

      {/* Bouton analyse */}
      <button
        onClick={handleAnalyze}
        disabled={loading}
        style={{
          marginTop: "8px",
          padding: "8px 16px",
          background: "rgba(255,255,255,0.15)",
          border: "none",
          borderRadius: "8px",
          color: "white",
          cursor: "pointer",
          fontSize: "13px"
        }}
      >
        {loading ? "Analyse..." : "Analyser"}
      </button>

      {/* Zone suggestions */}
      {suggestion && (
        <div style={{
          marginTop: "12px",
          background: "rgba(255,255,255,0.1)",
          borderRadius: "8px",
          padding: "10px",
          fontSize: "13px",
          lineHeight: "1.5"
        }}>
          {suggestion}
        </div>
      )}
    </div>
  )
}

export default App
