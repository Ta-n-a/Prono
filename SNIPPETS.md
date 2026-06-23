# 📚 Code Snippets & Patterns

Collection de snippets pour accélérer le développement.

## Backend Patterns

### Créer une nouvelle route
```typescript
import { Router } from 'express';
import { query } from '../db/client';
import { v4 as uuidv4 } from 'uuid';
import Joi from 'joi';

export const newRouter = Router();

// Validation schema
const createSchema = Joi.object({
  name: Joi.string().required(),
  // ... autres champs
});

// CREATE
newRouter.post('/', async (req, res, next) => {
  try {
    const { error, value } = createSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details });

    const id = uuidv4();
    // INSERT logic
    
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
});

// READ
newRouter.get('/:id', async (req, res, next) => {
  try {
    const result = await query('SELECT * FROM table WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Not found' });
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// UPDATE
newRouter.put('/:id', async (req, res, next) => {
  try {
    const result = await query(
      'UPDATE table SET field = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [req.body.field, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Not found' });
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// DELETE
newRouter.delete('/:id', async (req, res, next) => {
  try {
    const result = await query('DELETE FROM table WHERE id = $1 RETURNING id', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});
```

### Ajouter une nouvelle table
```typescript
// Dans packages/backend/src/db/init.ts

await query(`
  CREATE TABLE IF NOT EXISTS new_table (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    tournament_id UUID NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`);
```

### Relation N:1 (Many-to-One)
```typescript
// Table enfant
participant_id UUID NOT NULL REFERENCES participants(id) ON DELETE CASCADE,

// Query avec JOIN
const result = await query(`
  SELECT p.*, t.name as tournament_name
  FROM participants p
  JOIN tournaments t ON p.tournament_id = t.id
  WHERE p.tournament_id = $1
`, [tournamentId]);
```

## Frontend Patterns

### Créer un nouveau composant
```typescript
import { useState } from 'react'
import { myAPI } from '../api/client'

interface Props {
  itemId: string;
  onSuccess?: () => void;
}

export default function MyComponent({ itemId, onSuccess }: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleAction = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await myAPI.doSomething(itemId)
      onSuccess?.()
    } catch (err: any) {
      setError(err.response?.data?.error || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {error && <div className="text-red-600">{error}</div>}
      <button 
        onClick={handleAction} 
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {loading ? 'Loading...' : 'Action'}
      </button>
    </div>
  )
}
```

### Créer une page
```typescript
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { API } from '../api/client'

export default function MyPage() {
  const { id } = useParams<{ id: string }>()
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    
    const load = async () => {
      try {
        const response = await API.get(id)
        setData(response.data)
      } catch (err: any) {
        setError(err.response?.data?.error || 'Error loading data')
      } finally {
        setLoading(false)
      }
    }
    
    load()
  }, [id])

  if (loading) return <div>Loading...</div>
  if (error) return <div className="text-red-600">{error}</div>
  if (!data) return <div>Not found</div>

  return <div>{/* Component content */}</div>
}
```

### Formulaire
```typescript
import { useState } from 'react'
import { API } from '../api/client'

export default function MyForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setLoading(true)
      await API.create(formData)
      setFormData({ name: '', email: '' })
      alert('Success!')
    } catch (error) {
      alert('Error!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
          required
        />
      </div>
      <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">
        {loading ? 'Saving...' : 'Save'}
      </button>
    </form>
  )
}
```

### Utiliser useEffect pour charger des données
```typescript
useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true)
      const response = await api.getAll()
      setItems(response.data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  fetchData()
}, [dependencies]) // Mettre les dépendances
```

## Database Patterns

### Query avec WHERE AND/OR
```typescript
// AND
const result = await query(
  'SELECT * FROM tournaments WHERE format = $1 AND status = $2',
  ['swiss', 'ongoing']
);

// OR
const result = await query(
  'SELECT * FROM tournaments WHERE format = $1 OR format = $2',
  ['swiss', 'bracket']
);
```

### Pagination
```typescript
const page = 1;
const limit = 10;
const offset = (page - 1) * limit;

const result = await query(
  'SELECT * FROM tournaments LIMIT $1 OFFSET $2',
  [limit, offset]
);
```

### Agrégation
```typescript
// COUNT, SUM, AVG, MAX, MIN
const result = await query(`
  SELECT 
    COUNT(*) as total,
    SUM(points_awarded) as total_points,
    AVG(points_awarded) as avg_points
  FROM predictions
  WHERE tournament_id = $1
`, [tournamentId]);
```

### Transaction
```typescript
const client = await getClient();
try {
  await client.query('BEGIN');
  // Multiple queries
  await client.query('INSERT INTO ...', [...]);
  await client.query('UPDATE ...', [...]);
  await client.query('COMMIT');
} catch (error) {
  await client.query('ROLLBACK');
  throw error;
} finally {
  client.release();
}
```

## Styling Tailwind

### Boutons
```tsx
// Primary
<button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
  Action
</button>

// Secondary
<button className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300">
  Cancel
</button>

// Danger
<button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
  Delete
</button>
```

### Cartes
```tsx
<div className="bg-white rounded-lg shadow-md p-6">
  <h3 className="text-lg font-semibold mb-2">Title</h3>
  <p className="text-gray-600">Description</p>
</div>
```

### Grille
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {items.map(item => (
    <div key={item.id}>{item.name}</div>
  ))}
</div>
```

## Types TypeScript

### Définir types pour une entité
```typescript
// packages/shared/types.ts

export interface Match {
  id: string;
  tournament_id: string;
  round: number;
  match_number: number;
  participant_1_id?: string;
  participant_2_id?: string;
  winner_id?: string;
  bracket_type?: 'upper' | 'lower';
  status: 'pending' | 'ongoing' | 'completed';
  created_at: Date;
  updated_at: Date;
}

export type CreateMatchInput = Omit<Match, 'id' | 'created_at' | 'updated_at'>;
export type UpdateMatchInput = Partial<CreateMatchInput>;
```

---

## 🚀 Utiliser les snippets

1. Copier/coller le snippet
2. Adapter les noms et types
3. Tester
4. Committer

Bon développement! 🎉
