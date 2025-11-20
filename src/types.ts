export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  image?: string;
}

export interface AppState {
  characters: Character[];
  userType: 'admin' | 'user';
}
