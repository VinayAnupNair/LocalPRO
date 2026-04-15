import { useState, useCallback, useRef } from 'react';

const ACTIONS = [
  {
    key: 'teamNotified',
    action: 'Team Notified',
    delay: 500,
    getDetail: (listing) =>
      `Alert sent to team — ${listing.agentName} listing at ${listing.address}`,
    icon: '📢',
  },
  {
    key: 'marketingCopy',
    action: 'Marketing Copy Generated',
    delay: 1500,
    getDetail: (listing) => {
      const price =
        listing.price >= 1000000
          ? `$${(listing.price / 1000000).toFixed(2)}M`
          : `$${(listing.price / 1000).toFixed(0)}K`;
      return `${listing.highlights?.[0] || 'Beautiful'} home at ${listing.address} — ${listing.beds}BD/${listing.baths}BA. ${price}.`;
    },
    icon: '✍️',
  },
  {
    key: 'mediaScheduled',
    action: 'Media Session Scheduled',
    delay: 2500,
    getDetail: (listing) => {
      const goLive = new Date(listing.targetGoLive);
      const sessionDate = new Date(goLive.getTime() - 3 * 24 * 60 * 60 * 1000);
      return `Photography session scheduled for ${sessionDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })} at 2:00 PM`;
    },
    icon: '📸',
  },
];

export default function useAutomation() {
  const [automationRuns, setAutomationRuns] = useState({});
  const timeoutsRef = useRef([]);

  const triggerAutomation = useCallback((listing) => {
    const runId = `run-${Date.now()}`;

    // Initialize all actions as Pending
    const initialActions = ACTIONS.map((a) => ({
      id: `${runId}-${a.key}`,
      action: a.action,
      status: 'Pending',
      detail: '',
      icon: a.icon,
      timestamp: null,
    }));

    setAutomationRuns((prev) => ({
      ...prev,
      [listing.id]: initialActions,
    }));

    // Fire each action sequentially with delays
    const newTimeouts = ACTIONS.map((actionDef, index) => {
      const t1 = setTimeout(() => {
        // Set to Running
        setAutomationRuns((prev) => {
          const actions = [...(prev[listing.id] || [])];
          actions[index] = {
            ...actions[index],
            status: 'Running',
            timestamp: new Date().toISOString(),
          };
          return { ...prev, [listing.id]: actions };
        });
      }, actionDef.delay);

      const t2 = setTimeout(() => {
        // Set to Complete
        setAutomationRuns((prev) => {
          const actions = [...(prev[listing.id] || [])];
          actions[index] = {
            ...actions[index],
            status: 'Complete',
            detail: actionDef.getDetail(listing),
            timestamp: new Date().toISOString(),
          };
          return { ...prev, [listing.id]: actions };
        });
      }, actionDef.delay + 800);

      return [t1, t2];
    });

    timeoutsRef.current.push(...newTimeouts.flat());

    // Return the automation log entries for permanent storage
    return new Promise((resolve) => {
      const lastDelay = ACTIONS[ACTIONS.length - 1].delay + 900;
      const finalTimeout = setTimeout(() => {
        const completedLog = ACTIONS.map((a) => ({
          id: `${runId}-${a.key}`,
          action: a.action,
          status: 'Complete',
          timestamp: new Date().toISOString(),
          detail: a.getDetail(listing),
        }));
        resolve(completedLog);
      }, lastDelay);
      timeoutsRef.current.push(finalTimeout);
    });
  }, []);

  return { automationRuns, triggerAutomation };
}
