import React from 'react';
import { PhoneCall } from 'lucide-react';

export const EmergencyBanner: React.FC = () => {
  return (
    <section className="sos-banner" aria-label="Emergency callout">
      <div>
        <h2>Emergency on Campus?</h2>
        <p>Stay calm, check scene safety, and call local emergency or campus security first.</p>
      </div>
      <a className="sos-call-btn" href="tel:112">
        <PhoneCall size={16} />
        Call 112
      </a>
    </section>
  );
};
