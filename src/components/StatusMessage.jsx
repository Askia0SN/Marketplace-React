function StatusMessage({ message, type = 'info' }) {
  if (!message) {
    return null
  }

  return <p className={`status-message ${type}`}>{message}</p>
}

export default StatusMessage
