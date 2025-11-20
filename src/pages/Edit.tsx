import { useDispatch, useSelector } from 'react-redux';
import { updateCharacter } from '../store/charactersSlice';
import { useNavigate, useParams } from 'react-router-dom';
import CharacterForm from '../components/CharacterForm';
import type { Character } from '../types';
import type { RootState } from '../store/store';

export default function Edit() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const character = useSelector((state: RootState) => 
    state.app.characters.find(c => c.id === Number(id))
  );

  if (!character) {
    return <div>Character not found</div>;
  }

  const handleSubmit = (updatedCharacter: Character) => {
    dispatch(updateCharacter(updatedCharacter));
    navigate('/');
  };

  return (
    <div>
      <h1>Edit Character</h1>
      <CharacterForm 
        initialData={character} 
        onSubmit={handleSubmit} 
        onCancel={() => navigate('/')} 
      />
    </div>
  );
}
