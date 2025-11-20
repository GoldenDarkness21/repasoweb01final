import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Character } from '../types';

interface AppState {
  characters: Character[];
  userType: 'admin' | 'user';
}

const initialState: AppState = {
  characters: [],
  userType: 'admin',
};

const charactersSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setCharacters: (state, action: PayloadAction<Character[]>) => {
      state.characters = action.payload.map(c => ({
        id: c.id,
        name: c.name,
        status: c.status,
        species: c.species,
        image: c.image
      }));
    },
    addCharacter: (state, action: PayloadAction<Character>) => {
      state.characters.push(action.payload);
    },
    updateCharacter: (state, action: PayloadAction<Character>) => {
      const index = state.characters.findIndex(c => c.id === action.payload.id);
      if (index !== -1) {
        state.characters[index] = {
          id: action.payload.id,
          name: action.payload.name,
          status: action.payload.status,
          species: action.payload.species,
          image: action.payload.image
        };
      }
    },
    deleteCharacter: (state, action: PayloadAction<number>) => {
      state.characters = state.characters.filter(c => c.id !== action.payload);
    },
    toggleUserType: (state) => {
      state.userType = state.userType === 'admin' ? 'user' : 'admin';
    },
  },
});

export const { setCharacters, addCharacter, updateCharacter, deleteCharacter, toggleUserType } = charactersSlice.actions;
export default charactersSlice.reducer;
