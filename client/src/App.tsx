import { useEffect, useState } from 'react';
import type { Property } from '../shared/types';

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api';

export default function App() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_BASE}/properties`)
      .then((res) => {
        if (!res.ok) throw new Error(`Server responded with status ${res.status}`);
        return res.json();
      })
      .then(setProperties)
      .catch(() => setError('Unable to load property listings right now.'));
  }, []);

  return (
    <main id="main-content" className="mx-auto max-w-5xl p-6">
      <h1 className="text-3xl font-bold">Featured Real Estate</h1>
      {error && (
        <p role="alert" className="mt-4 text-red-800">
          {error}
        </p>
      )}
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((p) => (
          <li key={p.id} className="rounded-lg border p-4">
            <h2 className="font-semibold">{p.title}</h2>
            <p>
              {p.address.street}, {p.address.city}, {p.address.state} {p.address.zipCode}
            </p>
            <p>${p.price.toLocaleString()}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
