"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useAnimations";

interface WeddingEvent {
  id: string;
  name: string;
  urduName: string;
  date: string;
  day: string;
  time: string;
  venue: string;
  address: string[];
  floralImage: string;
  bgGradient: string;
}

const events: WeddingEvent[] = [
  {
    id: "mehndi",
    name: "Mehndi",
    urduName: "مہندی",
    date: "6 November 2025",
    day: "Thursday",
    time: "7:00 PM — 11:00 PM",
    venue: "Hoorbai Hajiani Banquet",
    address: ["Yaqoob Khan Road", "Near Raja Mansion, Karachi"],
    floralImage: "/assets/watercolour-flower.png",
    bgGradient: "linear-gradient(180deg, var(--ivory) 0%, #f5f0e0 50%, var(--ivory) 100%)",
  },
  {
    id: "barat",
    name: "Barat",
    urduName: "بارات",
    date: "9 November 2025",
    day: "Sunday",
    time: "8:00 PM — 12:00 AM",
    venue: "Ghanchi Community Banquet",
    address: ["ST-5-4 Block L", "North Nazimabad, Karachi"],
    floralImage: "/assets/frame-wreaths.png",
    bgGradient: "linear-gradient(180deg, var(--ivory) 0%, var(--champagne-light) 50%, var(--ivory) 100%)",
  },
  {
    id: "valima",
    name: "Valima",
    urduName: "ولیمہ",
    date: "11 November 2025",
    day: "Tuesday",
    time: "7:30 PM — 11:00 PM",
    venue: "Casablanca",
    address: ["D-1 Block J", "North Nazimabad, Karachi"],
    floralImage: "/assets/floral-circles.png",
    bgGradient: "linear-gradient(180deg, var(--ivory) 0%, var(--blush-light) 50%, var(--ivory) 100%)",
  },
];

function EventPage({ event, index }: { event: WeddingEvent; index: number }) {
  const contentRef = useScrollReveal({
    delay: 0.1,
    y: 30,
    duration: 0.9,
    stagger: 0.12,
  });

  return (
    <section
      id={`event-${event.id}`}
      className="snap-section paper-texture"
      style={{ background: event.bgGradient, padding: 0, margin: 0 }}
    >
      {/* Content container — zero padding/margin */}
      <div ref={contentRef} className="relative z-10 flex flex-col items-center justify-center w-full h-full" style={{ padding: 0, margin: 0 }}>

        {/* Couple name at the very top */}
        <p
          className="font-pinyon text-2xl text-gold"
          style={{ textShadow: "0 1px 4px rgba(201,168,76,0.15)", margin: 0 }}
          data-stagger
        >
          Waleed &amp; Hamna
        </p>

        {/* Ornament line */}
        <div className="gold-line-wide my-2" data-stagger />

        {/* Event name — prominent, different typography */}
        <h2
          className="font-playfair text-3xl font-semibold tracking-[6px] uppercase"
          style={{ color: "var(--charcoal)", margin: 0 }}
          data-stagger
        >
          {event.name}
        </h2>

        {/* Day */}
        <p className="font-josefin text-[10px] tracking-[4px] uppercase text-warm-gray mt-1 mb-2" data-stagger>
          {event.day}
        </p>

        {/* Floral image with details inside — large, fills screen */}
        <div className="relative flex items-center justify-center flex-1 w-full max-h-[60vh]" data-stagger style={{ margin: 0, padding: 0 }}>
          {/* Floral image — large, stretched slightly vertically */}
          <div className="relative w-[90vw] h-full max-w-[380px]" style={{ minHeight: "300px" }}>
            <Image
              src={event.floralImage}
              alt=""
              fill
              className="object-contain"
              style={{ opacity: 0.85 }}
              sizes="90vw"
            />
          </div>

          {/* Details overlaid inside the floral circle */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-12">
            <p className="font-cormorant text-xl font-semibold text-charcoal mb-1">
              {event.date}
            </p>

            <div className="gold-line mb-2 mt-1" />

            <p className="font-josefin text-xs tracking-[2px] text-gold font-medium mb-3">
              {event.time}
            </p>

            <p className="font-cormorant text-lg font-semibold text-charcoal-light leading-snug">
              {event.venue}
            </p>
            {event.address.map((line, i) => (
              <p key={i} className="font-josefin text-[10px] font-light text-warm-gray tracking-wider">
                {line}
              </p>
            ))}
          </div>
        </div>

        {/* Bottom invitation line */}
        <p className="font-cormorant text-sm italic text-warm-gray mt-2" data-stagger>
          Your gracious presence is requested
        </p>

        {/* Bottom ornament */}
        <div className="ornament my-2" data-stagger>✦</div>
      </div>
    </section>
  );
}

export default function EventsSection() {
  return (
    <>
      {events.map((event, index) => (
        <EventPage key={event.id} event={event} index={index} />
      ))}
    </>
  );
}
