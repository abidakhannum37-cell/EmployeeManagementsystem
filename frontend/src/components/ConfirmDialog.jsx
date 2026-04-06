export default function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    <div className="card" style={{ maxWidth: 420, margin: '1rem auto' }}>
      <p>{message}</p>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
        <button className="button secondary" onClick={onCancel}>
          Cancel
        </button>
        <button className="button primary" onClick={onConfirm}>
          Confirm
        </button>
      </div>
    </div>
  )
}
