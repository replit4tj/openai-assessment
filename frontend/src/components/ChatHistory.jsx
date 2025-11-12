import ChatEntry from './ChatEntry';

export default function ChatHistory({ entries, onDeleteEntry, onClearAll }) {
  if (entries.length === 0) {
    return (
      <div style={styles.empty}>
        <p>No chat history yet. Start by sending a prompt!</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Chat History ({entries.length})</h2>
        <button
          onClick={onClearAll}
          style={styles.clearButton}
        >
          Clear All
        </button>
      </div>

      <div style={styles.entries}>
        {entries.map((entry) => (
          <ChatEntry
            key={entry.id}
            entry={entry}
            onDelete={onDeleteEntry}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    marginTop: '20px'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px'
  },
  title: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#333'
  },
  clearButton: {
    padding: '8px 16px',
    fontSize: '13px',
    fontWeight: '500',
    color: '#fff',
    backgroundColor: '#dc3545',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer'
  },
  entries: {
    display: 'flex',
    flexDirection: 'column'
  },
  empty: {
    textAlign: 'center',
    padding: '40px',
    color: '#999',
    fontSize: '14px'
  }
};
