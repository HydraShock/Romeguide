"use client";

import Link from "next/link";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { emptyPhone, formatPhoneNumber } from "@/lib/phone-number";
import PhoneField from "./phone-field";
import styles from "./booking-triage-calendar-concept.module.css";

type DayCell = {
  date: Date;
  iso: string;
  inCurrentMonth: boolean;
  isToday: boolean;
};

type TriageStep = {
  id: 1 | 2 | 3 | 4 | 5;
  label: string;
  title: string;
};

type InterestGroupId = "rome" | "dayTrips" | "italy";
type BinaryChoice = "" | "yes" | "no";

type InterestOption = {
  id: string;
  label: string;
};

type InterestGroup = {
  id: InterestGroupId;
  title: string;
  subtitle: string;
  options: readonly InterestOption[];
};

const weekdayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
const monthFormatter = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" });
const dayFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

const triageSteps: readonly TriageStep[] = [
  { id: 1, label: "Step 01", title: "Date" },
  { id: 2, label: "Step 02", title: "Travel route" },
  { id: 3, label: "Step 03", title: "Interests" },
  { id: 4, label: "Step 04", title: "Personalize your experience" },
  { id: 5, label: "Step 05", title: "Contact" },
] as const;

const interestGroups: readonly InterestGroup[] = [
  {
    id: "rome",
    title: "Private Tours in Rome",
    subtitle: "Choose one or more experiences in Rome",
    options: [
      { id: "ancient-rome", label: "Ancient Rome" },
      { id: "vatican", label: "Vatican" },
      { id: "christian-rome", label: "Christian Rome" },
      { id: "walking-tours", label: "Walking Tours" },
      { id: "family-friendly", label: "Family-Friendly Tours" },
      { id: "art-architecture", label: "Art & Architecture" },
    ],
  },
  {
    id: "dayTrips",
    title: "Day Trips from Rome",
    subtitle: "Easy private escapes beyond the city",
    options: [
      { id: "tivoli", label: "Tivoli" },
      { id: "ostia-antica", label: "Ostia Antica" },
      { id: "orvieto-umbria", label: "Orvieto / Umbria" },
      { id: "roman-hill-towns", label: "Roman Hill Towns" },
      { id: "cerveteri", label: "Cerveteri" },
      { id: "pompeii-amalfi-naples", label: "Pompeii / Amalfi / Naples" },
    ],
  },
  {
    id: "italy",
    title: "Private Tours in Italy",
    subtitle: "Private routes across Italy",
    options: [
      { id: "florence-tuscany", label: "Florence / Tuscany" },
      { id: "venice", label: "Venice" },
      { id: "milan", label: "Milan" },
      { id: "sicily", label: "Sicily" },
      { id: "naples-amalfi", label: "Naples & Amalfi Coast" },
      { id: "puglia", label: "Puglia" },
      { id: "umbria", label: "Umbria" },
    ],
  },
] as const;

const totalTravelerOptions = Array.from({ length: 20 }, (_, index) => index + 1);
const primaryLanguageOptions = ["English", "Italian", "Spanish", "French", "German"] as const;
const languageOptions = [...primaryLanguageOptions, "Other"] as const;
const googleTranslateLanguageOptions = [
  "Afrikaans",
  "Albanian",
  "Amharic",
  "Arabic",
  "Armenian",
  "Assamese",
  "Aymara",
  "Azerbaijani",
  "Bambara",
  "Basque",
  "Belarusian",
  "Bengali",
  "Bhojpuri",
  "Bosnian",
  "Bulgarian",
  "Catalan",
  "Cebuano",
  "Chichewa",
  "Chinese (Simplified)",
  "Chinese (Traditional)",
  "Corsican",
  "Croatian",
  "Czech",
  "Danish",
  "Dhivehi",
  "Dogri",
  "Dutch",
  "English",
  "Esperanto",
  "Estonian",
  "Ewe",
  "Filipino",
  "Finnish",
  "French",
  "Frisian",
  "Galician",
  "Georgian",
  "German",
  "Greek",
  "Guarani",
  "Gujarati",
  "Haitian Creole",
  "Hausa",
  "Hawaiian",
  "Hebrew",
  "Hindi",
  "Hmong",
  "Hungarian",
  "Icelandic",
  "Igbo",
  "Ilocano",
  "Indonesian",
  "Irish",
  "Italian",
  "Japanese",
  "Javanese",
  "Kannada",
  "Kazakh",
  "Khmer",
  "Kinyarwanda",
  "Konkani",
  "Korean",
  "Krio",
  "Kurdish (Kurmanji)",
  "Kurdish (Sorani)",
  "Kyrgyz",
  "Lao",
  "Latin",
  "Latvian",
  "Lingala",
  "Lithuanian",
  "Luganda",
  "Luxembourgish",
  "Macedonian",
  "Maithili",
  "Malagasy",
  "Malay",
  "Malayalam",
  "Maltese",
  "Maori",
  "Marathi",
  "Meiteilon (Manipuri)",
  "Mizo",
  "Mongolian",
  "Myanmar (Burmese)",
  "Nepali",
  "Norwegian",
  "Odia (Oriya)",
  "Oromo",
  "Pashto",
  "Persian",
  "Polish",
  "Portuguese",
  "Punjabi",
  "Quechua",
  "Romanian",
  "Russian",
  "Samoan",
  "Sanskrit",
  "Scots Gaelic",
  "Sepedi",
  "Serbian",
  "Sesotho",
  "Shona",
  "Sindhi",
  "Sinhala",
  "Slovak",
  "Slovenian",
  "Somali",
  "Spanish",
  "Sundanese",
  "Swahili",
  "Swedish",
  "Tajik",
  "Tamil",
  "Tatar",
  "Telugu",
  "Thai",
  "Tigrinya",
  "Tsonga",
  "Turkish",
  "Turkmen",
  "Twi",
  "Ukrainian",
  "Urdu",
  "Uyghur",
  "Uzbek",
  "Vietnamese",
  "Welsh",
  "Xhosa",
  "Yiddish",
  "Yoruba",
  "Zulu",
] as const;
const otherLanguageOptions = googleTranslateLanguageOptions.filter(
  (language) => !primaryLanguageOptions.includes(language as (typeof primaryLanguageOptions)[number]),
);

const experienceStyleTags = [
  "History",
  "Archaeology",
  "Art",
  "Architecture",
  "Religion",
  "Food & Wine",
  "off the beaten path",
] as const;

const paceOptions = ["Relaxed", "Balanced", "In-depth"] as const;
const transportOptions = ["Car and driver", "Walking", "Combination"] as const;

const emptyInterests: Record<InterestGroupId, string[]> = {
  rome: [],
  dayTrips: [],
  italy: [],
};

const emptyGroups: Record<InterestGroupId, boolean> = {
  rome: false,
  dayTrips: false,
  italy: false,
};

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addMonths(date: Date, offset: number) {
  return new Date(date.getFullYear(), date.getMonth() + offset, 1);
}

function toIsoDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseIsoDate(isoDate: string) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, (month ?? 1) - 1, day ?? 1);
}

function getCalendarCells(monthDate: Date, todayIso: string): DayCell[] {
  const firstDayOfMonth = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1);
  const mondayBasedWeekdayIndex = (firstDayOfMonth.getDay() + 6) % 7;
  const gridStartDate = new Date(
    firstDayOfMonth.getFullYear(),
    firstDayOfMonth.getMonth(),
    1 - mondayBasedWeekdayIndex,
  );

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(
      gridStartDate.getFullYear(),
      gridStartDate.getMonth(),
      gridStartDate.getDate() + index,
    );

    const iso = toIsoDate(date);

    return {
      date,
      iso,
      inCurrentMonth: date.getMonth() === monthDate.getMonth(),
      isToday: iso === todayIso,
    };
  });
}

type CalendarDaysProps = {
  cells: DayCell[];
  selectedIso: string;
  onSelect: (cell: DayCell) => void;
  minimumIso?: string;
};

function CalendarDays({ cells, selectedIso, onSelect, minimumIso }: CalendarDaysProps) {
  return (
    <>
      <div className={styles.weekdayGrid} aria-hidden>
        {weekdayLabels.map((weekday) => <span key={weekday}>{weekday}</span>)}
      </div>
      <div className={styles.dayGrid}>
        {cells.map((cell) => {
          const selected = cell.iso === selectedIso;
          return (
            <button
              key={cell.iso}
              type="button"
              className={`${styles.dayCell} ${selected ? styles.dayCellSelected : ""} ${
                cell.inCurrentMonth ? "" : styles.dayCellOutside
              } ${cell.isToday ? styles.dayCellToday : ""}`}
              aria-label={`Select ${dayFormatter.format(cell.date)}`}
              aria-pressed={selected}
              disabled={minimumIso !== undefined && cell.iso < minimumIso}
              onClick={() => onSelect(cell)}
            >
              <span>{cell.date.getDate()}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function toggleStringInList(list: string[], value: string) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function toGuestBucket(totalTravelers: number) {
  if (totalTravelers === 1) {
    return "1 guest";
  }

  if (totalTravelers === 2) {
    return "2 guests";
  }

  if (totalTravelers <= 4) {
    return "3-4 guests";
  }

  if (totalTravelers <= 8) {
    return "5-8 guests";
  }

  return "9+ guests";
}

export default function BookingTriageCalendarConcept() {
  const today = useMemo(() => startOfDay(new Date()), []);
  const todayIso = useMemo(() => toIsoDate(today), [today]);

  const [monthOffset, setMonthOffset] = useState(0);
  const [selectedDateIso, setSelectedDateIso] = useState(todayIso);
  const [activeStep, setActiveStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const previousStep = useRef(activeStep);
  const calendarRef = useRef<HTMLDivElement>(null);
  const stepLabelRef = useRef<HTMLParagraphElement>(null);
  const [departureCity, setDepartureCity] = useState("");
  const [departureDateIso, setDepartureDateIso] = useState("");
  const [departureMonthOffset, setDepartureMonthOffset] = useState(0);
  const [departureCalendarOpen, setDepartureCalendarOpen] = useState(false);
  const departureDateButtonRef = useRef<HTMLButtonElement>(null);
  const previousDepartureCalendarVisible = useRef(false);
  const [arrivalCityItaly, setArrivalCityItaly] = useState("");
  const [selectedGroups, setSelectedGroups] = useState<Record<InterestGroupId, boolean>>(emptyGroups);
  const [selectedInterests, setSelectedInterests] = useState<Record<InterestGroupId, string[]>>(
    emptyInterests,
  );
  const [notSureYet, setNotSureYet] = useState(false);
  const [transferSelected, setTransferSelected] = useState(false);
  const [transferFrom, setTransferFrom] = useState("");
  const [transferTo, setTransferTo] = useState("");

  const [totalTravelers, setTotalTravelers] = useState<number | null>(null);
  const [under18Travelers, setUnder18Travelers] = useState<number | null>(null);
  const [travelingWithAnimals, setTravelingWithAnimals] = useState<BinaryChoice>("");
  const [mobilityIssues, setMobilityIssues] = useState<BinaryChoice>("");
  const [cruisePassenger, setCruisePassenger] = useState<BinaryChoice>("");
  const [cruisePortOfCall, setCruisePortOfCall] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState("");
  const [showLanguageScroller, setShowLanguageScroller] = useState(false);
  const [languageSearchQuery, setLanguageSearchQuery] = useState("");
  const [experiencePriorities, setExperiencePriorities] = useState<string[]>([]);
  const [preferredPace, setPreferredPace] = useState("");
  const [preferredTransport, setPreferredTransport] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState(emptyPhone);
  const [finalNote, setFinalNote] = useState("");

  const visibleMonth = useMemo(() => addMonths(today, monthOffset), [monthOffset, today]);

  const monthLabel = monthFormatter.format(visibleMonth);

  const calendarCells = useMemo(
    () => getCalendarCells(visibleMonth, todayIso),
    [todayIso, visibleMonth],
  );

  const selectedDate = useMemo(() => parseIsoDate(selectedDateIso), [selectedDateIso]);
  const departureMonth = useMemo(
    () => addMonths(selectedDate, departureMonthOffset),
    [departureMonthOffset, selectedDate],
  );
  const departureCells = useMemo(
    () => getCalendarCells(departureMonth, todayIso),
    [departureMonth, todayIso],
  );
  const selectedDateLabel = dayFormatter.format(selectedDate);

  const selectedDateShort = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(selectedDate),
    [selectedDate],
  );

  const visibleMonthStart = useMemo(
    () => new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1),
    [visibleMonth],
  );

  const activeStepMeta = triageSteps.find((item) => item.id === activeStep) ?? triageSteps[0];

  const selectedInterestLabels = useMemo(
    () =>
      interestGroups.flatMap((group) =>
        group.options
          .filter((option) => selectedInterests[group.id].includes(option.id))
          .map((option) => option.label),
      ),
    [selectedInterests],
  );

  const selectedInterestCount = selectedInterestLabels.length;
  const selectedGroupCount = useMemo(
    () => Object.values(selectedGroups).filter(Boolean).length,
    [selectedGroups],
  );

  const selectedGroupLabels = useMemo(
    () => interestGroups.filter((group) => selectedGroups[group.id]).map((group) => group.title),
    [selectedGroups],
  );

  const isCustomLanguageSelected =
    preferredLanguage.length > 0 &&
    !languageOptions.includes(preferredLanguage as (typeof languageOptions)[number]);
  const filteredOtherLanguageOptions = useMemo(() => {
    const query = languageSearchQuery.trim().toLowerCase();

    if (!query) {
      return otherLanguageOptions;
    }

    return otherLanguageOptions.filter((language) =>
      language.toLowerCase().includes(query),
    );
  }, [languageSearchQuery]);
  const under18Options = useMemo(() => {
    if (totalTravelers === null) {
      return [] as number[];
    }

    return Array.from({ length: totalTravelers + 1 }, (_, index) => index);
  }, [totalTravelers]);

  const fullPhone = useMemo(() => formatPhoneNumber(phone), [phone]);
  const hasTransferRoute = Boolean(transferFrom.trim() && transferTo.trim());

  const canContinue = useMemo(() => {
    if (activeStep === 1) {
      return true;
    }

    if (activeStep === 2) {
      return departureCity.trim().length > 1 && arrivalCityItaly.trim().length > 1 && Boolean(departureDateIso);
    }

    if (activeStep === 3) {
      return transferSelected ? hasTransferRoute : notSureYet || selectedGroupCount > 0;
    }

    if (activeStep === 4) {
      const hasCruisePortOfCall =
        cruisePassenger !== "yes" || cruisePortOfCall.trim().length > 1;

      return (
        totalTravelers !== null &&
        under18Travelers !== null &&
        preferredLanguage.length > 0 &&
        preferredPace.length > 0 &&
        preferredTransport.length > 0 &&
        hasCruisePortOfCall
      );
    }

    return (
      firstName.trim().length > 1 &&
      lastName.trim().length > 1 &&
      isValidEmail(email) &&
      Boolean(fullPhone)
    );
  }, [
    activeStep,
    arrivalCityItaly,
    cruisePassenger,
    cruisePortOfCall,
    departureCity,
    departureDateIso,
    email,
    firstName,
    fullPhone,
    hasTransferRoute,
    lastName,
    notSureYet,
    preferredLanguage,
    preferredPace,
    preferredTransport,
    selectedGroupCount,
    totalTravelers,
    transferSelected,
    under18Travelers,
  ]);

  const requestHref = useMemo(() => {
    const params = new URLSearchParams();
    const fullName = `${firstName} ${lastName}`.trim();

    params.set("date", selectedDateIso);

    if (notSureYet) {
      params.set("notSureYet", "yes");
    }
    if (transferSelected && hasTransferRoute) {
      params.set("transferFrom", transferFrom.trim());
      params.set("transferTo", transferTo.trim());
    }

    if (selectedInterestLabels.length > 0) {
      params.set("interests", selectedInterestLabels.join(", "));
    }
    if (selectedGroupLabels.length > 0) {
      params.set("interestGroups", selectedGroupLabels.join(", "));
    }
    if (departureCity.trim()) {
      params.set("departureCity", departureCity.trim());
      if (departureDateIso) params.set("departureDate", departureDateIso);
    }
    if (arrivalCityItaly.trim()) {
      params.set("arrivalCityItaly", arrivalCityItaly.trim());
    }

    if (totalTravelers !== null) {
      params.set("travelers", String(totalTravelers));
      params.set("guests", toGuestBucket(totalTravelers));
    }
    if (under18Travelers !== null) {
      params.set("under18", String(under18Travelers));
    }
    if (travelingWithAnimals) {
      params.set("animals", travelingWithAnimals);
    }
    if (mobilityIssues) {
      params.set("mobilityIssues", mobilityIssues);
    }
    if (cruisePassenger) {
      params.set("cruise", cruisePassenger);
    }
    if (cruisePortOfCall.trim()) {
      params.set("cruisePortOfCall", cruisePortOfCall.trim());
    }
    if (preferredLanguage) {
      params.set("language", preferredLanguage);
    }
    if (experiencePriorities.length > 0) {
      params.set("priority", experiencePriorities.join(", "));
    }
    if (preferredPace) {
      params.set("pace", preferredPace);
    }
    if (preferredTransport) {
      params.set("transport", preferredTransport);
    }
    if (firstName.trim()) {
      params.set("firstName", firstName.trim());
    }

    if (lastName.trim()) {
      params.set("lastName", lastName.trim());
    }

    if (fullName) {
      params.set("name", fullName);
    }
    if (email.trim()) {
      params.set("email", email.trim());
    }
    if (fullPhone) {
      params.set("phone", fullPhone);
      if (phone.country) {
        params.set("phoneCountry", phone.country);
      }
    }
    if (finalNote.trim()) {
      params.set("finalNote", finalNote.trim());
    }

    return `/booking-contact?${params.toString()}`;
  }, [
    arrivalCityItaly,
    cruisePassenger,
    cruisePortOfCall,
    departureCity,
    departureDateIso,
    email,
    experiencePriorities,
    finalNote,
    firstName,
    fullPhone,
    hasTransferRoute,
    lastName,
    mobilityIssues,
    notSureYet,
    phone.country,
    preferredLanguage,
    preferredPace,
    preferredTransport,
    selectedDateIso,
    selectedGroupLabels,
    selectedInterestLabels,
    totalTravelers,
    transferFrom,
    transferSelected,
    transferTo,
    under18Travelers,
    travelingWithAnimals,
  ]);

  function toggleInterest(groupId: InterestGroupId, optionId: string) {
    setSelectedInterests((current) => ({
      ...current,
      [groupId]: toggleStringInList(current[groupId], optionId),
    }));
    setSelectedGroups((current) => ({ ...current, [groupId]: true }));
    setNotSureYet(false);
  }

  function toggleGroup(groupId: InterestGroupId) {
    setSelectedGroups((current) => {
      const nextState = !current[groupId];
      if (!nextState) {
        setSelectedInterests((prevInterests) => ({
          ...prevInterests,
          [groupId]: [],
        }));
      }

      return {
        ...current,
        [groupId]: nextState,
      };
    });
    setNotSureYet(false);
  }

  const departureCalendarVisible = activeStep === 2 && departureCity.trim().length > 1 && departureCalendarOpen;

  useLayoutEffect(() => {
    const stepChanged = previousStep.current !== activeStep;
    if (!stepChanged && previousDepartureCalendarVisible.current === departureCalendarVisible) {
      return;
    }

    previousStep.current = activeStep;
    previousDepartureCalendarVisible.current = departureCalendarVisible;
    const calendar = calendarRef.current;
    if (!calendar) {
      return;
    }

    if (stepChanged) stepLabelRef.current?.focus({ preventScroll: true });

    const { top, height } = calendar.getBoundingClientRect();
    const viewportHeight = window.visualViewport?.height ?? document.documentElement.clientHeight;
    const topMargin = Math.max(16, (viewportHeight - height) / 2);
    window.scrollTo({ top: window.scrollY + top - topMargin, behavior: "instant" });
  }, [activeStep, departureCalendarVisible]);

  function goToNext() {
    if (!canContinue || activeStep >= 5) {
      return;
    }

    const next = (activeStep + 1) as 2 | 3 | 4 | 5;
    setActiveStep(next);
  }

  function goToPrev() {
    if (activeStep <= 1) {
      return;
    }

    const prev = (activeStep - 1) as 1 | 2 | 3 | 4;
    setActiveStep(prev);
  }

  return (
    <section
      className={styles.bookingTriageSection}
      aria-labelledby={activeStep === 1 ? "booking-triage-title" : "booking-triage-step"}
    >
      <div className={styles.bookingTriageInner}>
        <div
          id="booking-calendar"
          ref={calendarRef}
          className={`${styles.calendarShell} ${activeStep === 1 ? styles.calendarShellFirstStep : ""} ${activeStep === 2 ? styles.calendarShellRoute : ""}`}
          role="group"
          aria-label="Private tour planner"
          tabIndex={-1}
        >
          {activeStep === 1 ? (
            <header className={styles.bookingHeader}>
              <h2 id="booking-triage-title" className={styles.bookingHeaderTitle}>
                Start booking your Trip!
              </h2>
            </header>
          ) : null}

          <div
            className={`${styles.calendarTopBar} ${
              activeStep > 1 ? styles.calendarTopBarCompact : ""
            }`}
          >
            <p ref={stepLabelRef} id="booking-triage-step" tabIndex={-1} className={styles.calendarTopLabel}>
              Booking step: {activeStepMeta.label} - {activeStepMeta.title}
            </p>

            {activeStep === 1 ? (
              <div className={styles.calendarMonthNav}>
                <button
                  type="button"
                  className={styles.monthNavButton}
                  aria-label="Previous month"
                  onClick={() => setMonthOffset((value) => value - 1)}
                >
                  <span aria-hidden>&larr;</span>
                </button>
                <p className={styles.calendarMonthLabel}>{monthLabel}</p>
                <button
                  type="button"
                  className={styles.monthNavButton}
                  aria-label="Next month"
                  onClick={() => setMonthOffset((value) => value + 1)}
                >
                  <span aria-hidden>&rarr;</span>
                </button>
              </div>
            ) : (
              <div className={styles.stepHeaderBar}>
                <p className={styles.stepHeaderDate}>Date selected: {selectedDateShort}</p>
                <button type="button" className={styles.changeDateButton} onClick={() => setActiveStep(1)}>
                  Edit date
                </button>
              </div>
            )}
          </div>

          {activeStep === 1 ? (
            <>
              <div className={styles.stepIntroMessage}>
                <h4>When will you be in Italy?</h4>
                <p>
                  We&apos;ll use your date as the starting point and build the right private
                  itinerary around your interests.
                </p>
              </div>

              <div className={styles.arrivalCalendarDays}>
                <CalendarDays
                  cells={calendarCells}
                  selectedIso={selectedDateIso}
                  onSelect={(cell) => {
                    if (!cell.inCurrentMonth) {
                      setMonthOffset(cell.date < visibleMonthStart ? monthOffset - 1 : monthOffset + 1);
                    }
                    if (cell.iso !== selectedDateIso) {
                      setDepartureMonthOffset(0);
                      if (departureDateIso < cell.iso) setDepartureDateIso("");
                    }
                    setSelectedDateIso(cell.iso);
                  }}
                />
              </div>
            </>
          ) : null}

          {activeStep === 2 ? (
            <div className={styles.stepContent}>
              <h4>Your travel route in Italy</h4>
              <p>
                Tell us where you&apos;ll arrive and where and when you&apos;ll depart.
              </p>

              <div className={styles.routeGrid}>
                <label className={styles.fieldWrap}>
                  <span>Arrival city</span>
                  <input
                    type="text"
                    value={arrivalCityItaly}
                    onChange={(event) => setArrivalCityItaly(event.target.value)}
                    placeholder="e.g. Rome"
                    className={styles.fieldInput}
                  />
                </label>
                <div className={styles.departureColumn}>
                  <label className={styles.fieldWrap}>
                    <span>Departure city</span>
                    <input
                      type="text"
                      value={departureCity}
                      onChange={(event) => setDepartureCity(event.target.value)}
                      placeholder="e.g. Florence"
                      className={styles.fieldInput}
                    />
                  </label>
                  {departureCity.trim().length > 1 ? (
                    <button
                      type="button"
                      ref={departureDateButtonRef}
                      className={styles.departureDateButton}
                      aria-expanded={departureCalendarVisible}
                      aria-controls={departureCalendarVisible ? "booking-departure-calendar" : undefined}
                      onClick={() => setDepartureCalendarOpen((open) => !open)}
                    >
                      {departureDateIso ? `Departure date: ${dayFormatter.format(parseIsoDate(departureDateIso))}` : "Choose departure date"}
                    </button>
                  ) : null}
                  {departureCalendarVisible ? (
                    <div id="booking-departure-calendar" className={styles.departureCalendar} role="group" aria-label="Departure date">
                      <div className={styles.calendarMonthNav}>
                        <button
                          type="button"
                          className={styles.monthNavButton}
                          aria-label="Previous departure month"
                          disabled={departureMonthOffset === 0}
                          onClick={() => setDepartureMonthOffset((offset) => offset - 1)}
                        >
                          <span aria-hidden>&larr;</span>
                        </button>
                        <p className={styles.calendarMonthLabel} aria-live="polite">
                          {monthFormatter.format(departureMonth)}
                        </p>
                        <button
                          type="button"
                          className={styles.monthNavButton}
                          aria-label="Next departure month"
                          onClick={() => setDepartureMonthOffset((offset) => offset + 1)}
                        >
                          <span aria-hidden>&rarr;</span>
                        </button>
                      </div>
                      <CalendarDays
                        cells={departureCells}
                        selectedIso={departureDateIso}
                        minimumIso={selectedDateIso}
                        onSelect={(cell) => {
                          if (!cell.inCurrentMonth) {
                            setDepartureMonthOffset((offset) => offset + (cell.date < departureMonth ? -1 : 1));
                          }
                          setDepartureDateIso(cell.iso);
                          setDepartureCalendarOpen(false);
                          departureDateButtonRef.current?.focus({ preventScroll: true });
                        }}
                      />
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}

          {activeStep === 3 ? (
            <div className={styles.stepContent}>
              <h4>Choose one or more areas (you can pick all 3)</h4>
              <p>
                Select the areas you&apos;d like to explore, then choose specific experiences
                inside each one.
              </p>

              <div className={styles.interestCategoryRow}>
                {interestGroups.map((group) => {
                  const selectedCount = selectedInterests[group.id].length;
                  const isSelected = selectedGroups[group.id];

                  return (
                    <button
                      key={group.id}
                      type="button"
                      className={`${styles.interestCategoryCard} ${
                        isSelected ? styles.interestCategoryCardActive : ""
                      }`}
                      onClick={() => toggleGroup(group.id)}
                      aria-pressed={isSelected}
                    >
                      <span>{group.title}</span>
                      <small>
                        {isSelected
                          ? selectedCount > 0
                            ? `${selectedCount} experiences selected`
                            : "Area selected"
                          : "Tap to include this area"}
                      </small>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className={`${styles.notSureChip} ${transferSelected ? styles.notSureChipActive : ""}`}
                aria-expanded={transferSelected}
                aria-controls="booking-transfer-cities"
                onClick={() => setTransferSelected((selected) => !selected)}
              >
                Transfer from cities
              </button>

              <div id="booking-transfer-cities" hidden={!transferSelected}>
                <div className={styles.routeGrid}>
                  <label className={styles.fieldWrap}>
                    <span>Transfer departure city</span>
                    <input
                      type="text"
                      value={transferFrom}
                      onChange={(event) => setTransferFrom(event.target.value)}
                      className={styles.fieldInput}
                      required={transferSelected}
                    />
                  </label>
                  <label className={styles.fieldWrap}>
                    <span>Transfer arrival city</span>
                    <input
                      type="text"
                      value={transferTo}
                      onChange={(event) => setTransferTo(event.target.value)}
                      className={styles.fieldInput}
                      required={transferSelected}
                    />
                  </label>
                </div>
              </div>

              <button
                type="button"
                className={`${styles.notSureChip} ${notSureYet ? styles.notSureChipActive : ""}`}
                onClick={() => {
                  setNotSureYet((current) => !current);
                  if (!notSureYet) {
                    setSelectedGroups(emptyGroups);
                    setSelectedInterests(emptyInterests);
                  }
                }}
                aria-pressed={notSureYet}
              >
                Click here if you&apos;re not sure yet
              </button>

              {!transferSelected && !notSureYet && selectedGroupCount === 0 ? (
                <div className={styles.interestEmptyState}>
                  Select an area or add a transfer to continue.
                </div>
              ) : null}

              {interestGroups
                .filter((group) => selectedGroups[group.id] && !notSureYet)
                .map((group) => (
                  <section key={group.id} className={styles.interestGroup}>
                    <header className={styles.interestGroupHeader}>
                      <h5 className={styles.interestGroupTitle}>{group.title}</h5>
                      <p className={styles.interestGroupMeta}>{group.subtitle}</p>
                    </header>
                    <div className={styles.interestOptionGrid}>
                      {group.options.map((option) => {
                        const isActive = selectedInterests[group.id].includes(option.id);

                        return (
                          <button
                            key={option.id}
                            type="button"
                            className={`${styles.interestOptionChip} ${
                              isActive ? styles.interestOptionChipActive : ""
                            }`}
                            onClick={() => toggleInterest(group.id, option.id)}
                            aria-pressed={isActive}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </section>
                ))}

              {(selectedInterestLabels.length > 0 || notSureYet) && (
                <div className={styles.selectedInterestWrap}>
                  {selectedInterestLabels.map((label) => (
                    <span key={label} className={styles.selectedInterestPill}>
                      {label}
                    </span>
                  ))}
                  {notSureYet ? (
                    <span className={styles.selectedInterestPill}>Please help me choose</span>
                  ) : null}
                </div>
              )}
            </div>
          ) : null}

          {activeStep === 4 ? (
            <div className={`${styles.stepContent} ${styles.stepContentCompact}`}>
              <h4>A few quick details</h4>
              <p>Share a few details so we can shape the experience around your party.</p>

              <div className={styles.stepThreeGrid}>
                <section className={`${styles.stepSection} ${styles.stepSectionFull} ${styles.stepSectionCompact}`}>
                  <h5>Trip basics</h5>
                  <p className={styles.stepSectionHint}>Number of travelers</p>
                  <div className={styles.optionGrid}>
                    {totalTravelerOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        className={`${styles.optionChip} ${
                          totalTravelers === option ? styles.optionChipActive : ""
                        }`}
                        onClick={() => {
                          setTotalTravelers(option);
                          if (under18Travelers !== null && under18Travelers > option) {
                            setUnder18Travelers(null);
                          }
                        }}
                        aria-pressed={totalTravelers === option}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  <p className={styles.stepSectionHint}>How many are under 18?</p>
                  {totalTravelers === null ? (
                    <p className={styles.stepSectionSubhint}>
                      Select total travelers first.
                    </p>
                  ) : (
                    <div className={styles.optionGrid}>
                      {under18Options.map((option) => (
                        <button
                          key={`under18-${option}`}
                          type="button"
                          className={`${styles.optionChip} ${
                            under18Travelers === option ? styles.optionChipActive : ""
                          }`}
                          onClick={() => setUnder18Travelers(option)}
                          aria-pressed={under18Travelers === option}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}

                  <p className={styles.stepSectionHint}>Preferred guide language</p>
                  <div className={styles.optionGrid}>
                    {languageOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        className={`${styles.optionChip} ${
                          option === "Other"
                            ? showLanguageScroller || isCustomLanguageSelected
                              ? styles.optionChipActive
                              : ""
                            : preferredLanguage === option
                              ? styles.optionChipActive
                              : ""
                        }`}
                        onClick={() => {
                          if (option === "Other") {
                            setShowLanguageScroller((current) => !current);
                            setLanguageSearchQuery("");
                            return;
                          }

                          setPreferredLanguage(option);
                          setShowLanguageScroller(false);
                          setLanguageSearchQuery("");
                        }}
                        aria-pressed={
                          option === "Other"
                            ? showLanguageScroller || isCustomLanguageSelected
                            : preferredLanguage === option
                        }
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  {showLanguageScroller ? (
                    <div className={styles.languageScrollPanel} aria-label="All language options">
                      <label className={styles.languageSearchWrap}>
                        <span className={styles.languageSearchLabel}>Search language</span>
                        <input
                          type="text"
                          value={languageSearchQuery}
                          onChange={(event) => setLanguageSearchQuery(event.target.value)}
                          placeholder="Type to filter..."
                          className={styles.languageSearchInput}
                        />
                      </label>

                      <div className={styles.languageMenuList}>
                        {filteredOtherLanguageOptions.length > 0 ? (
                          filteredOtherLanguageOptions.map((option) => (
                            <button
                              key={option}
                              type="button"
                              className={`${styles.languageMenuItem} ${
                                preferredLanguage === option ? styles.languageMenuItemActive : ""
                              }`}
                              onClick={() => {
                                setPreferredLanguage(option);
                                setShowLanguageScroller(false);
                                setLanguageSearchQuery("");
                              }}
                              aria-pressed={preferredLanguage === option}
                            >
                              {option}
                            </button>
                          ))
                        ) : (
                          <p className={styles.languageMenuEmpty}>
                            No language found with this search.
                          </p>
                        )}
                      </div>
                    </div>
                  ) : null}

                  <p className={styles.stepSectionHint}>Preferred tour pace</p>
                  <div className={styles.optionGrid}>
                    {paceOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        className={`${styles.optionChip} ${
                          preferredPace === option ? styles.optionChipActive : ""
                        }`}
                        onClick={() => setPreferredPace(option)}
                        aria-pressed={preferredPace === option}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  <p className={styles.stepSectionHint}>Preferred transport style</p>
                  <div className={styles.optionGrid}>
                    {transportOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        className={`${styles.optionChip} ${
                          preferredTransport === option ? styles.optionChipActive : ""
                        }`}
                        onClick={() => setPreferredTransport(option)}
                        aria-pressed={preferredTransport === option}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </section>

                <section className={`${styles.stepSection} ${styles.stepSectionCompact}`}>
                  <h5>Group details</h5>
                  <div className={styles.binaryGrid}>
                    <div className={styles.binaryGroup}>
                      <p>Traveling with animals?</p>
                      <div className={styles.binaryRow}>
                        <button
                          type="button"
                          className={`${styles.optionChip} ${
                            travelingWithAnimals === "yes" ? styles.optionChipActive : ""
                          }`}
                          onClick={() => setTravelingWithAnimals("yes")}
                          aria-pressed={travelingWithAnimals === "yes"}
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          className={`${styles.optionChip} ${
                            travelingWithAnimals === "no" ? styles.optionChipActive : ""
                          }`}
                          onClick={() => setTravelingWithAnimals("no")}
                          aria-pressed={travelingWithAnimals === "no"}
                        >
                          No
                        </button>
                      </div>
                    </div>

                    <div className={styles.binaryGroup}>
                      <p>Mobility issues?</p>
                      <div className={styles.binaryRow}>
                        <button
                          type="button"
                          className={`${styles.optionChip} ${
                            mobilityIssues === "yes" ? styles.optionChipActive : ""
                          }`}
                          onClick={() => setMobilityIssues("yes")}
                          aria-pressed={mobilityIssues === "yes"}
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          className={`${styles.optionChip} ${
                            mobilityIssues === "no" ? styles.optionChipActive : ""
                          }`}
                          onClick={() => setMobilityIssues("no")}
                          aria-pressed={mobilityIssues === "no"}
                        >
                          No
                        </button>
                      </div>
                    </div>

                    <div className={styles.binaryGroup}>
                      <p>Arriving by cruise ship?</p>
                      <div className={styles.binaryRow}>
                        <button
                          type="button"
                          className={`${styles.optionChip} ${
                            cruisePassenger === "yes" ? styles.optionChipActive : ""
                          }`}
                          onClick={() => setCruisePassenger("yes")}
                          aria-pressed={cruisePassenger === "yes"}
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          className={`${styles.optionChip} ${
                            cruisePassenger === "no" ? styles.optionChipActive : ""
                          }`}
                          onClick={() => {
                            setCruisePassenger("no");
                            setCruisePortOfCall("");
                          }}
                          aria-pressed={cruisePassenger === "no"}
                        >
                          No
                        </button>
                      </div>
                      {cruisePassenger === "yes" ? (
                        <label className={styles.binaryFieldWrap}>
                          <span>Port of call</span>
                          <input
                            type="text"
                            value={cruisePortOfCall}
                            onChange={(event) => setCruisePortOfCall(event.target.value)}
                            placeholder="e.g. Civitavecchia"
                            className={styles.fieldInput}
                          />
                        </label>
                      ) : null}
                    </div>
                  </div>
                </section>

                <section className={`${styles.stepSection} ${styles.stepSectionCompact}`}>
                  <h5>interests &amp; preferences</h5>
                  <div className={styles.optionGrid}>
                    {experienceStyleTags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        className={`${styles.optionChip} ${
                          experiencePriorities.includes(tag) ? styles.optionChipActive : ""
                        }`}
                        onClick={() =>
                          setExperiencePriorities((current) => toggleStringInList(current, tag))
                        }
                        aria-pressed={experiencePriorities.includes(tag)}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </section>

              </div>
            </div>
          ) : null}

          {activeStep === 5 ? (
            <div className={styles.stepContent}>
              <h4>Your contact details</h4>
              <p>Share your final details and we&apos;ll send you a personal itinerary for your trip.</p>

              <div className={styles.contactGrid}>
                <label className={styles.fieldWrap}>
                  <span>First name</span>
                  <input
                    type="text"
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                    placeholder="First name"
                    className={styles.fieldInput}
                  />
                </label>
                <label className={styles.fieldWrap}>
                  <span>Last name</span>
                  <input
                    type="text"
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                    placeholder="Last name"
                    className={styles.fieldInput}
                  />
                </label>
                <label className={styles.fieldWrap}>
                  <span>Email</span>
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@email.com"
                    className={styles.fieldInput}
                  />
                </label>
                <PhoneField
                  value={phone}
                  onChange={setPhone}
                  className={styles.fieldWrap}
                  inputClassName={styles.fieldInput}
                  required
                />
                <label className={styles.fieldWrap}>
                  <span>What would make this trip perfect for you? (optional)</span>
                  <textarea
                    value={finalNote}
                    onChange={(event) => setFinalNote(event.target.value)}
                    className={styles.fieldTextarea}
                    rows={3}
                    placeholder="Your final note"
                  />
                </label>
              </div>

              <div className={styles.summaryInline}>
                <p>
                  <strong>Date:</strong> {selectedDateShort}
                </p>
                <p>
                  <strong>Route:</strong>{" "}
                  {departureCity.trim() && arrivalCityItaly.trim()
                    ? `Arrival: ${arrivalCityItaly.trim()} | Departure: ${departureCity.trim()}`
                    : "Not set"}
                </p>
                <p>
                  <strong>Travelers:</strong>{" "}
                  {totalTravelers === null || under18Travelers === null
                    ? "Not set"
                    : `${totalTravelers} total, ${under18Travelers} under 18`}
                </p>
                {departureDateIso ? (
                  <p>
                    <strong>Departure date:</strong> {dayFormatter.format(parseIsoDate(departureDateIso))}
                  </p>
                ) : null}
                {transferSelected && hasTransferRoute ? (
                  <p>
                    <strong>Transfer:</strong> {transferFrom.trim()} to {transferTo.trim()}
                  </p>
                ) : null}
                <p>
                  <strong>Areas chosen:</strong>{" "}
                  {notSureYet ? "Need help choosing" : selectedGroupCount}
                </p>
                {cruisePassenger === "yes" && cruisePortOfCall.trim() ? (
                  <p>
                    <strong>Port of call:</strong> {cruisePortOfCall.trim()}
                  </p>
                ) : null}
                {!notSureYet && selectedInterestCount > 0 ? (
                  <p>
                    <strong>Experiences chosen:</strong> {selectedInterestCount}
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}

          <div className={styles.calendarFooter}>
            <p className={styles.selectedDatePill}>Selected date: {selectedDateLabel}</p>
            <div className={styles.actionRow}>
              <button
                type="button"
                className={styles.flowBackButton}
                onClick={goToPrev}
                disabled={activeStep === 1}
              >
                Previous
              </button>

              {activeStep < 5 ? (
                <button
                  type="button"
                  className={styles.calendarCta}
                  onClick={goToNext}
                  disabled={!canContinue}
                >
                  Next
                </button>
              ) : canContinue ? (
                <Link href={requestHref} className={styles.flowFinalCta}>
                  Send My Request
                </Link>
              ) : (
                <button type="button" className={styles.calendarCta} disabled>
                  Send My Request
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
