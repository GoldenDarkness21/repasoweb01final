# 📘 Guía Completa - Preparatorio Checkpoint Final
## Aplicación de Gestión de Personajes Rick and Morty

---

## 📋 Tabla de Contenidos
1. [Configuración Inicial del Proyecto](#1-configuración-inicial-del-proyecto)
2. [Instalación de Dependencias](#2-instalación-de-dependencias)
3. [Estructura de Archivos](#3-estructura-de-archivos)
4. [Paso 1: Crear Tipos TypeScript](#paso-1-crear-tipos-typescript)
5. [Paso 2: Configurar Redux Store](#paso-2-configurar-redux-store)
6. [Paso 3: Crear Componentes](#paso-3-crear-componentes)
7. [Paso 4: Crear Páginas](#paso-4-crear-páginas)
8. [Paso 5: Configurar Rutas](#paso-5-configurar-rutas)
9. [Verificación Final](#verificación-final)

---

## 1. Configuración Inicial del Proyecto

### Crear proyecto con Vite
```bash
npm create vite@latest nombre-proyecto -- --template react-ts
cd nombre-proyecto
```

---

## 2. Instalación de Dependencias

### Instalar las dependencias necesarias
```bash
npm install
npm install @reduxjs/toolkit react-redux react-router-dom
npm install --save-dev @types/react-redux
```

**¿Qué instalamos?**
- `@reduxjs/toolkit`: Para manejar el estado global (Redux moderno)
- `react-redux`: Para conectar React con Redux
- `react-router-dom`: Para navegación entre páginas
- `@types/react-redux`: Tipos de TypeScript para React Redux

---

## 3. Estructura de Archivos

Tu proyecto debe tener esta estructura:

```
src/
├── components/
│   └── CharacterForm.tsx       # Formulario reutilizable
├── pages/
│   ├── Home.tsx                # Página principal
│   ├── Create.tsx              # Página de crear
│   └── Edit.tsx                # Página de editar
├── store/
│   ├── store.ts                # Configuración del store
│   └── charactersSlice.ts      # Slice de Redux
├── types.ts                     # Interfaces TypeScript
├── App.tsx                      # Componente principal con rutas
└── main.tsx                     # Punto de entrada
```

---

## PASO 1: Crear Tipos TypeScript

### Archivo: `src/types.ts`

```typescript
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
```

**Explicación:**
- `Character`: Define la estructura de un personaje
- `id`: Identificador único
- `name`, `status`, `species`: Datos del personaje
- `image`: URL de la imagen (opcional)
- `AppState`: Estado global de la aplicación
- `userType`: Tipo de usuario ('admin' o 'user')

---

## PASO 2: Configurar Redux Store

### 2.1 Archivo: `src/store/charactersSlice.ts`

```typescript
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
```

**Explicación de los Reducers:**
- `setCharacters`: Carga los personajes iniciales de la API
- `addCharacter`: Agrega un nuevo personaje local
- `updateCharacter`: Actualiza un personaje existente
- `deleteCharacter`: Elimina un personaje
- `toggleUserType`: Cambia entre 'admin' y 'user'

**Nota importante sobre imports:**
- Usa `import { createSlice }` para importar funciones
- Usa `import type { PayloadAction }` para importar tipos
- Esto evita errores con `verbatimModuleSyntax` de TypeScript

### 2.2 Archivo: `src/store/store.ts`

```typescript
import { configureStore } from '@reduxjs/toolkit';
import charactersReducer from './charactersSlice';

export const store = configureStore({
  reducer: {
    app: charactersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

**Explicación:**
- `configureStore`: Crea el store de Redux
- `RootState`: Tipo del estado completo (para useSelector)
- `AppDispatch`: Tipo del dispatch (para useDispatch)

---

## PASO 3: Crear Componentes

### Archivo: `src/components/CharacterForm.tsx`

```typescript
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
```

**Explicación:**
- Formulario reutilizable para crear y editar
- `initialData`: Si tiene datos, los precarga (modo edición)
- `useState`: Maneja el estado local de cada campo
- `handleSubmit`: Previene el comportamiento por defecto y llama a `onSubmit`
- Si no hay `initialData.id`, genera uno con `Date.now()`

---

## PASO 4: Crear Páginas

### 4.1 Archivo: `src/pages/Home.tsx`

```typescript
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
```

**Explicación detallada:**

**Hooks usados:**
- `useDispatch()`: Para despachar acciones a Redux
- `useSelector()`: Para leer el estado de Redux
- `useNavigate()`: Para navegar entre rutas
- `useState()`: Para el estado local del buscador
- `useEffect()`: Para hacer el fetch de la API

**useEffect importante:**
```typescript
useEffect(() => {
  if (characters.length === 0) {
    // Solo hace fetch si no hay personajes
  }
}, [dispatch, characters.length]);
```
- **¿Por qué?** Sin el `if`, cada vez que vuelves al Home se vuelve a cargar la API y pierdes los cambios
- Solo hace fetch la primera vez cuando el array está vacío

**Búsqueda:**
```typescript
const filteredCharacters = characters.filter(c => 
  c.name.toLowerCase().includes(search.toLowerCase())
);
```
- Filtra personajes por nombre
- `toLowerCase()` para búsqueda case-insensitive

**Control de acceso:**
```typescript
{userType === 'admin' && (
  <button>Create Character</button>
)}
```
- Solo muestra botones si el usuario es admin

### 4.2 Archivo: `src/pages/Create.tsx`

```typescript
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
```

**Explicación:**
- Usa `CharacterForm` sin `initialData` (modo crear)
- `handleSubmit`: Despacha `addCharacter` y navega al Home
- `onCancel`: Regresa al Home sin guardar

### 4.3 Archivo: `src/pages/Edit.tsx`

```typescript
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
```

**Explicación:**
- `useParams()`: Obtiene el `id` de la URL (`/edit/123`)
- `useSelector`: Busca el personaje con ese id en Redux
- Pasa `initialData={character}` al formulario (modo editar)
- Si no encuentra el personaje, muestra "Character not found"

---

## PASO 5: Configurar Rutas

### 5.1 Archivo: `src/App.tsx`

```typescript
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Create from './pages/Create';
import Edit from './pages/Edit';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/edit/:id" element={<Edit />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
```

**Explicación:**
- `BrowserRouter`: Habilita el enrutamiento
- `Routes`: Contenedor de rutas
- `Route`: Define cada ruta
- `/edit/:id`: `:id` es un parámetro dinámico

### 5.2 Archivo: `src/main.tsx`

```typescript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './store/store'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
```

**Explicación:**
- `Provider`: Hace que el store de Redux esté disponible en toda la app
- Envuelve `<App />` con `<Provider store={store}>`

---

## 🎯 Verificación Final

### Checklist de requisitos cumplidos:

✅ **Hooks obligatorios:**
- `useEffect` - En Home.tsx para fetch de API
- `useState` - En Home.tsx (búsqueda) y CharacterForm.tsx (campos)
- `useDispatch` - En todas las páginas
- `useSelector` - En Home.tsx y Edit.tsx

✅ **Redux:**
- Estado global maneja personajes y userType
- @reduxjs/toolkit configurado
- Slice con reducers para todas las acciones

✅ **Router:**
- `/` → Lista de personajes
- `/create` → Crear personaje
- `/edit/:id` → Editar personaje

✅ **Formulario reutilizable:**
- CharacterForm.tsx usado en Create y Edit

✅ **CRUD completo:**
- Create: addCharacter
- Read: useSelector
- Update: updateCharacter
- Delete: deleteCharacter

✅ **Búsqueda:**
- Campo de búsqueda en Home
- Filter por nombre

✅ **Control de acceso:**
- Estado userType en Redux
- Botón para cambiar entre admin/user
- Renderizado condicional según userType

✅ **API:**
- Fetch a Rick and Morty API
- Solo primeros 20 personajes

---

## 🚀 Ejecutar el Proyecto

```bash
npm run dev
```

Abre http://localhost:5173

---

## 📝 Conceptos Clave para el Examen

### 1. ¿Por qué usar Redux?
Para manejar estado global compartido entre componentes sin prop drilling.

### 2. ¿Qué es un Slice?
Un Slice es una porción del estado con sus reducers. Usamos `createSlice` de Redux Toolkit.

### 3. ¿Cuándo usar useState vs Redux?
- `useState`: Estado local de un componente (ej: campo de búsqueda)
- Redux: Estado compartido entre múltiples componentes (ej: lista de personajes)

### 4. ¿Por qué el useEffect con condición?
```typescript
if (characters.length === 0) {
  // fetch
}
```
Sin esto, cada vez que vuelves a Home se recarga la API y pierdes los cambios.

### 5. ¿Cómo funciona el formulario reutilizable?
- Sin `initialData` → Modo crear (campos vacíos)
- Con `initialData` → Modo editar (campos prellenados)

### 6. ¿Cómo funciona el parámetro de ruta?
- Ruta: `/edit/:id`
- useParams: `const { id } = useParams()`
- Obtiene el id de la URL

### 7. Flujo completo de una edición:
1. Usuario hace clic en "Edit"
2. `navigate(\`/edit/\${id}\`)` navega a la ruta
3. Edit.tsx obtiene el `id` con useParams
4. Busca el personaje en Redux con useSelector
5. Pasa los datos a CharacterForm
6. Usuario edita y guarda
7. Despacha updateCharacter
8. Navega de vuelta a Home

---

## 🔧 Errores Comunes y Soluciones

### Error: "does not provide an export"
**Causa:** Importación incorrecta de tipos
**Solución:** Usa `import type { NombreTipo }` para tipos

### Error: Cambios no se guardan
**Causa:** useEffect sin condición recarga la API
**Solución:** Agrega `if (characters.length === 0)`

### Error: Character not found
**Causa:** El id de la URL no coincide con ningún personaje
**Solución:** Verifica que el id sea correcto y el personaje exista

---

## 📚 Recursos Adicionales

- Redux Toolkit Docs: https://redux-toolkit.js.org/
- React Router Docs: https://reactrouter.com/
- Rick and Morty API: https://rickandmortyapi.com/
- TypeScript Handbook: https://www.typescriptlang.org/docs/

---

## 🎓 Tips para el Examen

1. **Siempre usa import type para tipos:** `import type { Character }`
2. **Recuerda el Provider en main.tsx:** Sin esto Redux no funciona
3. **useEffect con dependencias correctas:** No olvides el array de dependencias
4. **Renderizado condicional:** Usa `&&` para mostrar elementos según condiciones
5. **No uses estado local para datos globales:** Si varios componentes lo necesitan, usa Redux
6. **Previene el submit por defecto:** `e.preventDefault()` en formularios
7. **Usa navegación programática:** `navigate('/')` en lugar de `<a href>`

---

¡Éxito en tu examen! 🚀
