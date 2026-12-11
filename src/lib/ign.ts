export type RoleId = 'Tank' | 'Fighter' | 'Assassin' | 'Mage' | 'Marksman' | 'Support' | 'Jungler' | 'Flex'
export type StyleId = 'clean' | 'stylized' | 'mlbb' | 'carry'

export interface RoleData {
  id: RoleId
  tag: string
  desc: string
  words: string[]
}

export const ROLE_WORDS: Record<RoleId, string[]> = {
  Tank: ['Bastion', 'Bulwark', 'IronWall', 'Aegis', 'Fortress', 'Stone', 'Guardian', 'Rampart', 'Titan', 'Warden'],
  Fighter: ['Brawler', 'Warlord', 'Blade', 'Fury', 'Bruiser', 'Clash', 'IronFist', 'Duelist', 'Rage', 'Vanguard'],
  Assassin: ['Shadow', 'Venom', 'Silent', 'Night', 'Phantom', 'Sting', 'SilentKill', 'Dusk', 'Reaper', 'Ghost'],
  Mage: ['Arcane', 'Hex', 'Nova', 'Ember', 'Frost', 'Void', 'Oracle', 'Rune', 'Sorcery', 'Lunar'],
  Marksman: ['Deadeye', 'Sniper', 'Hawk', 'Longshot', 'Bullseye', 'Falcon', 'Trigger', 'Marksman', 'Pierce', 'Viper'],
  Support: ['Guardian', 'Beacon', 'Haven', 'Serene', 'Mender', 'Oasis', 'Lantern', 'Keeper', 'Grace', 'Anchor'],
  Jungler: ['Hunter', 'Tracker', 'Pathfinder', 'Prowler', 'Raider', 'Stalker', 'Trail', 'Nomad', 'Wild', 'Predator'],
  Flex: ['Flex', 'Wildcard', 'Adapt', 'Chameleon', 'Versa', 'Shift', 'Nomad', 'AllStar', 'Multi', 'Hybrid'],
}

export const OPENERS = ['Kage', 'NoCap', 'Silent', 'Dark', 'Lunar', 'Neon', 'Crimson', 'Void', 'Pixel', 'Zero', 'Echo', 'Rogue']
export const ENDINGS = ['', 'X', '99', '07', '11', 'Z', 'TV', 'GG', 'OP', 'Prime', 'Pro']
export const CARRY = ['JustCarry', 'NoCap', 'CarryMode', 'MVP', 'Clutch', 'SoloCarry', 'GameOver', 'Diff', 'TopDiff', 'CarryDiff']

const STYLIZED_VARIANTS = [
  (c: string) => `xX_${c}_Xx`,
  (c: string) => `${c}ツ`,
  (c: string) => `ㅤ${c}ㅤ`,
  (c: string) => `${c}・゜`,
  (c: string) => `•${c}•`,
  (c: string) => `_${c}_`,
  (c: string) => `${c}✦`,
]

const MLBB_VARIANTS = [
  (c: string) => `꧁${c}꧂`,
  (c: string) => `•${c}•`,
  (c: string) => `乂${c}乂`,
  (c: string) => `—${c}—`,
  (c: string) => `『${c}』`,
  (c: string) => `★${c}★`,
]

const CARRY_VARIANTS = [
  (c: string) => c,
  (c: string) => c,
  (c: string) => `${c}GG`,
  (c: string) => `NoCap${c}`,
]

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function makeName(role: RoleId, base: string, style: StyleId): string {
  const rnd = Math.random
  const roleWords = ROLE_WORDS[role]
  const cleanBase = base.trim().replace(/[^A-Za-z0-9]/g, '')
  const baseWord = cleanBase ? cleanBase.charAt(0).toUpperCase() + cleanBase.slice(1) : pick(OPENERS)
  const roleWord = pick(roleWords)
  const ending = pick(ENDINGS)

  let core = ''
  const pattern = Math.floor(rnd() * 5)
  if (style === 'carry') {
    const carryWord = pick(CARRY)
    if (pattern === 0) core = `${baseWord}${carryWord}`
    else if (pattern === 1) core = `${carryWord}${roleWord}`
    else if (pattern === 2) core = `${baseWord}${roleWord}${carryWord}`
    else if (pattern === 3) core = `${roleWord}${carryWord}`
    else core = `NoCap${baseWord}${roleWord}`
  } else if (pattern === 0) core = `${baseWord}${roleWord}`
  else if (pattern === 1) core = `${roleWord}${baseWord}`
  else if (pattern === 2) core = `${baseWord}${roleWord}${ending}`
  else if (pattern === 3) core = `${pick(OPENERS)}${roleWord}`
  else core = `${baseWord}${pick(roleWords)}${ending}`

  // Collapse tripled letters from word joins (e.g. "IronWallLunar" is fine, "FooBar" -> "FoBar")
  core = core.replace(/(.)\1{2,}/g, '$1$1')

  if (style === 'clean') return core
  if (style === 'stylized') return pick(STYLIZED_VARIANTS)(core)
  if (style === 'mlbb') return pick(MLBB_VARIANTS)(core)
  return pick(CARRY_VARIANTS)(core)
}

export function generateNames(role: RoleId, base: string, style: StyleId, count = 8): string[] {
  const unique = new Set<string>()
  let guard = 0
  while (unique.size < count && guard < count * 20) {
    unique.add(makeName(role, base, style))
    guard++
  }
  return Array.from(unique).slice(0, count)
}

export function copyText(text: string, onDone: () => void) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(onDone).catch(() => fallbackCopy(text, onDone))
    return
  }
  fallbackCopy(text, onDone)
}

function fallbackCopy(text: string, onDone: () => void) {
  const ta = document.createElement('textarea')
  ta.value = text
  ta.style.position = 'fixed'
  ta.style.opacity = '0'
  document.body.appendChild(ta)
  ta.select()
  try {
    document.execCommand('copy')
  } catch {
    /* ignore */
  }
  document.body.removeChild(ta)
  onDone()
}
