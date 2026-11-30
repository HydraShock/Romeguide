"use client";

import Link from "next/link";

export default function BookingCalendarLink({ className }: { className: string }) {
  return (
    <Link
      href="/#booking-calendar"
      className={className}
      onNavigate={(event) => {
        const calendar = document.getElementById("booking-calendar");
        if (!calendar) return;

        event.preventDefault();
        if (window.location.hash !== "#booking-calendar") {
          window.history.pushState(null, "", "#booking-calendar");
        }
        calendar.focus({ preventScroll: true });
        const viewportHeight = window.visualViewport?.height ?? document.documentElement.clientHeight;
        calendar.scrollIntoView({
          block: calendar.getBoundingClientRect().height <= viewportHeight ? "center" : "start",
        });
      }}
    >
      Plan Your Trip in Italy
    </Link>
  );
}
