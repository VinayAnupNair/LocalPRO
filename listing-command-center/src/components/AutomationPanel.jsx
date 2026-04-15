import React from 'react';

const STATUS_STYLES = {
  Pending: {
    bg: 'rgba(107,114,128,0.15)',
    text: '#9CA3AF',
    border: 'rgba(107,114,128,0.3)',
  },
  Running: {
    bg: 'rgba(201,168,76,0.15)',
    text: '#C9A84C',
    border: 'rgba(201,168,76,0.3)',
  },
  Complete: {
    bg: 'rgba(34,197,94,0.15)',
    text: '#22C55E',
    border: 'rgba(34,197,94,0.3)',
  },
};

function Spinner() {
  return (
    <svg
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="none"
      style={{ animation: 'spin 1s linear infinite' }}
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
        strokeDasharray="42"
        strokeLinecap="round"
        opacity="0.3"
      />
      <path
        d="M12 2a10 10 0 0 1 10 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Checkmark() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" fill="rgba(34,197,94,0.2)" />
      <path
        d="M8 12l3 3 5-5"
        stroke="#22C55E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PendingDot() {
  return (
    <div className="w-5 h-5 rounded-full border-2 border-gray-500 flex items-center justify-center">
      <div className="w-1.5 h-1.5 rounded-full bg-gray-500" />
    </div>
  );
}

export default function AutomationPanel({ actions, title }) {
  if (!actions || actions.length === 0) return null;

  return (
    <div className="mt-4">
      {title && (
        <h3
          className="text-sm font-semibold mb-3 font-display"
          style={{ color: '#C9A84C' }}
        >
          {title}
        </h3>
      )}
      <div className="space-y-3">
        {actions.map((action, idx) => {
          const styles = STATUS_STYLES[action.status] || STATUS_STYLES.Pending;

          return (
            <div
              key={action.id || idx}
              className="glass-card p-3 animate-fade-in-up"
              style={{ animationDelay: `${idx * 0.15}s` }}
            >
              <div className="flex items-center gap-3">
                {/* Icon */}
                <span className="text-lg flex-shrink-0">
                  {action.icon || '⚡'}
                </span>

                {/* Status indicator */}
                <div className="flex-shrink-0">
                  {action.status === 'Pending' && <PendingDot />}
                  {action.status === 'Running' && (
                    <span style={{ color: '#C9A84C' }}>
                      <Spinner />
                    </span>
                  )}
                  {action.status === 'Complete' && <Checkmark />}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-semibold text-white">
                      {action.action}
                    </span>
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
                      style={{
                        backgroundColor: styles.bg,
                        color: styles.text,
                        border: `1px solid ${styles.border}`,
                      }}
                    >
                      {action.status}
                    </span>
                  </div>
                  {action.detail && (
                    <p className="text-xs text-gray-400 truncate">
                      {action.detail}
                    </p>
                  )}
                  {action.timestamp && (
                    <p className="text-[10px] text-gray-500 mt-0.5">
                      {new Date(action.timestamp).toLocaleTimeString()}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
