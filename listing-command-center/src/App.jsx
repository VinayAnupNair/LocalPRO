import React, { useState, useCallback, useEffect } from 'react';
import confetti from 'canvas-confetti';
import IntakeForm from './components/IntakeForm';
import PipelineBoard from './components/PipelineBoard';
import AutomationPanel from './components/AutomationPanel';
import DetailDrawer from './components/DetailDrawer';
import useAutomation from './hooks/useAutomation';

const VIEWS = {
  PIPELINE: 'pipeline',
  INTAKE: 'intake',
};

function fireConfetti() {
  const end = Date.now() + 800;
  const colors = ['#C9A84C', '#D4B35A', '#22C55E', '#60A5FA', '#ffffff'];
  (function frame() {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors,
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

export default function App() {
  const [view, setView] = useState(VIEWS.PIPELINE);
  const [listings, setListings] = useState([]);
  const [selectedListing, setSelectedListing] = useState(null);
  const [highlightedId, setHighlightedId] = useState(null);
  const [showAutomation, setShowAutomation] = useState(false);
  const [latestSubmittedId, setLatestSubmittedId] = useState(null);
  const { automationRuns, triggerAutomation } = useAutomation();

  // Clear highlight after 4 seconds
  useEffect(() => {
    if (highlightedId) {
      const t = setTimeout(() => setHighlightedId(null), 4000);
      return () => clearTimeout(t);
    }
  }, [highlightedId]);

  const handleSubmitListing = useCallback(
    async (listing) => {
      setListings((prev) => [listing, ...prev]);
      setLatestSubmittedId(listing.id);
      setHighlightedId(listing.id);
      setShowAutomation(true);
      setView(VIEWS.PIPELINE);

      // Fire automations
      const completedLog = await triggerAutomation(listing);

      // Update the listing with completed automation log
      setListings((prev) =>
        prev.map((l) =>
          l.id === listing.id ? { ...l, automationLog: completedLog } : l
        )
      );
    },
    [triggerAutomation]
  );

  const handleMoveListing = useCallback((listingId, newStage) => {
    if (newStage === 'Live') {
      fireConfetti();
    }

    setListings((prev) =>
      prev.map((l) => {
        if (l.id !== listingId) return l;
        return {
          ...l,
          stage: newStage,
          stageHistory: [
            ...l.stageHistory,
            { stage: newStage, date: new Date().toISOString() },
          ],
        };
      })
    );
  }, []);

  const handleCardClick = useCallback((listing) => {
    setSelectedListing(listing);
  }, []);

  const handleRetriggerMarketing = useCallback(
    async (listing) => {
      const completedLog = await triggerAutomation(listing);
      setListings((prev) =>
        prev.map((l) =>
          l.id === listing.id
            ? { ...l, automationLog: [...l.automationLog, ...completedLog] }
            : l
        )
      );
    },
    [triggerAutomation]
  );

  const handleNotifyTeam = useCallback(
    (listing) => {
      const entry = {
        id: `notify-${Date.now()}`,
        action: 'Team Notified',
        status: 'Complete',
        timestamp: new Date().toISOString(),
        detail: `Manual team notification for ${listing.address} by user`,
      };
      setListings((prev) =>
        prev.map((l) =>
          l.id === listing.id
            ? { ...l, automationLog: [...l.automationLog, entry] }
            : l
        )
      );
    },
    []
  );

  const handleMarkLive = useCallback(
    (listing) => {
      handleMoveListing(listing.id, 'Live');
      setSelectedListing((prev) =>
        prev?.id === listing.id ? { ...prev, stage: 'Live' } : prev
      );
    },
    [handleMoveListing]
  );

  const handleDeleteListing = useCallback((listingId) => {
    setListings((prev) => prev.filter((listing) => listing.id !== listingId));
    setSelectedListing((prev) => (prev?.id === listingId ? null : prev));
    setHighlightedId((prev) => (prev === listingId ? null : prev));
    setLatestSubmittedId((prev) => (prev === listingId ? null : prev));
    setShowAutomation((prev) => (prev && latestSubmittedId === listingId ? false : prev));
  }, [latestSubmittedId]);

  // Keep drawer listing in sync
  const drawerListing = selectedListing
    ? listings.find((l) => l.id === selectedListing.id) || selectedListing
    : null;

  const currentAutomation =
    latestSubmittedId && automationRuns[latestSubmittedId];

  return (
    <div className="min-h-screen font-body">
      {/* Nav */}
      <nav
        className="sticky top-0 z-30 px-6 py-4 flex items-center justify-between"
        style={{
          background: 'rgba(10,15,30,0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(201,168,76,0.1)',
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-sm"
            style={{
              background: 'linear-gradient(135deg, #C9A84C, #B8953E)',
              color: '#0A0F1E',
            }}
          >
            LP
          </div>
          <div>
            <h1 className="text-lg font-display font-bold text-white leading-none">
              LocalPRO
            </h1>
            <p className="text-[10px] text-gray-500 tracking-widest uppercase">
              Listing Command Center
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setView(VIEWS.PIPELINE)}
            className={`text-sm px-4 py-2 rounded-lg font-medium transition-all ${
              view === VIEWS.PIPELINE
                ? 'text-gold-500 bg-gold-500/10 border border-gold-500/20'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Pipeline
          </button>
          <button
            onClick={() => {
              setView(VIEWS.INTAKE);
              setShowAutomation(false);
              setLatestSubmittedId(null);
            }}
            className="text-sm px-4 py-2 rounded-lg font-semibold transition-all hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #C9A84C, #B8953E)',
              color: '#0A0F1E',
            }}
          >
            + New Listing
          </button>
        </div>
      </nav>

      {/* Main content */}
      <main className="p-6">
        {view === VIEWS.INTAKE && (
          <IntakeForm
            onSubmit={handleSubmitListing}
            onCancel={() => setView(VIEWS.PIPELINE)}
          />
        )}

        {view === VIEWS.PIPELINE && (
          <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-display font-bold text-white">
                  Listing Pipeline
                </h2>
                <p className="text-sm text-gray-400 mt-1">
                  {listings.length} active listing{listings.length !== 1 ? 's' : ''} — drag cards between stages
                </p>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-400" />
                  {listings.filter((l) => l.stage === 'Live').length} Live
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-yellow-400" />
                  {listings.filter((l) => l.stage === 'In Review').length} In Review
                </span>
              </div>
            </div>

            {listings.length === 0 && (
              <div className="glass-card p-8 text-center mb-6">
                <h3 className="text-lg font-display font-semibold text-white mb-2">
                  No listings yet
                </h3>
                <p className="text-sm text-gray-400 mb-4">
                  Start clean by adding your first listing.
                </p>
                <button
                  onClick={() => {
                    setView(VIEWS.INTAKE);
                    setShowAutomation(false);
                    setLatestSubmittedId(null);
                  }}
                  className="text-sm font-semibold px-6 py-2.5 rounded-lg transition-all hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #C9A84C, #B8953E)',
                    color: '#0A0F1E',
                  }}
                >
                  + New Listing
                </button>
              </div>
            )}

            {/* Automation overlay after submission */}
            {showAutomation && currentAutomation && (
              <div className="mb-6 glass-card p-4 max-w-md">
                <div className="flex items-center justify-between mb-2">
                  <h3
                    className="text-sm font-semibold font-display"
                    style={{ color: '#C9A84C' }}
                  >
                    Automation Engine
                  </h3>
                  <button
                    onClick={() => {
                      setShowAutomation(false);
                      setLatestSubmittedId(null);
                    }}
                    className="text-gray-500 hover:text-white text-xs"
                  >
                    Dismiss
                  </button>
                </div>
                <AutomationPanel actions={currentAutomation} />
              </div>
            )}

            {/* Kanban board */}
            <PipelineBoard
              listings={listings}
              onMoveListing={handleMoveListing}
              onCardClick={handleCardClick}
              highlightedId={highlightedId}
            />
          </div>
        )}
      </main>

      {/* Detail drawer */}
      {drawerListing && (
        <DetailDrawer
          listing={drawerListing}
          onClose={() => setSelectedListing(null)}
          onRetriggerMarketing={handleRetriggerMarketing}
          onNotifyTeam={handleNotifyTeam}
          onMarkLive={handleMarkLive}
          onDeleteListing={handleDeleteListing}
        />
      )}
    </div>
  );
}
