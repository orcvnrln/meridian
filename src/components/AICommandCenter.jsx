import React, { memo } from 'react';
import GlassCard from './GlassCard';
import PremiumButton from './PremiumButton';

// Placeholder components for the different sections
// Memoizing these components prevents unnecessary re-renders when the parent AICommandCenter updates.
// Each component is a self-contained section of the dashboard.
const AIChat = memo(() => {
  return <GlassCard className="p-6 h-full"><h2 className="text-h2 font-semibold">AI Chat</h2></GlassCard>;
});

const LiveNewsFeed = memo(() => {
  return <GlassCard className="p-6 h-full"><h2 className="text-h2 font-semibold">Live News Feed</h2></GlassCard>;
});

const PortfolioGlobe = memo(() => {
  return <GlassCard className="p-6 h-full"><h2 className="text-h2 font-semibold">3D Portfolio Globe</h2></GlassCard>;
});

const StatsPanel = memo(() => {
  return <GlassCard className="p-6 h-full"><h2 className="text-h2 font-semibold">Stats Panel</h2></GlassCard>;
});

const AlertsPanel = memo(() => {
  return <GlassCard className="p-6 h-full"><h2 className="text-h2 font-semibold">Alerts Panel</h2></GlassCard>;
});

const SignalCards = memo(() => {
  return <GlassCard className="p-6 h-full"><h2 className="text-h2 font-semibold">Signal Cards</h2></GlassCard>;
});

const Chart = memo(() => {
  return <GlassCard className="p-6 h-full"><h2 className="text-h2 font-semibold">Chart</h2></GlassCard>;
});


const AICommandCenter = () => {
  return (
    <div className="p-8 bg-bg-deep min-h-screen">
      <header className="mb-8">
        <h1 className="text-hero font-semibold text-text-primary">AI Command Center</h1>
        <p className="text-body-lg text-text-secondary">Welcome to your premium trading dashboard.</p>
      </header>

      <div className="grid grid-cols-12 gap-8">
        {/* Main large components */}
        <div className="col-span-12 lg:col-span-8">
          <Chart />
        </div>
        <div className="col-span-12 lg:col-span-4">
          <AIChat />
        </div>

        {/* Medium-sized components */}
        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <LiveNewsFeed />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <PortfolioGlobe />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <AlertsPanel />
        </div>

        {/* Small/Stats components */}
        <div className="col-span-12 lg:col-span-12">
          <StatsPanel />
        </div>
        <div className="col-span-12 lg:col-span-12">
          <SignalCards />
        </div>
      </div>
      <div className="mt-8 flex justify-center">
        <PremiumButton>Execute Trade</PremiumButton>
      </div>
    </div>
  );
};

export default AICommandCenter;
