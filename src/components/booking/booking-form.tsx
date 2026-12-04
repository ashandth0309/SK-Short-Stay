"use client";

import { useState, type FormEvent } from "react";
import {
  CalendarDays,
  Users,
  ArrowUpRight,
  MessageCircle,
  Phone,
} from "lucide-react";

import { siteConfig } from "@/config/site";

const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-LK").format(amount);

const DAY = 86_400_000;

export default function BookingForm() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const duration =
    checkIn && checkOut
      ? (Date.parse(checkOut) - Date.parse(checkIn)) / DAY
      : 0;

  const nights =
    Number.isFinite(duration) && duration > 0
      ? duration
      : 0;

  const estimatedTotal = nights * siteConfig.dailyRate;

  /* ==========================================
     CROSS-BROWSER DATE INPUT HANDLING
  ========================================== */

  function updateCheckIn(value: string) {
    setCheckIn(value);

    if (checkOut && checkOut <= value) {
      setCheckOut("");
    }

    setError("");
  }

  function updateCheckOut(value: string) {
    setCheckOut(value);
    setError("");
  }

  /* ==========================================
     BOOKING VALIDATION AND WHATSAPP ENQUIRY
  ========================================== */

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const today = new Intl.DateTimeFormat("sv-SE", {
      timeZone: "Asia/Colombo",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

    if (!checkIn || !checkOut) {
      setError("Please select your arrival and departure dates.");
      return;
    }

    if (checkIn < today) {
      setError("Please select a check-in date from today onwards.");
      return;
    }

    if (nights <= 0) {
      setError("Check-out must be after your check-in date.");
      return;
    }

    if (!Number.isInteger(Number(guests)) || Number(guests) < 1) {
      setError("Please enter a valid number of guests.");
      return;
    }

    const enquiry = [
      "Hello SK Short Stays!",
      "",
      "I would like to enquire about your Colombo 06 property.",
      "",
      `Check-in: ${checkIn}`,
      `Check-out: ${checkOut}`,
      `Duration: ${nights} night(s)`,
      `Guests: ${guests}`,
      `Estimated accommodation cost: LKR ${formatPrice(estimatedTotal)}`,
      "",
      message.trim()
        ? `Additional message: ${message.trim()}`
        : "",
      "",
      "Please confirm availability, final pricing and guest capacity.",
      "Thank you!",
    ]
      .filter(Boolean)
      .join("\n");

    const url =
      `https://wa.me/${siteConfig.whatsapp}?text=` +
      encodeURIComponent(enquiry);

    window.location.assign(url);
  }

  return (
    <section
      id="booking-enquiry"
      className="premium-booking"
      aria-labelledby="booking-title"
    >
      <div className="premium-booking-intro">
        <div className="section-kicker">
          <span />
          YOUR NEXT COLOMBO STAY
        </div>

        <h2 id="booking-title">
          A place to stay.
          <br />
          <em>A moment to yourself.</em>
        </h2>

        <p>
          Whether you are visiting loved ones, travelling
          for business or exploring Colombo, start planning
          a comfortable stay with us.
        </p>

        <a
          className="booking-direct-call"
          href={`tel:${siteConfig.phone}`}
        >
          <Phone size={17} />
          Prefer to call? +94 77 795 6449
        </a>
      </div>

      <form
        className="premium-booking-form"
        onSubmit={handleSubmit}
      >
        <div className="booking-form-heading">
          <div>
            <span>DIRECT ENQUIRY</span>
            <h3>Plan your stay</h3>
          </div>

          <div className="booking-form-rate">
            <strong>
              LKR {formatPrice(siteConfig.dailyRate)}
            </strong>
            <small>Per day</small>
          </div>
        </div>

        <div className="booking-fields">
          {/* CHECK-IN DATE */}

          <label className="booking-field">
            <span>
              <CalendarDays size={16} />
              Check-in
            </span>

            <input
              type="date"
              required
              value={checkIn}
              onChange={(event) =>
                updateCheckIn(event.currentTarget.value)
              }
              onInput={(event) =>
                updateCheckIn(event.currentTarget.value)
              }
            />
          </label>

          {/* CHECK-OUT DATE */}

          <label className="booking-field">
            <span>
              <CalendarDays size={16} />
              Check-out
            </span>

            <input
              type="date"
              required
              min={checkIn || undefined}
              value={checkOut}
              onChange={(event) =>
                updateCheckOut(event.currentTarget.value)
              }
              onInput={(event) =>
                updateCheckOut(event.currentTarget.value)
              }
            />
          </label>

          {/* GUEST COUNT */}

          <label className="booking-field booking-field-full">
            <span>
              <Users size={16} />
              Number of guests
            </span>

            <input
              type="number"
              min="1"
              step="1"
              required
              value={guests}
              onChange={(event) => {
                setGuests(event.currentTarget.value);
                setError("");
              }}
            />

            <small>
              Guest capacity will be confirmed by the property.
            </small>
          </label>

          {/* SPECIAL REQUESTS */}

          <label className="booking-field booking-field-full">
            <span>Special requests (optional)</span>

            <textarea
              rows={3}
              maxLength={500}
              placeholder="Tell us anything we should know..."
              value={message}
              onChange={(event) =>
                setMessage(event.currentTarget.value)
              }
            />
          </label>
        </div>

        {/* REAL-TIME BOOKING ESTIMATE */}

        <div className="booking-estimate" aria-live="polite">
          <div>
            <span>Estimated total</span>

            <small>
              {nights > 0
                ? `${nights} ${nights === 1 ? "night" : "nights"}`
                : "Select your travel dates"}
            </small>
          </div>

          <strong>
            {nights > 0
              ? `LKR ${formatPrice(estimatedTotal)}`
              : "—"}
          </strong>
        </div>

        {/* VALIDATION MESSAGE */}

        {error && (
          <p className="booking-error" role="alert">
            {error}
          </p>
        )}

        {/* WHATSAPP BOOKING BUTTON */}

        <button
          type="submit"
          className="booking-submit"
        >
          <MessageCircle size={21} />

          Enquire on WhatsApp

          <ArrowUpRight size={19} />
        </button>

        <p className="booking-disclaimer">
          No payment is required to enquire. Availability,
          final rates and guest capacity must be confirmed
          directly with the property.
        </p>
      </form>
    </section>
  );
}
