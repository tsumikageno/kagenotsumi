import { Shield, Swords, Zap, Sparkles, Crosshair, HeartHandshake, Compass, Shuffle } from 'lucide-react'
import type { RoleId, StyleId } from '../lib/ign'

export const ROLES: { id: RoleId; tag: string; desc: string; icon: React.ReactNode }[] = [
  { id: 'Tank', tag: 'FRONTLINE', desc: 'Holds the line. Soaks damage, starts fights.', icon: <Shield size={20} /> },
  { id: 'Fighter', tag: 'BRUISER', desc: 'In the mix. Trades, duels, and never backs down.', icon: <Swords size={20} /> },
  { id: 'Assassin', tag: 'SHADOW', desc: 'Quiet entry. One opening is all it takes.', icon: <Zap size={20} /> },
  { id: 'Mage', tag: 'BURST', desc: 'Controls space. Big damage from a safe distance.', icon: <Sparkles size={20} /> },
  { id: 'Marksman', tag: 'LATE GAME', desc: 'Patient aim. Scales hard and closes games.', icon: <Crosshair size={20} /> },
  { id: 'Support', tag: 'ROAM', desc: 'Vision, timing, and saves no one sees coming.', icon: <HeartHandshake size={20} /> },
  { id: 'Jungler', tag: 'TEMPO', desc: 'Reads the map. Ganks, steals, sets the pace.', icon: <Compass size={20} /> },
  { id: 'Flex', tag: 'ALL-ROUNDER', desc: 'Fills any lane. Adapts to whatever the team needs.', icon: <Shuffle size={20} /> },
]

export const STYLES: { id: StyleId; name: string; hint: string }[] = [
  { id: 'clean', name: 'Clean', hint: 'KageNoTsumi' },
  { id: 'stylized', name: 'Stylized', hint: 'xX_Kage_Xx' },
  { id: 'mlbb', name: 'MLBB-style', hint: '꧁Kage꧂' },
  { id: 'carry', name: 'Carry Mode', hint: 'NoCapJustCarry' },
]
