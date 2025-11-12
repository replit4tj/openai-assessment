export default function ErrorMessage({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <span style={styles.icon}>⚠️</span>
        <span style={styles.message}>{message}</span>
        <button onClick={onDismiss} style={styles.closeButton}>
          ×
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    marginBottom: '16px'
  },
  content: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    backgroundColor: '#fff3cd',
    border: '1px solid #ffc107',
    borderRadius: '8px',
    color: '#856404'
  },
  icon: {
    fontSize: '18px'
  },
  message: {
    flex: 1,
    fontSize: '14px'
  },
  closeButton: {
    background: 'none',
    border: 'none',
    fontSize: '24px',
    color: '#856404',
    cursor: 'pointer',
    padding: '0',
    width: '24px',
    height: '24px',
    lineHeight: '20px'
  }
};
