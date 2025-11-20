import { useDispatch } from 'react-redux';
import { addCharacter } from '../store/charactersSlice';
import { useNavigate } from 'react-router-dom';
import CharacterForm from '../components/CharacterForm';
import type { Character } from '../types';

export default function Create() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (character: Character) => {
    dispatch(addCharacter(character));
    navigate('/');
  };

  return (
    <div>
      <h1>Create Character</h1>
      <CharacterForm onSubmit={handleSubmit} onCancel={() => navigate('/')} />
    </div>
  );
}
