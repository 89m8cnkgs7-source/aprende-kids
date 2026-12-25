import { useState } from 'react'
import Home from './Home'
import Ocean from './App'
import './home.css'
export default function Shell() {
  const [screen, setScreen] = useState<'home' | 'ocean'>('home')
  return screen === 'home' ? <Home onOcean={() => setScreen('ocean')} /> : <><button type="button" className="return-home" onClick={() => setScreen('home')}>← Volver al universo</button><Ocean /></>
}
