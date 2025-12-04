import type { Character } from "../types/rick-morty-types";

export async function fetchAllCharacters(): Promise<Character[]> {
  const res = await fetch("https://rickandmortyapi.com/api/character");
  const data = await res.json();
  return data.results as Character[];
}

export async function fetchCharacterByName(name: string): Promise<Character[]> {
  const res = await fetch(
    `https://rickandmortyapi.com/api/character/?name=${name}`
  );
  const data = await res.json();
  if (!data.results) {
    return [];
  }

  return data.results as Character[];
}

export async function fetchCharacterById(id: number): Promise<Character> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  const data = await res.json();

  return data as Character;
}
