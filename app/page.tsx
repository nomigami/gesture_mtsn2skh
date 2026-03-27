"use client"
import { useState } from "react"

declare global {
  interface Window {
    SpeechRecognition: any
    webkitSpeechRecognition: any
  }
}

export default function Home() {
  const [mode, setMode] = useState("")
  const [img, setImg] = useState("")
  const [text, setText] = useState("")
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)

  // 🔥 DATASET
  const dataset: any = {
    kamu: ["K", "A", "M", "U"],
    apa: ["A", "P", "A (2)"],
    hai: ["H", "A", "I"],
    lagi: ["L", "A", "G", "I"]
  }

  // 🔥 PLAY GESTURE (SMOOTH ANIMATION)
  const playGesture = async (kalimat: string) => {
    setLoading(true)
    const kataArray = kalimat.toLowerCase().split(" ")

    for (let k = 0; k < kataArray.length; k++) {
      const kata = kataArray[k]
      const huruf = dataset[kata]

      if (!huruf) continue

      for (let i = 0; i < huruf.length; i++) {
        setImg(`/dataset/kata/${kata}/${huruf[i]}.jpg`)
        await new Promise(r => setTimeout(r, 500))
      }

      await new Promise(r => setTimeout(r, 400))
    }

    setLoading(false)

    setTimeout(() => {
      setImg("")
      setText("")
    }, 1200)
  }

  // 🔥 VOICE
  const startVoice = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    const recognition = new SpeechRecognition()
    recognition.lang = "id-ID"
    recognition.start()

    recognition.onresult = async (event: any) => {
      const hasil = event.results[0][0].transcript.toLowerCase()
      setText(hasil)
      playGesture(hasil)
    }
  }

  return (
    <div style={bgStyle}>
      <div style={overlayStyle}>

        {/* CARD */}
        <div style={cardStyle}>

          <img
            src="/logo.jpeg"
            style={{
              width: "30%",
              maxWidth: "120px"
            }}
          />

          {/* TITLE */}
          <h1 style={{ fontSize: "clamp(18px, 4vw, 24px)", marginTop: "10px" }}>
            Text & Voice to Gesture
          </h1>

          <p style={{ opacity: 0.7 }}>
            MTSN 2 Sukoharjo
          </p>

          {/* MODE */}
          {!mode && (
            <div style={{ marginTop: "20px" }}>
              <button onClick={() => setMode("text")} style={btnStyle}>
                ✍️ Text Mode
              </button>

              <button onClick={() => setMode("voice")} style={btnStyle}>
                🎤 Voice Mode
              </button>
            </div>
          )}

          {/* TEXT MODE */}
          {mode === "text" && (
            <div style={{ marginTop: "20px" }}>
              <input
                placeholder="Ketik kata / kalimat..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                style={inputStyle}
              />

              <button
                onClick={() => {
                  setText(input)
                  playGesture(input)
                }}
                style={btnStyle}
              >
                Translate
              </button>
            </div>
          )}

          {/* VOICE MODE */}
          {mode === "voice" && (
            <button onClick={startVoice} style={btnStyle}>
              🎤 Mulai Bicara
            </button>
          )}

          {/* TEXT */}
          <p style={{ marginTop: "15px" }}>{text}</p>

          {/* LOADING */}
          {loading && <p style={{ opacity: 0.6 }}>Menerjemahkan...</p>}

          {/* IMAGE */}
          {img && (
            <img
              key={img}
              src={img}
              style={{
                ...imageStyle,
                width: "70%",
                maxWidth: "250px"
              }}
            />
          )}

        </div>
      </div>
    </div>
  )
}

// 🔥 BACKGROUND
const bgStyle = {
  minHeight: "100vh",
  backgroundImage: "url('/bg.jpeg')",
  backgroundSize: "100% 100%",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center"
}

// 🔥 OVERLAY
const overlayStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "rgba(0,0,0,0.6)",
  padding: "15px"
}

// 🔥 CARD (GLASS UI)
const cardStyle = {
  backdropFilter: "blur(15px)",
  background: "rgba(255,255,255,0.08)",
  padding: "clamp(20px, 5vw, 30px)",
  borderRadius: "20px",
  textAlign: "center" as const,
  color: "white",
  width: "90%",
  maxWidth: "400px",
  boxShadow: "0 0 30px rgba(0,0,0,0.5)"
}

// 🔥 BUTTON
const btnStyle = {
  margin: "8px",
  padding: "12px",
  background: "#38bdf8",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  color: "black",
  fontWeight: "bold",
  width: "100%",
  maxWidth: "260px"
}

// 🔥 INPUT
const inputStyle = {
  padding: "10px",
  borderRadius: "10px",
  border: "none",
  marginBottom: "10px",
  width: "100%"
}

// 🔥 IMAGE ANIMATION
const imageStyle = {
  marginTop: "15px",
  borderRadius: "15px",
  boxShadow: "0 0 20px #38bdf8",
  transition: "all 0.4s ease",
  animation: "fadeZoom 0.5s ease"
}

