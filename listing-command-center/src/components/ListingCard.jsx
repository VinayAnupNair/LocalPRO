import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const STAGE_COLORS = {
  'New Listing': { bg: 'rgba(59,130,246,0.15)', text: '#60A5FA', border: 'rgba(59,130,246,0.3)' },
  'In Review': { bg: 'rgba(251,191,36,0.15)', text: '#FBBF24', border: 'rgba(251,191,36,0.3)' },
  'Marketing Live': { bg: 'rgba(168,85,247,0.15)', text: '#A855F7', border: 'rgba(168,85,247,0.3)' },
  'Showing Active': { bg: 'rgba(249,115,22,0.15)', text: '#F97316', border: 'rgba(249,115,22,0.3)' },
  Live: { bg: 'rgba(34,197,94,0.15)', text: '#22C55E', border: 'rgba(34,197,94,0.3)' },
};

function daysInStage(stageHistory, currentStage) {
  const entry = [...stageHistory].reverse().find((h) => h.stage === currentStage);
  if (!entry) return 0;
  const diff = Date.now() - new Date(entry.date).getTime();
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

function formatPrice(price) {
  if (price >= 1000000) return `$${(price / 1000000).toFixed(2)}M`;
  return `$${(price / 1000).toFixed(0)}K`;
}

export default function ListingCard({ listing, onClick, isHighlighted }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: listing.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const colors = STAGE_COLORS[listing.stage] || STAGE_COLORS['New Listing'];
  const days = daysInStage(listing.stageHistory, listing.stage);

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(listing);
      }}
      className={`glass-card p-4 cursor-grab active:cursor-grabbing hover:border-gold-500/40 transition-all duration-200 ${
        isHighlighted ? 'animate-pulse-gold ring-2 ring-gold-500/50' : ''
      }`}
    >
      {/* Price */}
      <div className="flex items-center justify-between mb-2">
        <span
          className="text-lg font-bold font-display"
          style={{ color: '#C9A84C' }}
        >
          {formatPrice(listing.price)}
        </span>
        <span
          className="text-xs px-2 py-0.5 rounded-full font-medium"
          style={{
            backgroundColor: colors.bg,
            color: colors.text,
            border: `1px solid ${colors.border}`,
          }}
        >
          {listing.stage}
        </span>
      </div>

      {/* Address */}
      <p className="text-sm font-semibold text-white mb-1 truncate">
        {listing.address}
      </p>
      <p className="text-xs text-gray-400 mb-3">
        {listing.city}, {listing.state}
      </p>

      {/* Details row */}
      <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
        <span>{listing.beds} bd</span>
        <span className="w-px h-3 bg-gray-600" />
        <span>{listing.baths} ba</span>
        <span className="w-px h-3 bg-gray-600" />
        <span>{listing.sqft?.toLocaleString()} sqft</span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500 truncate max-w-[60%]">
          {listing.agentName}
        </span>
        <span className="text-xs text-gray-500">
          {days}d in stage
        </span>
      </div>
    </div>
  );
}

export { STAGE_COLORS, formatPrice };
