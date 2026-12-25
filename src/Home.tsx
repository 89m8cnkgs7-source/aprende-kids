import { useState } from 'react'

type World = { id: string; name: string; description: string; symbol: string; className: string; ready: boolean }
const worlds: World[] = [
  { id: 'ocean', name: 'Océanos', description: 'Explora la vida bajo el agua', symbol: '🐋', className: 'ocean', ready: true },
  { id: 'space', name: 'El espacio', description: 'Planetas, estrellas y más', symbol: '🪐', className: 'space', ready: false },
  { id: 'dinosaurs', name: 'Dinosaurios', description: 'Descubre gigantes del pasado', symbol: '🦕', className: 'dinosaurs', ready: false },
  { id: 'plants', name: 'Plantas', description: 'La vida que nos rodea', symbol: '🌿', className: 'plants', ready: false },
]
type Section = 'Inicio' | 'Explorar' | 'Mi tema' | 'Mi mapa' | 'Mi colección'
export default function Home({ onOcean }: { onOcean: () => void }) {
  const [section, setSection] = useState<Section>('Inicio')
  const [selected, setSelected] = useState('ocean')
  const [message, setMessage] = useState('Elige un lugar y descubre qué puedes explorar.')
  const [saved, setSaved] = useState(false)
  function openWorld(world: World) {
    setSelected(world.id)
    if (world.ready) onOcean()
    else setMessage(`${world.name} está en preparación. Por ahora puedes explorar el océano.`)
  }
  return <div className="home-shell">
    <header className="home-top"><div className="home-logo">APRENDE <strong>KIDS</strong><span>✦</span></div><div className="home-status" aria-label="Progreso"><span>🌱 Descubrimientos sin puntos</span><button type="button" onClick={() => setMessage('La primera versión no requiere cuenta ni datos personales.')}>Perfil</button></div></header>
    <div className="home-stage">
      <div className="home-welcome"><div className="explorer-portrait" aria-hidden="true">🧭</div><div className="home-bubble"><strong>¡Bienvenido a tu universo!</strong><p>¿Qué te gustaría descubrir hoy?</p></div></div>
      {section === 'Inicio' || section === 'Explorar' ? <section className="worlds-panel"><h1>Descubre tu próximo mundo</h1><p>Elige un lugar. Pronto podrás recorrer todo el universo.</p><div className="world-grid">{worlds.map(world => <article key={world.id} className={`world-card ${world.className} ${selected === world.id ? 'is-selected' : ''}`}><div className="world-art" aria-hidden="true">{world.symbol}</div><div className="world-info"><h2>{world.name}</h2><p>{world.description}</p><button type="button" onClick={() => openWorld(world)} aria-label={`${world.ready ? 'Explorar' : 'Consultar estado de'} ${world.name}`}>{world.ready ? 'Explorar →' : 'En preparación'}</button></div></article>)}</div></section> : <section className="worlds-panel info-panel"><h1>{section}</h1><p>{section === 'Mi colección' ? (saved ? 'Has guardado el océano para volver a explorarlo.' : 'Aquí podrás guardar los lugares que quieras visitar de nuevo.') : 'Esta sección está en desarrollo. No mostraremos funciones que todavía no existen.'}</p>{section === 'Mi colección' && <button type="button" onClick={() => setSaved(s => !s)}>{saved ? 'Quitar océano' : 'Guardar océano'}</button>}<button type="button" onClick={() => setSection('Inicio')}>Volver al inicio</button></section>}
    </div>
    <p className="home-message" aria-live="polite">{message}</p>
    <nav className="home-nav" aria-label="Navegación principal">{(['Inicio','Explorar','Mi tema','Mi mapa','Mi colección'] as Section[]).map((name,i) => <button type="button" key={name} className={section === name ? 'active' : ''} onClick={() => setSection(name)}><span aria-hidden="true">{['⌂','✧','▤','◇','▣'][i]}</span>{name}</button>)}</nav>
    <p className="home-disclaimer">Vista funcional preliminar: las ilustraciones definitivas y el avatar inteligente todavía están pendientes.</p>
  </div>
}
