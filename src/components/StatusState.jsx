const variants = {
  loading: {
    icon: '⏳',
    className: 'status-card status-loading',
  },
  error: {
    icon: '⚠️',
    className: 'status-card status-error',
  },
  empty: {
    icon: '🫧',
    className: 'status-card status-empty',
  },
}

function StatusState({ title, description, variant, actionLabel, onAction }) {
  const config = variants[variant] ?? variants.loading

  return (
    <div className={`${config.className} shadow-xl`}>
      <div className="status-icon">{config.icon}</div>
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
        {actionLabel && onAction ? (
          <button type="button" className="status-action" onClick={onAction}>
            {actionLabel}
          </button>
        ) : null}
      </div>
    </div>
  )
}

export default StatusState
