import { useEffect, useState } from 'react';
import type { HealthResponse } from '@my-monorepo/shared-types';
import './App.css';

const MICROSERVICE1_HEALTH_URL = '/api/service1/health';
const MICROSERVICE2_HEALTH_URL = '/api/service2/health';

interface ServiceHealth {
  name: string;
  status: 'ok' | 'error';
  data?: HealthResponse | string;
  error?: string;
}

export function App() {
  const [service1, setService1] = useState<ServiceHealth | null>(null);
  const [service2, setService2] = useState<ServiceHealth | null>(null);

  useEffect(() => {
    // Fetch Java microservice health (JSON)
    fetch(MICROSERVICE1_HEALTH_URL)
      .then((res) => res.json())
      .then((data: HealthResponse) => {
        setService1({
          name: 'Microservice 1 (Java)',
          status: data.status === 'ok' ? 'ok' : 'error',
          data,
        });
      })
      .catch((err) => {
        setService1({
          name: 'Microservice 1 (Java)',
          status: 'error',
          error: err.message || 'Failed to fetch',
        });
      });

    // Fetch Go microservice health (plain text "OK")
    fetch(MICROSERVICE2_HEALTH_URL)
      .then((res) => res.text())
      .then((text) => {
        setService2({
          name: 'Microservice 2 (Go)',
          status: text.trim().toUpperCase() === 'OK' ? 'ok' : 'error',
          data: text,
        });
      })
      .catch((err) => {
        setService2({
          name: 'Microservice 2 (Go)',
          status: 'error',
          error: err.message || 'Failed to fetch',
        });
      });
  }, []);

  return (
    <div style={{ padding: '2rem', maxWidth: 720, margin: '0 auto' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Monorepo UI</h1>
      <p style={{ color: '#71717a', marginBottom: '2rem' }}>
        Health status from both microservices
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <HealthCard health={service1} />
        <HealthCard health={service2} />
      </div>
    </div>
  );
}

function HealthCard({ health }: { health: ServiceHealth | null }) {
  if (!health) {
    return (
      <div className="card" style={{ opacity: 0.7 }}>
        <strong>Loading…</strong>
      </div>
    );
  }

  const isOk = health.status === 'ok';
  return (
    <div
      className="card"
      style={{
        borderLeft: `4px solid ${isOk ? '#22c55e' : '#ef4444'}`,
      }}
    >
      <strong>{health.name}</strong>
      <span style={{ color: isOk ? '#22c55e' : '#ef4444', marginLeft: '0.5rem' }}>
        {isOk ? 'OK' : 'Error'}
      </span>
      {health.error && (
        <div style={{ color: '#f87171', fontSize: '0.875rem', marginTop: '0.25rem' }}>
          {health.error}
        </div>
      )}
      {health.data && !health.error && (
        <pre
          style={{
            marginTop: '0.5rem',
            fontSize: '0.75rem',
            background: '#18181b',
            padding: '0.5rem',
            borderRadius: 4,
            overflow: 'auto',
          }}
        >
          {typeof health.data === 'string'
            ? health.data
            : JSON.stringify(health.data, null, 2)}
        </pre>
      )}
    </div>
  );
}
