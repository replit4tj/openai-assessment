import { useState, useEffect } from 'react';
import ChatInput from './components/ChatInput';
import ChatHistory from './components/ChatHistory';
import ErrorMessage from './components/ErrorMessage';
import * as api from './services/api';

export default function App() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [initialLoad, setInitialLoad] = useState(true);

  // Load entries on mount
  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    try {
      const data = await api.getEntries();
      setEntries(data);
      setError(null);
    } catch (err) {
      setError(`Failed to load history: ${err.message}`);
    } finally {
      setInitialLoad(false);
    }
  };

  const handleSubmit = async (prompt) => {
    setLoading(true);
    setError(null);

    try {
      const newEntry = await api.createEntry(prompt);
      // Add new entry to the top of the list
      setEntries([newEntry, ...entries]);
    } catch (err) {
      setError(`Failed to send prompt: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteEntry = async (id) => {
    if (!confirm('Delete this entry?')) return;

    try {
      await api.deleteEntry(id);
      setEntries(entries.filter((e) => e.id !== id));
      setError(null);
    } catch (err) {
      setError(`Failed to delete entry: ${err.message}`);
    }
  };

  const handleClearAll = async () => {
    if (!confirm('Delete all chat history? This cannot be undone.')) return;

    try {
      await api.deleteAllEntries();
      setEntries([]);
      setError(null);
    } catch (err) {
      setError(`Failed to clear history: ${err.message}`);
    }
  };

  return (
    <div style={styles.app}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>LLM Chat</h1>
          <p style={styles.subtitle}>Local-first chat with OpenAI</p>
        </header>

        <main style={styles.main}>
          <ErrorMessage message={error} onDismiss={() => setError(null)} />

          <ChatInput onSubmit={handleSubmit} disabled={loading} />

          {initialLoad ? (
            <div style={styles.loading}>Loading...</div>
          ) : (
            <ChatHistory
              entries={entries}
              onDeleteEntry={handleDeleteEntry}
              onClearAll={handleClearAll}
            />
          )}
        </main>
      </div>
    </div>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    padding: '20px'
  },
  container: {
    maxWidth: '900px',
    margin: '0 auto'
  },
  header: {
    textAlign: 'center',
    marginBottom: '32px',
    paddingBottom: '16px',
    borderBottom: '2px solid #e0e0e0'
  },
  title: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#333',
    marginBottom: '8px'
  },
  subtitle: {
    fontSize: '14px',
    color: '#666'
  },
  main: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
    color: '#999'
  }
};
