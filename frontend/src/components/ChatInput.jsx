import { useState } from 'react';

export default function ChatInput({ onSubmit, disabled }) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (prompt.trim()) {
      onSubmit(prompt);
      setPrompt('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Type your prompt here..."
        disabled={disabled}
        style={{
          ...styles.textarea,
          ...(disabled ? styles.textareaDisabled : {})
        }}
        rows={4}
      />
      <button
        type="submit"
        disabled={disabled || !prompt.trim()}
        style={{
          ...styles.button,
          ...(disabled || !prompt.trim() ? styles.buttonDisabled : {})
        }}
      >
        {disabled ? 'Loading...' : 'Send'}
      </button>
    </form>
  );
}

const styles = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginBottom: '20px'
  },
  textarea: {
    width: '100%',
    padding: '12px',
    fontSize: '14px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    resize: 'vertical',
    fontFamily: 'inherit'
  },
  textareaDisabled: {
    backgroundColor: '#f5f5f5',
    cursor: 'not-allowed'
  },
  button: {
    padding: '12px 24px',
    fontSize: '14px',
    fontWeight: '600',
    color: '#fff',
    backgroundColor: '#007bff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
    cursor: 'not-allowed'
  }
};
