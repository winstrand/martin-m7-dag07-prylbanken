// Steg 1 · En egen hook: en funktion som börjar med "use" och som får använda andra hooks.
// useLocalStorage fungerar som useState, men värdet sparas i webbläsaren och finns kvar efter omladdning.
// UPPGIFT:
//   - const [varde, setVarde] = useState<T>(() => { ... });
//       funktionen i useState körs bara en gång. Läs localStorage.getItem(nyckel):
//       null → returnera startvarde, annars JSON.parse(sparat) as T. Lägg allt i try/catch och returnera startvarde vid fel.
//   - useEffect(() => { localStorage.setItem(nyckel, JSON.stringify(varde)); }, [nyckel, varde]);
//   - return [varde, setVarde];
import { useEffect, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'

export function useLocalStorage<T>(
  nyckel: string,
  startvarde: T
): [T, Dispatch<SetStateAction<T>>] {
  const [varde, setVarde] = useState<T>(() => {
    try {
      const sparad = localStorage.getItem(nyckel)
      return sparad ? (JSON.parse(sparad) as T) : startvarde
    } catch {
      return startvarde
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(nyckel, JSON.stringify(varde))
    } catch {
      // Ignorera fel vid lagring
    }
  }, [nyckel, varde])

  return [varde, setVarde]
}
