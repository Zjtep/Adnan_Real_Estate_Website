import React, { useState } from 'react';
import { MapPin, Phone } from 'lucide-react';

const officeAddress = 'Unit B-201, 215 Queen St W, Cambridge, ON N3C 1G6';
const googleBusinessProfileUrl = 'https://maps.google.com/?cid=2572326089795767621';
const mapEmbedSrc =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2897.584417812803!2d-80.32017909999999!3d43.4275089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882bf3669667a4a7%3A0x21257e04b60106c8!2sShaw%20Realty%20Group%2C%20Brokerage!5e0!3m2!1sen!2sca!4v1784566316372!5m2!1sen!2sca';

const ContactMap = () => {
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <section className="w-full">
      <div className="relative h-[500px] w-full bg-[#e5e3df]">
        {mapLoaded ? (
          <iframe
            src={mapEmbedSrc}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title="Shaw Realty Group, Brokerage - Cambridge, Ontario Location"
          />
        ) : (
          <button
            type="button"
            onClick={() => setMapLoaded(true)}
            className="group flex h-full w-full flex-col items-center justify-center gap-3 bg-[#e5e3df] transition-colors duration-300 hover:bg-[#dbd8d2]"
            aria-label="Load interactive map"
          >
            <MapPin size={32} className="text-[#0a131e]" />
            <span className="font-body text-sm text-[#0a131e] underline group-hover:no-underline">
              Load Map
            </span>
            <span className="font-body text-xs text-[#0a131e]/70">{officeAddress}</span>
          </button>
        )}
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
