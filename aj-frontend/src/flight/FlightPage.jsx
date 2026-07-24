import { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpDown,
  CalendarDays,
  ChevronDown,
  Clock3,
  Headphones,
  Heart,
  Plane,
  Search,
  ShieldCheck,
  Sparkles,
  Ticket,
  UsersRound,
} from "lucide-react";

const destinations = [
  [
    "Bali",
    "Indonesia",
    "₹12,800",
    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "Santorini",
    "Greece",
    "₹12,000",
    "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "Kyoto",
    "Japan",
    "₹23,900",
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "Istanbul",
    "Türkiye",
    "₹18,450",
    "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "Cape Town",
    "South Africa",
    "₹32,900",
    "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "Rome",
    "Italy",
    "₹26,700",
    "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=900&q=85",
  ],
];
const deals = [
  ["CCU", "Kolkata", "DPS", "Bali", "₹12,800", "9h 45m", "Beach break"],
  ["DEL", "Delhi", "IST", "Istanbul", "₹18,450", "7h 20m", "Culture trip"],
  ["BOM", "Mumbai", "FCO", "Rome", "₹26,700", "10h 15m", "European escape"],
  [
    "BLR",
    "Bengaluru",
    "SIN",
    "Singapore",
    "₹11,999",
    "4h 40m",
    "Weekend getaway",
  ],
];
const field =
  "flex min-h-19 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 text-left transition hover:border-sky-300";
const apiUrl =
  import.meta.env.VITE_FLIGHT_SEARCH_API_URL || "https://httpbin.org/post";

export default function FlightPage({ header, footer }) {
  const passengerRef = useRef(null);
  const [tripType, setTripType] = useState("One way");
  const [from, setFrom] = useState("Kolkata");
  const [to, setTo] = useState("Delhi");
  const [departDate, setDepartDate] = useState("2026-08-21");
  const [returnDate, setReturnDate] = useState("2026-08-30");
  const [journeyClass, setJourneyClass] = useState("Economy");
  const [passengers, setPassengers] = useState({
    adult: 1,
    child: 0,
    infant: 0,
  });
  const [passengersOpen, setPassengersOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const travelerCount = passengers.adult + passengers.child + passengers.infant;
  const changePassenger = (type, amount) =>
    setPassengers((current) => ({
      ...current,
      [type]: Math.max(type === "adult" ? 1 : 0, current[type] + amount),
    }));
  const submitSearch = async (event) => {
    event.preventDefault();
    setIsSearching(true);
    setStatus("");
    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to,
          journeyType: tripType,
          departDate,
          returnDate: tripType === "Round trip" ? returnDate : null,
          travelerCount,
          travelers: passengers,
          journeyClass,
        }),
      });
      if (!response.ok) throw new Error();
      setStatus("Your flight search was sent successfully.");
    } catch {
      setStatus("We couldn't send the search. Please try again.");
    } finally {
      setIsSearching(false);
    }
  };
  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 text-slate-900">
      <section className="relative min-h-170 bg-slate-950 pb-18 sm:min-h-180 lg:min-h-185">
        <img
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2200&q=90"
          alt="Airplane flying through a warm sky"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,20,43,.90)_0%,rgba(7,20,43,.62)_47%,rgba(7,20,43,.24)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-[linear-gradient(transparent,#f8fafc)]" />
        {header}
        <div
          id="top"
          className="relative z-10 mx-auto max-w-7xl px-5 pt-14 sm:px-8 sm:pt-8 lg:px-10 lg:pt-20"
        >
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-sky-100">
              <Sparkles size={14} className="text-sky-300" /> Plan less. See
              more.
            </div>
            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-.055em] text-white sm:text-5xl lg:text-6xl">
              Where will your <span className="text-sky-300">story</span> take
              you?
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
              Discover a more effortless way to travel. Compare hundreds of
              flights and find the journey that feels just right.
            </p>
          </div>
        </div>
        <SearchForm
          {...{
            tripType,
            setTripType,
            from,
            setFrom,
            to,
            setTo,
            departDate,
            setDepartDate,
            returnDate,
            setReturnDate,
            journeyClass,
            setJourneyClass,
            passengers,
            passengersOpen,
            setPassengersOpen,
            passengerRef,
            travelerCount,
            changePassenger,
            submitSearch,
            isSearching,
            status,
          }}
        />
      </section>
      <DestinationSection />
      <DealsSection />
      <Benefits />
      <section
        id="support"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10"
      >
        <div className="flex flex-col items-start justify-between gap-7 rounded-3xl bg-sky-100 p-7 sm:p-10 md:flex-row md:items-center">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold text-sky-700">
              <UsersRound size={17} /> JOIN 2 MILLION TRAVELERS
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              The world feels closer from here.
            </h2>
          </div>
          <button className="rounded-full bg-slate-900 px-6 py-3.5 text-sm font-bold text-white">
            Start exploring
          </button>
        </div>
      </section>
      {footer}
    </main>
  );
}

function SearchForm(props) {
  const {
    tripType,
    setTripType,
    from,
    setFrom,
    to,
    setTo,
    departDate,
    setDepartDate,
    returnDate,
    setReturnDate,
    journeyClass,
    setJourneyClass,
    passengers,
    passengersOpen,
    setPassengersOpen,
    passengerRef,
    travelerCount,
    changePassenger,
    submitSearch,
    isSearching,
    status,
  } = props;
  return (
    <form
      id="flights"
      onSubmit={submitSearch}
      className="relative z-10 mx-auto mt-8 max-w-7xl px-5 sm:px-8 lg:px-10"
    >
      <div className="rounded-3xl bg-white p-3 shadow-2xl sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex rounded-xl bg-slate-100 p-1">
            {["One way", "Round trip"].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setTripType(type)}
                className={`rounded-lg px-3 py-2 text-sm font-semibold ${tripType === type ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"}`}
              >
                {type}
              </button>
            ))}
          </div>
          <div className="relative" ref={passengerRef}>
            <button
              type="button"
              onClick={() => setPassengersOpen(!passengersOpen)}
              className="flex items-center gap-1 text-sm font-semibold text-slate-500"
            >
              {travelerCount} {travelerCount === 1 ? "traveler" : "travelers"},{" "}
              {journeyClass} <ChevronDown size={16} />
            </button>
            {passengersOpen && (
              <PassengerMenu
                {...{
                  passengers,
                  journeyClass,
                  setJourneyClass,
                  changePassenger,
                  setPassengersOpen,
                }}
              />
            )}
          </div>
        </div>
        <div className="grid gap-3 lg:grid-cols-[1.15fr_46px_1.15fr_1fr_1fr_auto] lg:items-center">
          <label className={field}>
            <Plane size={20} className="text-sky-600" />
            <span>
              <small className="block text-slate-400">From</small>
              <input
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="w-full bg-transparent font-bold outline-none"
              />
            </span>
          </label>
          <button
            type="button"
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
            className="mx-auto grid size-10 place-items-center rounded-full border border-slate-200 text-slate-500"
          >
            <ArrowUpDown size={17} />
          </button>
          <label className={field}>
            <Plane size={20} className="rotate-90 text-sky-600" />
            <span>
              <small className="block text-slate-400">To</small>
              <input
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="w-full bg-transparent font-bold outline-none"
              />
            </span>
          </label>
          <DateField
            label="Depart"
            value={departDate}
            onChange={setDepartDate}
          />
          <DateField
            label="Return"
            value={returnDate}
            onChange={setReturnDate}
            disabled={tripType === "One way"}
          />
          <button
            disabled={isSearching}
            className="flex min-h-19 items-center justify-center gap-2 rounded-2xl bg-sky-500 px-6 font-bold text-slate-950"
          >
            <Search size={19} /> {isSearching ? "Sending..." : "Search"}
          </button>
        </div>
        {status && (
          <p className="mt-3 text-sm font-medium text-sky-700">{status}</p>
        )}
      </div>
    </form>
  );
}
function DateField({ label, value, onChange, disabled }) {
  return (
    <label className={field}>
      <CalendarDays size={20} className="text-sky-600" />
      <span>
        <small className="block text-slate-400">{label}</small>
        <input
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="w-full bg-transparent text-sm font-bold outline-none disabled:text-slate-300"
        />
      </span>
    </label>
  );
}
function PassengerMenu({
  passengers,
  journeyClass,
  setJourneyClass,
  changePassenger,
  setPassengersOpen,
}) {
  return (
    <div className="absolute right-0 z-50 mt-3 w-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
        Passengers
      </p>
      {[
        ["adult", "Adult", "Age 12+"],
        ["child", "Child", "Age 2–11"],
        ["infant", "Infant", "Under 2"],
      ].map(([key, label, hint]) => (
        <div key={key} className="flex items-center justify-between py-2">
          <span>
            <b className="block text-sm">{label}</b>
            <small className="text-slate-400">{hint}</small>
          </span>
          <span className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => changePassenger(key, -1)}
              disabled={passengers[key] === (key === "adult" ? 1 : 0)}
              className="grid size-8 place-items-center rounded-full border disabled:opacity-30"
            >
              −
            </button>
            {passengers[key]}
            <button
              type="button"
              onClick={() => changePassenger(key, 1)}
              className="grid size-8 place-items-center rounded-full border"
            >
              +
            </button>
          </span>
        </div>
      ))}
      <label className="mt-3 block border-t pt-3 text-xs font-bold text-slate-400">
        JOURNEY CLASS
        <select
          value={journeyClass}
          onChange={(e) => setJourneyClass(e.target.value)}
          className="mt-1.5 w-full rounded-xl border p-2.5 text-sm text-slate-700"
        >
          <option>Economy</option>
          <option>Premium Economy</option>
          <option>Business</option>
          <option>First Class</option>
        </select>
      </label>
      <button
        type="button"
        onClick={() => setPassengersOpen(false)}
        className="mt-3 w-full rounded-xl bg-slate-900 py-2.5 text-sm font-bold text-white"
      >
        Done
      </button>
    </div>
  );
}
function DestinationSection() {
  return (
    <section
      id="destinations"
      className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24"
    >
      <SectionTitle
        eyebrow="Made for wandering"
        title="Go where you feel most alive."
        action="Explore all destinations"
      />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {destinations.map(([city, country, price, image]) => (
          <article
            key={city}
            className="group relative h-97.5 overflow-hidden rounded-3xl bg-slate-900"
          >
            <img
              src={image}
              alt={`${city}, ${country}`}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 to-transparent" />
            <Heart className="absolute right-5 top-5 text-white" size={19} />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
              <div>
                <small className="text-white/75">{country}</small>
                <h3 className="text-2xl font-semibold">{city}</h3>
              </div>
              <b className="rounded-full bg-white px-3 py-1.5 text-xs text-slate-900">
                From {price}
              </b>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function DealsSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-10 lg:pb-24">
      <SectionTitle
        eyebrow="Quick flight deals"
        title="Great fares for your next escape."
        action="Search all flights"
      />
      <div className="mt-7 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {deals.map(([code, from, toCode, to, price, duration, tag]) => (
          <article
            key={code}
            className="rounded-2xl border border-slate-200 bg-white p-4"
          >
            <div className="flex justify-between">
              <b className="rounded-full bg-sky-50 px-2.5 py-1 text-xs text-sky-700">
                {tag}
              </b>
              <Ticket size={18} className="text-slate-400" />
            </div>
            <div className="mt-5 flex items-center gap-3">
              <div>
                <b>{code}</b>
                <small className="block text-slate-500">{from}</small>
              </div>
              <div className="h-px flex-1 bg-slate-200" />
              <Plane size={16} className="rotate-90 text-sky-500" />
              <div>
                <b>{toCode}</b>
                <small className="block text-slate-500">{to}</small>
              </div>
            </div>
            <div className="mt-5 flex justify-between border-t pt-3 text-xs text-slate-500">
              <span>Direct · {duration}</span>
              <b className="text-sm text-slate-900">{price}</b>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function SectionTitle({ eyebrow, title, action }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-sm font-bold uppercase tracking-[.18em] text-sky-600">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h2>
      </div>
      <button
        onClick={() => document.getElementById("flights")?.scrollIntoView()}
        className="flex items-center gap-2 text-sm font-bold text-slate-700"
      >
        {action}
        <ArrowRight size={17} />
      </button>
    </div>
  );
}
function Benefits() {
  const cards = [
    [
      <ShieldCheck />,
      "Book with peace of mind",
      "Clear pricing, flexible options, and secure payments at every step.",
    ],
    [
      <Clock3 />,
      "Live fares, no surprises",
      "Fresh prices from hundreds of trusted airlines.",
    ],
    [
      <Headphones />,
      "Here when you need us",
      "Thoughtful support from real people, around the clock.",
    ],
  ];
  return (
    <section id="benefits" className="bg-slate-900 py-16 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <p className="text-sm font-bold uppercase tracking-[.18em] text-sky-300">
          Travel with confidence
        </p>
        <h2 className="mt-3 text-3xl font-semibold">
          Every detail, handled beautifully.
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {cards.map(([icon, title, text]) => (
            <div key={title} className="border-t border-white/15 pt-5">
              <span className="text-sky-300">{icon}</span>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
