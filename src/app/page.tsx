"use client";

import { useInvitationOpen } from "@/hooks/useAnimations";
import InvitationCover from "@/components/InvitationCover";
import HeroSection from "@/components/HeroSection";
import EventsSection from "@/components/EventsSection";
import ThankYouSection from "@/components/ThankYouSection";
import CountdownSection from "@/components/CountdownSection";
import MusicButton from "@/components/MusicButton";

export default function Home() {
  const {
    isOpen,
    coverRef,
    leftFlapRef,
    rightFlapRef,
    ribbonRef,
    contentRef,
  } = useInvitationOpen();

  return (
    <main className="relative bg-ivory" id="main-content">
      {/* Invitation cover overlay */}
      <InvitationCover
        coverRef={coverRef}
        leftFlapRef={leftFlapRef}
        rightFlapRef={rightFlapRef}
        ribbonRef={ribbonRef}
      />

      {/* Snap scroll container — each child section is one "page" */}
      <div ref={contentRef} className="snap-container" style={{ opacity: 0 }}>
        {/* Page 1: Hero */}
        <HeroSection />

        {/* Pages 2-4: Events (each is its own snap page) */}
        <EventsSection />

        {/* Page 5: Thank You */}
        <ThankYouSection />

        {/* Page 6: Countdown */}
        <CountdownSection />
      </div>

      {/* Music toggle */}
      <MusicButton isVisible={isOpen} />
    </main>
  );
}
