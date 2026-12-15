/** Units offered in the unit dropdown (articles and invoice items), in display order. */
export const UNITS = ['Stk.', 'kg', 'g', 'l', 'Fl.', 'Portion', 'Pers.', 'Std.', 'Pauschale'] as const

/** Maximum length of a unit string (same limit as the schemas). */
export const UNIT_MAX_LENGTH = 20

// Plurals of the listed units and of common custom ones, keyed in lower case. Abbreviations and words whose plural is
// the singular (Stück, Teller) are missing on purpose: they and unknown words print as entered.
const PLURALS: Record<string, string> = {
  portion: 'Portionen',
  pauschale: 'Pauschalen',
  flasche: 'Flaschen',
  kiste: 'Kisten',
  dose: 'Dosen',
  packung: 'Packungen',
  schale: 'Schalen',
  platte: 'Platten',
  stunde: 'Stunden',
  person: 'Personen',
  gutschein: 'Gutscheine',
  tag: 'Tage',
  nacht: 'Nächte',
  glas: 'Gläser',
  'menü': 'Menüs',
  karton: 'Kartons',
}

/** Plural of a unit ("Portion" -> "Portionen"); a lower-case first letter stays lower case. */
export function pluralUnit(unit: string): string {
  const plural = PLURALS[unit.toLowerCase()]
  if (!plural) return unit
  return unit[0] === unit[0].toLowerCase() ? plural[0].toLowerCase() + plural.slice(1) : plural
}

/** The unit as printed next to a quantity: singular for exactly one, plural otherwise (also 0,5 and 0). */
export function unitForQuantity(unit: string, quantity: number): string {
  return quantity === 1 ? unit : pluralUnit(unit)
}

/** Select value of the "Andere …" option; never submitted as a unit. */
export const OTHER_UNIT = '__other__'

export function isListedUnit(value: string): boolean {
  return (UNITS as readonly string[]).includes(value)
}

/** True when the stored value is a unit the list does not offer (e.g. "Gutschein"), so the custom text input is needed. */
export function isCustomUnit(value: string): boolean {
  return value !== '' && !isListedUnit(value)
}

/** The option the dropdown shows: '' (no unit), a listed unit, or "Andere …" while custom mode is on or the value is unlisted. */
export function selectValueFor(value: string, customMode: boolean): string {
  return customMode || isCustomUnit(value) ? OTHER_UNIT : value
}

/** What happens when the user picks an option: "Andere …" starts with empty custom text, anything else leaves custom mode. */
export function applySelection(selected: string): { value: string; customMode: boolean } {
  return selected === OTHER_UNIT ? { value: '', customMode: true } : { value: selected, customMode: false }
}
