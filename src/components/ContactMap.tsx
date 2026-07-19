import React from 'react';
import { MapPin, Phone } from 'lucide-react';

const officeAddress = 'Unit B-201, 215 Queen St W, Cambridge, ON N3C 1G6';
const googleBusinessProfileUrl = 'https://share.google/esdjTEKkBSewLOt9S';

const ContactMap = () => {
  return (
    <section className="w-full">
      <div className="h-[500px] w-full">
        <iframe
          src={`https://www.google.com/maps?q=${encodeURIComponent(officeAddress)}&output=embed`}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Shaw Realty Group, Brokerage - Cambridge, Ontario Location"
        />
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 py-4 px-4 bg-white">
        <div className="flex items-center gap-2">
          <MapPin size={16} className="text-[#0a131e] flex-shrink-0" />
          <a
            href={googleBusinessProfileUrl}
            target="_blank"
            rel="noreferrer"
            className="font-body text-sm text-[#0a131e] underline hover:no-underline"
          >
            View on Google Business Profile
          </a>
        </div>
        <div className="flex items-center gap-2">
          <Phone size={16} className="text-[#0a131e] flex-shrink-0" />
          <a
            href="tel:+15195056111"
            className="font-body text-sm text-[#0a131e] underline hover:no-underline"
          >
            (519) 505-6111
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactMap;
