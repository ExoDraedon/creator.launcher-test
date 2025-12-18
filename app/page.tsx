"use client"

import { useState, useEffect, useRef } from "react"

export default function Launcher() {
  const [introState, setIntroState] = useState<"playing" | "transitioning" | "fading" | "done">("playing")
  const [showOptions, setShowOptions] = useState(false)
  const [cmdLines, setCmdLines] = useState<string[]>([])
  const cmdRef = useRef<HTMLDivElement>(null)

  // Config del launcher
  const config = {
  "name": "Mi Nuevo Launcher",
  "serverName": "Mi Servidor",
  "serverIp": null,
  "serverPort": 19132,
  "backgroundUrl": null,
  "introAnimation": "cmd-win10",
  "cmdConfig": {
    "textColor": "#cccccc",
    "customLines": [
      "Iniciando launcher...",
      "Conectando al servidor...",
      "¡Listo!"
    ],
    "typingSpeed": 100,
    "promptSymbol": ">",
    "backgroundColor": "#0c0c0c"
  },
  "effects": {
    "blur": false,
    "glow": false,
    "glowColor": "#3b82f6",
    "particles": false,
    "blurAmount": 4,
    "particleType": "dots",
    "particleColor": "#3b82f6",
    "particleCount": 20,
    "particleOpacity": 50
  },
  "uiConfig": {
    "layout": "center",
    "buttonStyle": "default",
    "menuPosition": "top",
    "customButtons": [],
    "showOptionsButton": false,
    "showSettingsButton": false
  },
  "playButton": {
    "x": 50,
    "y": 70,
    "width": 160,
    "height": 50
  },
  "customButtons": []
}

  // Verificar watermark
  useEffect(() => {
    const watermark = document.getElementById("exo-watermark")
    if (!watermark || !watermark.textContent?.includes("Exo Studios")) {
      document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;background:#0a0a0a;color:#ef4444;font-family:sans-serif;flex-direction:column;gap:16px;"><h1>Launcher Bloqueado</h1><p>Restaura la marca de agua "By Exo Studios" para continuar</p></div>'
    }
  }, [])

  // Animación de intro
  useEffect(() => {
    const animation = config.introAnimation
    let duration = 3000

    if (animation?.startsWith("cmd")) {
      // Animación CMD
      const lines = config.cmdConfig?.customLines || [
        "Microsoft Windows [Version 10.0.19045]",
        "(c) Microsoft Corporation. All rights reserved.",
        "",
        "C:\\Users\\Player> " + config.name + ".exe",
        "Initializing launcher...",
        "Loading assets...",
        "Connecting to " + config.serverName + "...",
        "Ready!",
      ]
      
      let lineIndex = 0
      const interval = setInterval(() => {
        if (lineIndex < lines.length) {
          setCmdLines(prev => [...prev, lines[lineIndex]])
          lineIndex++
          if (cmdRef.current) {
            cmdRef.current.scrollTop = cmdRef.current.scrollHeight
          }
        } else {
          clearInterval(interval)
        }
      }, config.cmdConfig?.typingSpeed || 300)

      duration = lines.length * (config.cmdConfig?.typingSpeed || 300) + 1000
    } else if (animation === "professional") {
      duration = 3500
    } else if (animation === "animated") {
      duration = 4000
    }

    // Transición suave
    const transitionTimer = setTimeout(() => {
      setIntroState("transitioning")
    }, duration - 800)

    const fadeTimer = setTimeout(() => {
      setIntroState("fading")
    }, duration)

    const doneTimer = setTimeout(() => {
      setIntroState("done")
    }, duration + 1000)

    return () => {
      clearTimeout(transitionTimer)
      clearTimeout(fadeTimer)
      clearTimeout(doneTimer)
    }
  }, [])

  // Generar partículas
  const particles = config.effects?.particles ? Array.from({ length: config.effects.particleCount || 30 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 8 + Math.random() * 12,
    size: 2 + Math.random() * 4,
  })) : []

  const launchGame = () => {
    const ip = config.serverIp || "localhost"
    const port = config.serverPort || 19132
    window.location.href = `minecraft://?addExternalServer=${encodeURIComponent(config.serverName)}|${ip}:${port}`
  }

  return (
    <>
      {/* Intro */}
      {introState !== "done" && (
        <div className={`intro-container ${introState === "transitioning" ? "transitioning" : ""} ${introState === "fading" ? "fade-out" : ""}`}>
          {config.introAnimation?.startsWith("cmd") && (
            <div className={`cmd-container ${config.introAnimation}`}>
              <div className="cmd-header">
                <span className="cmd-title">{config.introText?.title || "Command Prompt"}</span>
                <div className="cmd-buttons">
                  <span>─</span><span>□</span><span>×</span>
                </div>
              </div>
              <div className="cmd-body" ref={cmdRef}>
                {cmdLines.map((line, i) => (
                  <div key={i} className="cmd-line">{line}</div>
                ))}
                <span className="cmd-cursor" />
              </div>
            </div>
          )}

          {config.introAnimation === "professional" && (
            <div className="professional-intro">
              <h1 className="intro-title">{config.introText?.title || config.name}</h1>
              <p className="intro-subtitle">{config.introText?.subtitle || ""}</p>
              <div className="loading-bar"><div className="loading-fill" /></div>
              <p className="loading-text">{config.introText?.loadingText || "Cargando..."}</p>
            </div>
          )}

          {config.introAnimation === "animated" && (
            <div className="logo-intro">
              {config.customLogo && <img src={config.customLogo || "/placeholder.svg"} alt="Logo" className="intro-logo" />}
              <p className="intro-subtitle">{config.introText?.subtitle || ""}</p>
            </div>
          )}
        </div>
      )}

      {/* Launcher */}
      <div className={`launcher-container ${introState === "done" ? "launcher-ready" : "launcher-preparing"}`}>
        {/* Background */}
        <div 
          className="launcher-bg" 
          style={{ backgroundImage: config.backgroundUrl ? `url(${config.backgroundUrl})` : "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)" }}
        />

        {/* Particles */}
        {config.effects?.particles && (
          <div className="particles-container">
            {particles.map(p => (
              <div
                key={p.id}
                className="particle"
                style={{
                  left: `${p.left}%`,
                  width: p.size,
                  height: p.size,
                  background: config.effects?.particleColor || "#3b82f6",
                  animationDelay: `${p.delay}s`,
                  animationDuration: `${p.duration}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* Content */}
        <div className={`launcher-content ${config.uiConfig?.layout === "left" ? "layout-left" : ""} ${config.uiConfig?.layout === "sonic-style" ? "layout-sonic" : ""}`}>
          {config.uiConfig?.layout === "sonic-style" ? (
            <div className="sonic-menu">
              <h1 className="server-title">{config.serverName}</h1>
              <div className="sonic-buttons">
                <button className="sonic-button selected" onClick={launchGame}>
                  <span>JUGAR</span>
                </button>
                {config.customButtons?.map((btn: any, i: number) => (
                  <button key={i} className="sonic-button" onClick={() => eval(btn.action)}>
                    <span>{btn.label}</span>
                  </button>
                ))}
                <button className="sonic-button" onClick={() => setShowOptions(true)}>
                  <span>OPCIONES</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <h1 className="server-title">{config.serverName}</h1>
              <button
                className={`play-button ${config.effects?.glow ? "glow-effect" : ""}`}
                onClick={launchGame}
                style={{
                  width: config.playButton?.width || 200,
                  height: config.playButton?.height || 60,
                }}
              >
                JUGAR
              </button>
              <div className="button-row">
                {config.customButtons?.map((btn: any, i: number) => (
                  <button
                    key={i}
                    className="custom-button"
                    style={{
                      background: btn.backgroundColor || "#333",
                      color: btn.textColor || "#fff",
                      borderRadius: btn.borderRadius || 8,
                      fontSize: btn.fontSize || 14,
                      padding: btn.padding || "10px 20px",
                    }}
                    onClick={() => eval(btn.action)}
                  >
                    {btn.label}
                  </button>
                ))}
                {config.uiConfig?.showOptionsButton !== false && (
                  <button className="custom-button" onClick={() => setShowOptions(true)}>
                    Opciones
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        {/* Watermark - DO NOT REMOVE */}
        <div className="watermark" id="exo-watermark">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          <span>By Exo Studios</span>
        </div>
      </div>

      {/* Options Menu */}
      <div className={`options-overlay ${showOptions ? "visible" : ""}`}>
        <div className="options-content">
          <h2>Opciones</h2>
          <div className="option-item">
            <label>Efectos de partículas</label>
            <input type="checkbox" defaultChecked={config.effects?.particles} />
          </div>
          <div className="option-item">
            <label>Volumen de música</label>
            <input type="range" min="0" max="100" defaultValue="80" />
          </div>
          <div className="option-item">
            <label>Efectos de sonido</label>
            <input type="range" min="0" max="100" defaultValue="100" />
          </div>
          <button className="options-close" onClick={() => setShowOptions(false)}>
            Cerrar
          </button>
        </div>
      </div>
    </>
  )
}
