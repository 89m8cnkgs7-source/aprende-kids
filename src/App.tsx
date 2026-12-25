import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

type Progress = { position: number; whaleSeen: boolean }
const STORAGE_KEY = 'aprende-kids-oceano-v2'
const clamp = (n: number) => Math.max(-6, Math.min(6, n))
function restore(): Progress {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    return { position: typeof data.position === 'number' && Number.isFinite(data.position) ? clamp(data.position) : 0, whaleSeen: data.whaleSeen === true }
  } catch { return { position: 0, whaleSeen: false } }
}
function Whale({ onDiscover, breathing }: { onDiscover: () => void; breathing: boolean }) {
  const ref = useRef<THREE.Group>(null)
  const tail = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (ref.current) {
      ref.current.position.y = breathing ? 1.25 + Math.sin(t * 0.65) * 0.12 : Math.sin(t * 0.65) * 0.22
      ref.current.rotation.z = Math.sin(t * 0.5) * 0.035
    }
    if (tail.current) tail.current.rotation.y = Math.sin(t * 2.5) * 0.27
  })
  return <group ref={ref} position={[2, 0, -2]} onClick={e => { e.stopPropagation(); onDiscover() }}>
    <mesh scale={[1.7, .72, .76]}><sphereGeometry args={[1, 32, 24]} /><meshStandardMaterial color="#7bbdd8" roughness={.56} /></mesh>
    <mesh position={[.6, -.4, .14]} scale={[.9, .24, .62]}><sphereGeometry args={[1, 24, 16]} /><meshStandardMaterial color="#c8e6e8" /></mesh>
    <group ref={tail} position={[-1.65, 0, 0]}><mesh rotation={[0, 0, -Math.PI / 2]}><coneGeometry args={[.48, 1.15, 3]} /><meshStandardMaterial color="#6aa7c6" /></mesh></group>
    <mesh position={[.15, -.35, .68]} rotation={[0, 0, -.4]} scale={[.75, .12, .34]}><sphereGeometry args={[1, 16, 12]} /><meshStandardMaterial color="#6aa7c6" /></mesh>
    <mesh position={[1.08, .18, .57]}><sphereGeometry args={[.095, 14, 14]} /><meshStandardMaterial color="#092c48" /></mesh>
    <mesh position={[1.1, .21, .64]}><sphereGeometry args={[.028, 10, 10]} /><meshBasicMaterial color="#ffffff" /></mesh>
    <mesh position={[.55, .68, 0]}><sphereGeometry args={[.16, 16, 12]} /><meshStandardMaterial color="#9fd7e6" /></mesh>
    {breathing && <mesh position={[.55, 1.22, 0]}><sphereGeometry args={[.15, 12, 12]} /><meshBasicMaterial color="#b8efff" transparent opacity={.58} /></mesh>}
  </group>
}
function Avatar({ position, speaking }: { position: number; speaking: boolean }) {
  const ref = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.elapsedTime
    ref.current.position.x = -2.5 + position * .035 + Math.sin(t * .45) * .12
    ref.current.position.y = -.55 + Math.sin(t * (speaking ? 2.4 : 1.1)) * .1
    ref.current.rotation.y = Math.sin(t * .6) * .13
  })
  return <group ref={ref} position={[-2.5, -.55, 1]}>
    <mesh position={[0, -.55, 0]}><capsuleGeometry args={[.3, .5, 5, 16]} /><meshStandardMaterial color="#ee8a5e" /></mesh>
    <mesh><sphereGeometry args={[.42, 24, 24]} /><meshStandardMaterial color="#ffd08d" /></mesh>
    <mesh position={[0, .34, -.06]} scale={[.5, .22, .4]}><sphereGeometry args={[1, 20, 12]} /><meshStandardMaterial color="#203d6c" /></mesh>
    <mesh position={[-.15, .07, .36]}><sphereGeometry args={[.065, 12, 12]} /><meshStandardMaterial color="#122b45" /></mesh>
    <mesh position={[.15, .07, .36]}><sphereGeometry args={[.065, 12, 12]} /><meshStandardMaterial color="#122b45" /></mesh>
    <mesh position={[.4, -.5, 0]} rotation={[0, 0, -.45]}><capsuleGeometry args={[.09, .3, 4, 10]} /><meshStandardMaterial color="#ffd08d" /></mesh>
  </group>
}
function Reef() {
  return <group>
    {Array.from({ length: 22 }, (_, i) => {
      const x = i * 1.4 - 14
      return <group key={i} position={[x, -2.12, -3.5 - (i % 3) * .8]}>
        <mesh rotation={[0, 0, (i % 5 - 2) * .14]}><coneGeometry args={[.14 + i % 3 * .06, .9 + i % 4 * .25, 7]} /><meshStandardMaterial color={i % 3 === 0 ? '#ff9d8d' : i % 3 === 1 ? '#2fd2b5' : '#7d8de2'} /></mesh>
        <mesh position={[.38, -.32, .1]}><dodecahedronGeometry args={[.2 + (i % 3) * .1]} /><meshStandardMaterial color={i % 2 ? '#a57c9f' : '#e5aa75'} roughness={.85} /></mesh>
      </group>
    })}
    {Array.from({ length: 14 }, (_, i) => <mesh key={'bubble' + i} position={[i * 1.7 - 11, (i % 5) * .65 - 1.5, -4 - (i % 3)]}><sphereGeometry args={[.045 + (i % 3) * .03, 10, 10]} /><meshStandardMaterial color="#b9f1ff" transparent opacity={.35} /></mesh>)}
  </group>
}
function Ocean({ position, onWhale, breathing, speaking }: { position: number; onWhale: () => void; breathing: boolean; speaking: boolean }) {
  return <Canvas camera={{ position: [0, 1, 9], fov: 52 }} dpr={[1, 1.5]} gl={{ antialias: true }}>
    <color attach="background" args={['#07345a']} /><fog attach="fog" args={['#07345a', 9, 28]} />
    <ambientLight intensity={1.4} /><hemisphereLight args={['#8de4ff', '#1a5274', 1.2]} />
    <directionalLight position={[4, 8, 5]} intensity={2.1} color="#b8f1ff" />
    <pointLight position={[-5, 2, 1]} intensity={16} distance={18} color="#3cbddd" />
    <group position={[-position, 0, 0]}>
      <mesh position={[0, -2.65, 0]}><boxGeometry args={[34, .45, 16]} /><meshStandardMaterial color="#baa98c" roughness={1} /></mesh>
      <Reef /><Whale onDiscover={onWhale} breathing={breathing} /><Avatar position={position} speaking={speaking} />
      {Array.from({ length: 6 }, (_, i) => <mesh key={i} position={[i * 4 - 11, -2.3, -6]} scale={[1.4, .7, .8]}><dodecahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#647f8a" roughness={1} /></mesh>)}
    </group>
  </Canvas>
}
function localAnswer(question: string): { text: string; suggest: boolean } {
  const q = question.trim().slice(0, 240).toLocaleLowerCase('es')
  if (/respir|aire|pulm[oó]n|superficie/.test(q)) return { text: 'Las ballenas son mamíferos. Respiran aire con pulmones y por eso necesitan subir a la superficie.', suggest: true }
  if (/pez|branquia/.test(q)) return { text: 'Muchos peces obtienen oxígeno del agua mediante branquias. Las ballenas respiran aire con pulmones.', suggest: false }
  if (/ballena/.test(q)) return { text: 'Las ballenas son mamíferos marinos. Viven en el agua, pero respiran aire.', suggest: false }
  return { text: 'Todavía no tengo una explicación revisada sobre esa pregunta. Podemos seguir observando la ballena.', suggest: false }
}
export default function App() {
  const [progress, setProgress] = useState<Progress>(restore)
  const [selected, setSelected] = useState(false)
  const [breathing, setBreathing] = useState(false)
  const [question, setQuestion] = useState('')
  const [message, setMessage] = useState('Puedes explorar a tu ritmo. Estoy aquí si necesitas ayuda.')
  const [suggestion, setSuggestion] = useState(false)
  useEffect(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)) } catch { /* El almacenamiento puede estar deshabilitado. */ } }, [progress])
  const move = (step: number) => setProgress(p => ({ ...p, position: clamp(p.position + step) }))
  useEffect(() => {
    function keydown(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.key === 'ArrowLeft') move(-1)
      if (e.key === 'ArrowRight') move(1)
    }
    window.addEventListener('keydown', keydown)
    return () => window.removeEventListener('keydown', keydown)
  }, [])
  function discover() {
    setSelected(true)
    setProgress(p => ({ ...p, whaleSeen: true }))
    setMessage('Encontraste una ballena. Puedes observarla, hacerla subir a respirar o preguntarme algo.')
    setSuggestion(false)
  }
  function ask(e: FormEvent) {
    e.preventDefault()
    if (!question.trim()) return
    const result = localAnswer(question)
    setMessage(result.text)
    setSuggestion(result.suggest)
    setQuestion('')
  }
  function reset() {
    try { localStorage.removeItem(STORAGE_KEY) } catch { /* sin almacenamiento */ }
    setProgress({ position: 0, whaleSeen: false }); setSelected(false); setBreathing(false); setSuggestion(false)
    setMessage('Puedes explorar a tu ritmo. Estoy aquí si necesitas ayuda.')
  }
  return <main>
    <header><strong>APRENDE KIDS</strong><span>Océano · Exploración libre</span></header>
    <section className="world" aria-label="Escenario submarino 3D"><Ocean position={progress.position} onWhale={discover} breathing={breathing} speaking={selected} /><div className="hint">Explora el océano y descubre la ballena</div></section>
    <nav aria-label="Controles de exploración"><button type="button" onClick={() => move(-1)}>← Retroceder</button><span>Posición {progress.position + 7} de 13</span><button type="button" onClick={() => move(1)}>Avanzar →</button></nav>
    <section className="assistant" aria-label="Acompañamiento"><div className="badge">✦ Acompañante</div><p aria-live="polite">{message}</p>
      <div className="input"><button type="button" onClick={discover}>Observar ballena</button>{selected && <button type="button" onClick={() => { setBreathing(b => !b); setMessage(breathing ? 'La ballena vuelve a nadar bajo el agua.' : 'La ballena sube hacia la superficie para respirar aire con sus pulmones.') }}>{breathing ? 'Volver a nadar' : 'Subir a respirar'}</button>}</div>
      {selected && <form onSubmit={ask}><label htmlFor="question">¿Qué quieres saber?</label><div className="input"><input id="question" value={question} onChange={e => setQuestion(e.target.value)} maxLength={240} placeholder="¿Por qué respira aire?" /><button type="submit">Preguntar</button></div></form>}
      {suggestion && <div className="suggest"><p>¿Quieres comparar cómo respira una ballena con un pez?</p><button type="button" onClick={() => { setMessage(localAnswer('branquias de pez').text); setSuggestion(false) }}>Sí, descubrir</button><button type="button" onClick={() => setSuggestion(false)}>No, seguir explorando</button></div>}
      <div className="bottom"><span>{progress.whaleSeen ? 'Ballena descubierta' : 'Explora sin prisa'}</span><button type="button" onClick={reset}>Borrar progreso</button></div>
    </section><footer>Prototipo visual y educativo local. Las respuestas están limitadas; aún no se ha integrado un AIC con IA real.</footer>
  </main>
}
