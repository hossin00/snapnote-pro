import { useState } from 'react'
import SplashScreen from './components/SplashScreen'
import Onboarding from './components/Onboarding'
import App from './App'

const DONE_KEY = 'snapnote-pro_onboarded_v1'
type Phase = 'splash' | 'onboard' | 'app'

export default function AppWrapper() {
  const [phase, setPhase] = useState<Phase>('splash')
  const features = ["Attach photos to notes", "Organize with tags and folders", "Offline-first storage", "Export notes as PDF"]
  return (
    <>
      {phase === 'splash' && <SplashScreen onDone={()=>setPhase(localStorage.getItem(DONE_KEY)?'app':'onboard')} color1="#f59e0b" color2="#d97706" emoji="📸" name="SnapNote Pro" tagline="Visual note-taking with photo attachments"/>}
      {phase === 'onboard' && <Onboarding onDone={()=>{localStorage.setItem(DONE_KEY,'1');setPhase('app')}} color1="#f59e0b" emoji="📸" name="SnapNote Pro" features={features}/>}
      {phase === 'app' && <App/>}
    </>
  )
}