export default function ChatEntry({ entry, onDelete }) {
  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div style={styles.entry}>
      <div style={styles.header}>
        <span style={styles.timestamp}>{formatDate(entry.createdAt)}</span>
        {entry.model && (
          <span style={styles.model}>Model: {entry.model}</span>
        )}
        {entry.tokens && (
          <span style={styles.tokens}>{entry.tokens} tokens</span>
        )}
        <button
          onClick={() => onDelete(entry.id)}
          style={styles.deleteButton}
          title="Delete this entry"
        >
          ×
        </button>
      </div>

      <div style={styles.prompt}>
        <strong style={styles.label}>Prompt:</strong>
        <div style={styles.content}>{entry.prompt}</div>
      </div>

      <div style={styles.response}>
        <strong style={styles.label}>Response:</strong>
        <div style={styles.content}>{entry.response}</div>
      </div>
    </div>
  );
}

const styles = {
  entry: {
    backgroundColor: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    padding: '16px',
    marginBottom: '16px',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '12px',
    fontSize: '12px',
    color: '#666',
    flexWrap: 'wrap'
  },
  timestamp: {
    fontWeight: '500'
  },
  model: {
    backgroundColor: '#e3f2fd',
    padding: '2px 8px',
    borderRadius: '4px'
  },
  tokens: {
    backgroundColor: '#f3e5f5',
    padding: '2px 8px',
    borderRadius: '4px'
  },
  deleteButton: {
    marginLeft: 'auto',
    background: 'none',
    border: 'none',
    fontSize: '24px',
    color: '#999',
    cursor: 'pointer',
    padding: '0',
    width: '24px',
    height: '24px',
    lineHeight: '20px'
  },
  prompt: {
    marginBottom: '12px'
  },
  response: {
    marginBottom: '0'
  },
  label: {
    display: 'block',
    marginBottom: '6px',
    color: '#333',
    fontSize: '14px'
  },
  content: {
    padding: '12px',
    backgroundColor: '#f9f9f9',
    borderRadius: '4px',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
    fontSize: '14px',
    lineHeight: '1.6'
  }
};
