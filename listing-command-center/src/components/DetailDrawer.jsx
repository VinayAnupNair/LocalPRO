import React, { useState, useEffect } from 'react';
import { STAGE_COLORS, formatPrice } from './ListingCard';

const STAGES = ['New Listing', 'In Review', 'Marketing Live', 'Showing Active', 'Live'];

export default function DetailDrawer({
  listing,
  onClose,
  onRetriggerMarketing,
  onNotifyTeam,
  onMarkLive,
  onDeleteListing,
}) {
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    setClosing(false);
  }, [listing]);

  if (!listing) return null;

  const handleClose = () => {
    setClosing(true);
    setTimeout(onClose, 300);
  };

  const colors = STAGE_COLORS[listing.stage] || STAGE_COLORS['New Listing'];

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        style={{ opacity: closing ? 0 : 1 }}
        onClick={handleClose}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-lg z-50 overflow-y-auto ${
          closing ? 'animate-slide-out-right' : 'animate-slide-in-right'
        }`}
        style={{
          background: 'linear-gradient(135deg, #0A0F1E 0%, #111827 100%)',
          borderLeft: '1px solid rgba(201,168,76,0.2)',
        }}
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-1">
                {listing.address}
              </h2>
              <p className="text-sm text-gray-400">
                {listing.city}, {listing.state}
              </p>
            </div>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-white transition-colors p-1"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Price & Badge */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-display font-bold" style={{ color: '#C9A84C' }}>
              {formatPrice(listing.price)}
            </span>
            <span
              className="text-xs px-3 py-1 rounded-full font-medium"
              style={{
                backgroundColor: colors.bg,
                color: colors.text,
                border: `1px solid ${colors.border}`,
              }}
            >
              {listing.stage}
            </span>
          </div>

          {/* Property Details */}
          <div className="glass-card p-4 mb-4">
            <h3 className="text-sm font-semibold mb-3" style={{ color: '#C9A84C' }}>
              Property Details
            </h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-gray-400">Beds</span>
                <p className="text-white font-medium">{listing.beds}</p>
              </div>
              <div>
                <span className="text-gray-400">Baths</span>
                <p className="text-white font-medium">{listing.baths}</p>
              </div>
              <div>
                <span className="text-gray-400">Sq Ft</span>
                <p className="text-white font-medium">{listing.sqft?.toLocaleString()}</p>
              </div>
              <div>
                <span className="text-gray-400">Type</span>
                <p className="text-white font-medium">{listing.propertyType}</p>
              </div>
              <div>
                <span className="text-gray-400">Agent</span>
                <p className="text-white font-medium">{listing.agentName}</p>
              </div>
              <div>
                <span className="text-gray-400">MLS #</span>
                <p className="text-white font-medium">{listing.mlsNumber}</p>
              </div>
            </div>
            {listing.description && (
              <p className="text-sm text-gray-300 mt-3 leading-relaxed">
                {listing.description}
              </p>
            )}
          </div>

          {/* Highlights */}
          {listing.highlights && listing.highlights.length > 0 && (
            <div className="glass-card p-4 mb-4">
              <h3 className="text-sm font-semibold mb-3" style={{ color: '#C9A84C' }}>
                Highlights
              </h3>
              <div className="flex flex-wrap gap-2">
                {listing.highlights.map((h) => (
                  <span
                    key={h}
                    className="text-xs px-3 py-1 rounded-full bg-navy-700 text-gray-300 border border-navy-600"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Marketing Channels */}
          {listing.marketingChannels && listing.marketingChannels.length > 0 && (
            <div className="glass-card p-4 mb-4">
              <h3 className="text-sm font-semibold mb-3" style={{ color: '#C9A84C' }}>
                Marketing Channels
              </h3>
              <div className="flex flex-wrap gap-2">
                {listing.marketingChannels.map((ch) => (
                  <span
                    key={ch}
                    className="text-xs px-3 py-1 rounded-full font-medium"
                    style={{
                      backgroundColor: 'rgba(201,168,76,0.1)',
                      color: '#C9A84C',
                      border: '1px solid rgba(201,168,76,0.25)',
                    }}
                  >
                    {ch}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Stage History */}
          <div className="glass-card p-4 mb-4">
            <h3 className="text-sm font-semibold mb-3" style={{ color: '#C9A84C' }}>
              Stage History
            </h3>
            <div className="relative pl-4">
              <div className="absolute left-[7px] top-2 bottom-2 w-px bg-navy-600" />
              {listing.stageHistory.map((entry, idx) => {
                const entryColors = STAGE_COLORS[entry.stage] || STAGE_COLORS['New Listing'];
                const isLast = idx === listing.stageHistory.length - 1;
                return (
                  <div key={idx} className="relative flex items-start gap-3 mb-3 last:mb-0">
                    <div
                      className="w-3 h-3 rounded-full flex-shrink-0 mt-0.5 z-10"
                      style={{
                        backgroundColor: isLast ? entryColors.text : entryColors.bg,
                        border: `2px solid ${entryColors.text}`,
                      }}
                    />
                    <div>
                      <span className="text-sm text-white font-medium">
                        {entry.stage}
                      </span>
                      <p className="text-xs text-gray-500">
                        {new Date(entry.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Automation Log */}
          {listing.automationLog && listing.automationLog.length > 0 && (
            <div className="glass-card p-4 mb-4">
              <h3 className="text-sm font-semibold mb-3" style={{ color: '#C9A84C' }}>
                Automation Log
              </h3>
              <div className="space-y-2">
                {listing.automationLog.map((log, idx) => (
                  <div
                    key={log.id || idx}
                    className="flex items-start gap-2 text-sm"
                  >
                    <span className="text-green-400 flex-shrink-0 mt-0.5">OK</span>
                    <div>
                      <span className="text-white font-medium">{log.action}</span>
                      <p className="text-xs text-gray-400">{log.detail}</p>
                      <p className="text-[10px] text-gray-500">
                        {new Date(log.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div className="glass-card p-4 mb-4">
            <h3 className="text-sm font-semibold mb-3" style={{ color: '#C9A84C' }}>
              Quick Actions
            </h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onRetriggerMarketing?.(listing)}
                className="text-xs px-4 py-2 rounded-lg font-medium transition-all hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, rgba(168,85,247,0.2), rgba(168,85,247,0.1))',
                  border: '1px solid rgba(168,85,247,0.3)',
                  color: '#A855F7',
                }}
              >
                Re-trigger Marketing
              </button>
              <button
                onClick={() => onNotifyTeam?.(listing)}
                className="text-xs px-4 py-2 rounded-lg font-medium transition-all hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(59,130,246,0.1))',
                  border: '1px solid rgba(59,130,246,0.3)',
                  color: '#60A5FA',
                }}
              >
                Notify Team
              </button>
              {listing.stage !== 'Live' && (
                <button
                  onClick={() => onMarkLive?.(listing)}
                  className="text-xs px-4 py-2 rounded-lg font-medium transition-all hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, rgba(34,197,94,0.2), rgba(34,197,94,0.1))',
                    border: '1px solid rgba(34,197,94,0.3)',
                    color: '#22C55E',
                  }}
                >
                  Mark Live
                </button>
              )}
              <button
                onClick={() => {
                  const shouldDelete = window.confirm(
                    'Delete this listing? This cannot be undone.'
                  );
                  if (shouldDelete) onDeleteListing?.(listing.id);
                }}
                className="text-xs px-4 py-2 rounded-lg font-medium transition-all hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, rgba(239,68,68,0.2), rgba(239,68,68,0.1))',
                  border: '1px solid rgba(239,68,68,0.3)',
                  color: '#F87171',
                }}
              >
                Delete Listing
              </button>
            </div>
          </div>

          {/* Pipeline Progress */}
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold mb-3" style={{ color: '#C9A84C' }}>
              Pipeline Progress
            </h3>
            <div className="flex items-center gap-1">
              {STAGES.map((stage, idx) => {
                const currentIdx = STAGES.indexOf(listing.stage);
                const isPast = idx <= currentIdx;
                const stageColor = STAGE_COLORS[stage];
                return (
                  <React.Fragment key={stage}>
                    <div
                      className="flex-1 h-2 rounded-full transition-all"
                      style={{
                        backgroundColor: isPast ? stageColor.text : 'rgba(36,48,68,0.6)',
                        opacity: isPast ? 1 : 0.3,
                      }}
                    />
                  </React.Fragment>
                );
              })}
            </div>
            <div className="flex justify-between mt-1">
              {STAGES.map((stage) => (
                <span key={stage} className="text-[8px] text-gray-500">
                  {stage.split(' ')[0]}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
