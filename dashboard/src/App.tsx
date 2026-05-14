import { useState } from 'react'
import './App.css'

type Chart = {
  id: string
  label: string
  file: string
  icon: string
  description: string
  color: string
}

const charts: Chart[] = [
  {
    id: 'scatter',
    label: 'Dispersión Polar',
    file: '/charts/polar_scatter.html',
    icon: '✦',
    description: 'Distribución de puntos individuales por dirección y fuerza del viento',
    color: '#a78bfa',
  },
  {
    id: 'line',
    label: 'Líneas Polares',
    file: '/charts/polar_line.html',
    icon: '◎',
    description: 'Tendencias continuas de la intensidad del viento por dirección',
    color: '#34d399',
  },
  {
    id: 'bar',
    label: 'Rosa de los Vientos',
    file: '/charts/polar_bar.html',
    icon: '◈',
    description: 'Frecuencia y fuerza del viento en cada dirección cardinal',
    color: '#f472b6',
  },
]

export default function App() {
  const [active, setActive] = useState<Chart>(charts[0])
  const [loading, setLoading] = useState(true)

  const selectChart = (chart: Chart) => {
    if (chart.id === active.id) return
    setLoading(true)
    setActive(chart)
  }

  return (
    <div className="app">
      {/* HEADER */}
      <header className="header">
        <div className="header-left">
          <div className="logo-badge">
            <span className="logo-icon">🌐</span>
          </div>
          <div>
            <h1 className="site-title">Gráficos Polares · Plotly Express</h1>
            <p className="site-subtitle">Análisis y Visualización de Datos · Universidad de Colima</p>
          </div>
        </div>

        <div className="authors">
          <div className="author-chip">
            <span className="author-avatar">AC</span>
            <span>Alberto Chávez Rangel</span>
          </div>
          <div className="author-chip">
            <span className="author-avatar">LC</span>
            <span>Leonardo de Jesús Carrillo Bivián</span>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="main">
        {/* Selector */}
        <section className="selector-section">
          <p className="selector-label">Selecciona una visualización</p>
          <div className="chart-buttons">
            {charts.map((chart) => (
              <button
                key={chart.id}
                className={`chart-btn ${active.id === chart.id ? 'active' : ''}`}
                style={{ '--accent': chart.color } as React.CSSProperties}
                onClick={() => selectChart(chart)}
              >
                <span className="btn-icon">{chart.icon}</span>
                <span className="btn-content">
                  <span className="btn-label">{chart.label}</span>
                  <span className="btn-desc">{chart.description}</span>
                </span>
                {active.id === chart.id && <span className="btn-active-dot" />}
              </button>
            ))}
          </div>
        </section>

        {/* Visor */}
        <section className="viewer-section">
          <div
            className="viewer-card"
            style={{ '--accent': active.color } as React.CSSProperties}
          >
            <div className="viewer-header">
              <span className="viewer-icon">{active.icon}</span>
              <h2 className="viewer-title">{active.label}</h2>
              <span className="viewer-badge">Interactivo</span>
            </div>
            <div className="iframe-wrapper">
              {loading && (
                <div className="iframe-loading">
                  <div className="spinner" />
                  <p>Cargando gráfica…</p>
                </div>
              )}
              <iframe
                key={active.id}
                src={active.file}
                title={active.label}
                className="chart-iframe"
                onLoad={() => setLoading(false)}
                allowFullScreen
              />
            </div>
          </div>
        </section>

        {/* Info */}
        <section className="info-strip">
          <div className="info-card">
            <span>📊</span>
            <span>Dataset: <strong>Wind (Plotly)</strong></span>
          </div>
          <div className="info-card">
            <span>📌</span>
            <span>128 registros · 16 direcciones cardinales</span>
          </div>
          <div className="info-card">
            <span>🎓</span>
            <span>Maestro: <strong>Verduzco Ramírez Jesús Alberto</strong></span>
          </div>
        </section>
      </main>
    </div>
  )
}
