import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/store';
import { setCharacters, deleteCharacter, toggleUserType } from '../store/charactersSlice';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { characters, userType } = useSelector((state: RootState) => state.app);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (characters.length === 0) {
      fetch('https://rickandmortyapi.com/api/character')
        .then(res => res.json())
        .then(data => {
          dispatch(setCharacters(data.results.slice(0, 20)));
        });
    }
  }, [dispatch, characters.length]);

  const filteredCharacters = characters.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: number) => {
    dispatch(deleteCharacter(id));
  };

  const handleEdit = (id: number) => {
    navigate(`/edit/${id}`);
  };

  return (
    <div>
      <h1>Rick and Morty Characters</h1>
      <button onClick={() => dispatch(toggleUserType())}>
        Switch to {userType === 'admin' ? 'User' : 'Admin'}
      </button>
      <p>Current user: {userType}</p>
      
      <input 
        type="text" 
        placeholder="Search by name..." 
        value={search} 
        onChange={(e) => setSearch(e.target.value)} 
      />
      
      {userType === 'admin' && (
        <button onClick={() => navigate('/create')}>Create Character</button>
      )}
      
      <div>
        {filteredCharacters.map(character => (
          <div key={character.id}>
            {character.image && <img src={character.image} alt={character.name} width="100" />}
            <h3>{character.name}</h3>
            <p>Status: {character.status}</p>
            <p>Species: {character.species}</p>
            {userType === 'admin' && (
              <>
                <button onClick={() => handleEdit(character.id)}>Edit</button>
                <button onClick={() => handleDelete(character.id)}>Delete</button>
              </>
            )}
            <hr />
          </div>
        ))}
      </div>
    </div>
  );
}
