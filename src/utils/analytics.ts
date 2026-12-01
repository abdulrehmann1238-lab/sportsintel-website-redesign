// Analytics instrumentation hook — structured for production integration (GA4, Segment, PostHog, HubSpot)
// No external tracking scripts are loaded in this demo.

export interface AnalyticsEvent {
  name: string;
  category: 'navigation' | 'engagement' | 'conversion' | 'dashboard' | 'filter' | 'form';
  properties?: Record<string, string | number | boolean>;
  timestamp: string;
}

const eventLog: AnalyticsEvent[] = [];

export function trackEvent(
  name: string,
  category: AnalyticsEvent['category'],
  properties?: Record<string, string | number | boolean>
): void {
  const entry: AnalyticsEvent = {
    name,
    category,
    properties,
    timestamp: new Date().toISOString(),
  };
  eventLog.push(entry);
  if (eventLog.length > 50) {
    eventLog.shift();
  }
  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.debug(`[SportsIntel Analytics] ${category}:${name}`, properties ?? {});
  }
}

export function getRecentEvents(): AnalyticsEvent[] {
  return [...eventLog];
}
