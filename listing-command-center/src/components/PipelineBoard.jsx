import React from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import ListingCard from './ListingCard';

const STAGES = [
  { id: 'New Listing', color: '#60A5FA', icon: 'NL' },
  { id: 'In Review', color: '#FBBF24', icon: 'IR' },
  { id: 'Marketing Live', color: '#A855F7', icon: 'ML' },
  { id: 'Showing Active', color: '#F97316', icon: 'SA' },
  { id: 'Live', color: '#22C55E', icon: 'LV' },
];

function Column({ stage, listings, onCardClick, highlightedId }) {
  const { setNodeRef, isOver } = useDroppable({ id: stage.id });
  const stageListings = listings.filter((l) => l.stage === stage.id);

  return (
    <div
      ref={setNodeRef}
      className="flex-shrink-0 w-72"
    >
      {/* Column header */}
      <div className="flex items-center gap-2 mb-3 px-1">
        <span className="text-lg">{stage.icon}</span>
        <h3 className="text-sm font-semibold text-white font-display">
          {stage.id}
        </h3>
        <span
          className="text-xs px-2 py-0.5 rounded-full font-medium ml-auto"
          style={{
            backgroundColor: `${stage.color}20`,
            color: stage.color,
          }}
        >
          {stageListings.length}
        </span>
      </div>

      {/* Column body */}
      <div
        className="min-h-[400px] p-2 rounded-xl transition-all"
        style={{
          backgroundColor: isOver
            ? 'rgba(201,168,76,0.08)'
            : 'rgba(17,24,39,0.4)',
          border: isOver
            ? '2px dashed rgba(201,168,76,0.3)'
            : '2px dashed transparent',
        }}
      >
        <SortableContext
          items={stageListings.map((l) => l.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3">
            {stageListings.map((listing, idx) => (
              <div
                key={listing.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <ListingCard
                  listing={listing}
                  onClick={onCardClick}
                  isHighlighted={listing.id === highlightedId}
                />
              </div>
            ))}
            {stageListings.length === 0 && (
              <div className="text-center py-12 text-gray-500 text-xs">
                Drop listings here
              </div>
            )}
          </div>
        </SortableContext>
      </div>
    </div>
  );
}

export default function PipelineBoard({
  listings,
  onMoveListing,
  onCardClick,
  highlightedId,
}) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  const [activeId, setActiveId] = React.useState(null);
  const activeListing = listings.find((l) => l.id === activeId);

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event) => {
    setActiveId(null);
    const { active, over } = event;
    if (!over) return;

    const listing = listings.find((l) => l.id === active.id);
    if (!listing) return;

    // Determine target stage: either dropped on a column or on another card
    let targetStage = null;

    // Check if dropped on a stage column directly
    const droppedOnStage = STAGES.find((s) => s.id === over.id);
    if (droppedOnStage) {
      targetStage = droppedOnStage.id;
    } else {
      // Dropped on another card — find that card's stage
      const targetListing = listings.find((l) => l.id === over.id);
      if (targetListing) {
        targetStage = targetListing.stage;
      }
    }

    if (targetStage && targetStage !== listing.stage) {
      onMoveListing(listing.id, targetStage);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto pb-4 px-1">
        {STAGES.map((stage) => (
          <Column
            key={stage.id}
            stage={stage}
            listings={listings}
            onCardClick={onCardClick}
            highlightedId={highlightedId}
          />
        ))}
      </div>

      <DragOverlay>
        {activeListing ? (
          <div className="w-72 opacity-90 rotate-2">
            <ListingCard listing={activeListing} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
