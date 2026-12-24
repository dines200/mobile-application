import React, { useEffect } from 'react';
import { HeartPulse } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 1400);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="splash-screen" role="status" aria-label="Loading Aidquiz">
      <div className="splash-logo" aria-hidden="true">
        <HeartPulse size={44} />
      </div>
      <h1 className="splash-title">Aidquiz</h1>
      <p className="splash-subtitle">Campus First Aid &amp; Emergency Readiness</p>
      <div className="splash-loader" aria-hidden="true">
        <div className="splash-loader-bar" />
      </div>
    </div>
  );
};
