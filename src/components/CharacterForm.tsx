import { useState } from 'react';
import type { Character } from '../types';

interface CharacterFormProps {
  initialData?: Character;
  onSubmit: (character: Character) => void;
  onCancel: () => void;
}

export default function CharacterForm({ initialData, onSubmit, onCancel }: CharacterFormProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [status, setStatus] = useState(initialData?.status || '');
  const [species, setSpecies] = useState(initialData?.species || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      id: initialData?.id || Date.now(),
      name,
      status,
      species,
      image: initialData?.image,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name: </label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div>
        <label>Status: </label>
        <input type="text" value={status} onChange={(e) => setStatus(e.target.value)} required />
      </div>
      <div>
        <label>Species: </label>
        <input type="text" value={species} onChange={(e) => setSpecies(e.target.value)} required />
      </div>
      <button type="submit">Save</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}
