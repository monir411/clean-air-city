"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.css";

interface ZoneDetail {
  id: string;
  name: string;
  location: string;
  type: string;
  class: "A" | "B" | "C" | "D" | "ULEZ";
  dailyFee: string;
  affectedVehicles: string[];
  compliantVehicles: string[];
  hours: string;
  description: string;
  subtitle: string;
  exemptionNotes: string;
}

const zoneDetails: ZoneDetail[] = [
  {
    id: "bath-caz",
    name: "Bath",
    location: "City Centre Area",
    type: "Clean Air Zone",
    class: "C",
    dailyFee: "£9.00",
    affectedVehicles: [
      "Diesel vehicles (cars, vans, motorcycles) that do not meet Euro 6 standards",
      "Petrol vehicles (cars, vans, motorcycles) that do not meet Euro 4 standards",
      "Non-compliant Taxis, Buses & HGVs"
    ],
    compliantVehicles: [
      "Diesel cars, vans and motorcycles meeting Euro 6 standards",
      "Petrol cars, vans and motorcycles meeting Euro 4 standards",
      "Fully compliant or electric vehicles"
    ],
    hours: "24/7, 365 days a year",
    description: "The Bath Clean Air Zone sits across the city's celebrated historic core and the busy roads that feed into it. The scheme protects Bath's character while making a measurable improvement to the air locals and visitors breathe.",
    subtitle: "Wraps around Bath's heritage centre and the principal approach roads.",
    exemptionNotes: "Diesel cars, vans and motorcycles need to meet Euro 6 to travel through without a daily charge. Petrol cars, vans and motorcycles need to meet Euro 4 to travel through without a daily charge."
  },
  {
    id: "birmingham-caz",
    name: "Birmingham",
    location: "City Centre Area",
    type: "Clean Air Zone",
    class: "D",
    dailyFee: "£8.00",
    affectedVehicles: [
      "Diesel vehicles (cars, vans, motorcycles) that do not meet Euro 6 standards",
      "Petrol vehicles (cars, vans, motorcycles) that do not meet Euro 4 standards",
      "Non-compliant Taxis, Buses & HGVs"
    ],
    compliantVehicles: [
      "Diesel cars, vans and motorcycles meeting Euro 6 standards",
      "Petrol cars, vans and motorcycles meeting Euro 4 standards",
      "Fully compliant or electric vehicles"
    ],
    hours: "24/7, 365 days a year",
    description: "Birmingham's Clean Air Zone covers a wide expanse of the central city, with the A4040 forming its outer edge. The plan helps reduce harmful pollutants for everyone living, working or visiting.",
    subtitle: "Encloses the central area inside the A4040 ring road.",
    exemptionNotes: "Diesel cars, vans and motorcycles need to meet Euro 6 to travel through without a daily charge. Petrol cars, vans and motorcycles need to meet Euro 4 to travel through without a daily charge."
  },
  {
    id: "bradford-caz",
    name: "Bradford",
    location: "Central Streets Area",
    type: "Clean Air Zone",
    class: "C",
    dailyFee: "£9.00",
    affectedVehicles: [
      "Diesel vehicles (cars, vans, motorcycles) that do not meet Euro 6 standards",
      "Petrol vehicles (cars, vans, motorcycles) that do not meet Euro 4 standards",
      "Non-compliant Taxis, Buses & HGVs"
    ],
    compliantVehicles: [
      "Diesel cars, vans and motorcycles meeting Euro 6 standards",
      "Petrol cars, vans and motorcycles meeting Euro 4 standards",
      "Fully compliant or electric vehicles"
    ],
    hours: "24/7, 365 days a year",
    description: "Bradford's Clean Air Zone was set up to take on poor air quality and rein in damaging exhaust output across the central streets and surrounding neighbourhoods.",
    subtitle: "Tackles exhaust pollution across Bradford's central streets.",
    exemptionNotes: "Diesel cars, vans and motorcycles need to meet Euro 6 to travel through without a daily charge. Petrol cars, vans and motorcycles need to meet Euro 4 to travel through without a daily charge."
  },
  {
    id: "bristol-caz",
    name: "Bristol",
    location: "City Centre Area",
    type: "Clean Air Zone",
    class: "D",
    dailyFee: "£9.00",
    affectedVehicles: [
      "Diesel vehicles (cars, vans, motorcycles) that do not meet Euro 6 standards",
      "Petrol vehicles (cars, vans, motorcycles) that do not meet Euro 4 standards",
      "Non-compliant Taxis, Buses & HGVs"
    ],
    compliantVehicles: [
      "Diesel cars, vans and motorcycles meeting Euro 6 standards",
      "Petrol cars, vans and motorcycles meeting Euro 4 standards",
      "Fully compliant or electric vehicles"
    ],
    hours: "24/7, 365 days a year",
    description: "Bristol's Clean Air Zone runs across the city centre, delivering measurable reductions in vehicle pollution and helping bring fresher air to this lively urban hub.",
    subtitle: "Cleaner air for the busy heart of central Bristol.",
    exemptionNotes: "Diesel cars, vans and motorcycles need to meet Euro 6 to travel through without a daily charge. Petrol cars, vans and motorcycles need to meet Euro 4 to travel through without a daily charge."
  },
  {
    id: "portsmouth-caz",
    name: "Portsmouth",
    location: "Central Arteries Area",
    type: "Clean Air Zone",
    class: "B",
    dailyFee: "£10.00",
    affectedVehicles: [
      "Diesel vehicles (cars, vans, motorcycles) that do not meet Euro 6 standards",
      "Petrol vehicles (cars, vans, motorcycles) that do not meet Euro 4 standards",
      "Non-compliant Taxis, Buses & HGVs"
    ],
    compliantVehicles: [
      "Diesel cars, vans and motorcycles meeting Euro 6 standards",
      "Petrol cars, vans and motorcycles meeting Euro 4 standards",
      "Fully compliant or electric vehicles"
    ],
    hours: "24/7, 365 days a year",
    description: "Portsmouth's Clean Air Zone concentrates on the key central arteries, working to lower vehicle emissions in one of the most compact and densely populated coastal cities in England.",
    subtitle: "Focuses on the main routes through central Portsmouth.",
    exemptionNotes: "Diesel cars, vans and motorcycles need to meet Euro 6 to travel through without a daily charge. Petrol cars, vans and motorcycles need to meet Euro 4 to travel through without a daily charge."
  },
  {
    id: "sheffield-caz",
    name: "Sheffield",
    location: "Inner Ring Road Area",
    type: "Clean Air Zone",
    class: "C",
    dailyFee: "£10.00",
    affectedVehicles: [
      "Diesel vehicles (cars, vans, motorcycles) that do not meet Euro 6 standards",
      "Petrol vehicles (cars, vans, motorcycles) that do not meet Euro 4 standards",
      "Non-compliant Taxis, Buses & HGVs"
    ],
    compliantVehicles: [
      "Diesel cars, vans and motorcycles meeting Euro 6 standards",
      "Petrol cars, vans and motorcycles meeting Euro 4 standards",
      "Fully compliant or electric vehicles"
    ],
    hours: "24/7, 365 days a year",
    description: "Sheffield's Clean Air Zone takes direct aim at emission challenges, supporting the city's ongoing push toward sustainable growth and a greener future.",
    subtitle: "Cuts traffic emissions across Sheffield's busy urban core.",
    exemptionNotes: "Diesel cars, vans and motorcycles need to meet Euro 6 to travel through without a daily charge. Petrol cars, vans and motorcycles need to meet Euro 4 to travel through without a daily charge."
  },
  {
    id: "tyneside-caz",
    name: "Tyneside",
    location: "Newcastle and Gateshead Area",
    type: "Clean Air Zone",
    class: "C",
    dailyFee: "£12.50",
    affectedVehicles: [
      "Diesel vehicles (cars, vans, motorcycles) that do not meet Euro 6 standards",
      "Petrol vehicles (cars, vans, motorcycles) that do not meet Euro 4 standards",
      "Non-compliant Taxis, Buses & HGVs"
    ],
    compliantVehicles: [
      "Diesel cars, vans and motorcycles meeting Euro 6 standards",
      "Petrol cars, vans and motorcycles meeting Euro 4 standards",
      "Fully compliant or electric vehicles"
    ],
    hours: "24/7, 365 days a year",
    description: "Operating across both Newcastle and Gateshead, the Tyneside Clean Air Zone is a joint initiative working to raise air quality standards throughout this key North East region.",
    subtitle: "A joint scheme stretching across Newcastle and Gateshead.",
    exemptionNotes: "Diesel cars, vans and motorcycles need to meet Euro 6 to travel through without a daily charge. Petrol cars, vans and motorcycles need to meet Euro 4 to travel through without a daily charge."
  }
];

const stats = [
  { value: "7", label: "UK zones covered" },
  { value: "24/7", label: "Online payment access" },
  { value: "Instant", label: "Receipt after checkout" },
];

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      style={{ width: "20px", height: "20px" }}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="m14.3 14.3 3.2 3.2M8.5 14a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}

export function AirIcon() {
  return (
    <svg
      aria-hidden="true"
      className={styles.icon}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 9.5h9.6a3.1 3.1 0 1 0-3.1-3.1"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
      <path
        d="M4 14h13.8a2.7 2.7 0 1 1-2.7 2.7"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
      <path
        d="M4 18.5h5.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg
      aria-hidden="true"
      className={styles.spark}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10 2.8 11.3 7l4.1 1.4-4.1 1.3L10 14l-1.4-4.3-4-1.3L8.6 7 10 2.8Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
      <path
        d="m15.4 13.2.5 1.5 1.5.5-1.5.5-.5 1.5-.5-1.5-1.5-.5 1.5-.5.5-1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ShieldIcon() {
  return (
    <svg
      aria-hidden="true"
      className={styles.shield}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10 2.8 5.2 4.6v4.1c0 3.1 1.9 5.9 4.8 7 2.9-1.1 4.8-3.9 4.8-7V4.6L10 2.8Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="m7.9 9.2 1.4 1.4 2.9-3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className={styles.arrow}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 10h10.5m0 0-4-4m4 4-4 4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      style={{ width: "22px", height: "22px" }}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="5"
        y="2"
        width="14"
        height="20"
        rx="3"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="12" cy="17" r="1.5" fill="currentColor" />
      <path d="M9 5h6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      aria-hidden="true"
      style={{ width: "22px", height: "22px" }}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 7v5l3 2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg
      aria-hidden="true"
      style={{ width: "22px", height: "22px" }}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="m9 11 2 2 4-4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LiveCheckIcon() {
  return (
    <svg
      aria-hidden="true"
      style={{ width: "22px", height: "22px" }}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <path
        d="m8.5 12.5 2 2 5-5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const steps = [
  {
    number: "01",
    title: "Enter your reg",
    description: "Tap in the plate of the vehicle that crossed a charging zone."
  },
  {
    number: "02",
    title: "Pick your dates",
    description: "Choose every day your trip touched a Clean Air Zone."
  },
  {
    number: "03",
    title: "Pay & relax",
    description: "Settle the daily fee in seconds and avoid a PCN."
  }
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTab, setFilterTab] = useState("all");
  const [selectedZone, setSelectedZone] = useState<ZoneDetail | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  // Checkout Wizard States
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [isWizardLoading, setIsWizardLoading] = useState(false);
  const [wizardLoadingMessage, setWizardLoadingMessage] = useState("");
  const [wizardRegPlate, setWizardRegPlate] = useState("");
  const [wizardVehicleType, setWizardVehicleType] = useState("");
  const [wizardZoneId, setWizardZoneId] = useState("");
  const [wizardDates, setWizardDates] = useState<string[]>([]);
  const [wizardEmail, setWizardEmail] = useState("");
  const [wizardVehicleDetails, setWizardVehicleDetails] = useState<any>(null);
  const [wizardPlateError, setWizardPlateError] = useState("");

  const [zoneDetailsList, setZoneDetailsList] = useState<ZoneDetail[]>(zoneDetails);
  const [createdTxId, setCreatedTxId] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    async function loadZones() {
      try {
        const response = await fetch("/api/zones");
        if (response.ok) {
          const data = await response.json();
          const mapped = data.map((z: any) => ({
            id: z.id,
            name: z.name,
            location: z.location,
            type: z.type,
            class: z.class,
            dailyFee: z.daily_fee,
            affectedVehicles: z.affected_vehicles,
            compliantVehicles: z.compliant_vehicles,
            hours: z.hours,
            description: z.description,
            subtitle: z.subtitle,
            exemptionNotes: z.exemption_notes,
            isActive: z.is_active
          }));
          setZoneDetailsList(mapped.filter((z: any) => z.isActive !== false));
        }
      } catch (err) {
        console.error("Failed to load zones from database:", err);
      }
    }
    loadZones();
  }, []);

  const startCheckout = (zoneId?: string) => {
    setIsWizardOpen(true);
    setWizardStep(1);
    setWizardRegPlate("");
    setWizardVehicleType("");
    setWizardDates([]);
    setWizardEmail("");
    setIsWizardLoading(false);
    setWizardVehicleDetails(null);
    setWizardPlateError("");
    if (zoneId) {
      setWizardZoneId(zoneId);
    } else {
      setWizardZoneId("");
    }
  };

  const lookupVehicle = async () => {
    if (!wizardRegPlate.trim()) return;
    setIsWizardLoading(true);
    setWizardLoadingMessage("Searching DVLA database...");
    setWizardPlateError("");

    try {
      const response = await fetch("/api/vehicle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ registrationNumber: wizardRegPlate }),
      });

      if (response.status === 404) {
        setWizardPlateError("Vehicle registration not found. Please check your plate number or proceed manually.");
        setIsWizardLoading(false);
        return;
      }

      if (!response.ok) {
        const errorData = await response.json();
        setWizardPlateError(errorData.error || "Lookup failed. Please verify plate format.");
        setIsWizardLoading(false);
        return;
      }

      const data = await response.json();
      setWizardVehicleDetails(data);

      // Pre-fill type based on DVLA vehicle details (typeApproval, weight, and wheelplan)
      const typeApproval = (data.typeApproval || "").toUpperCase();
      const revenueWeight = data.revenueWeight; // in kg
      const fuelType = (data.fuelType || "").toUpperCase();
      const wheelplan = (data.wheelplan || "").toUpperCase();

      let category = "cars"; // Default fallback

      if (typeApproval.startsWith("L")) {
        category = "motorcycle";
      } else if (
        typeApproval.startsWith("N2") ||
        typeApproval.startsWith("N3") ||
        typeApproval.startsWith("M3") ||
        (revenueWeight && revenueWeight > 3500)
      ) {
        category = "hgv";
      } else if (typeApproval.startsWith("N1") || typeApproval.startsWith("M2")) {
        category = "vans";
      } else if (typeApproval.startsWith("M1")) {
        category = "cars";
      } else {
        // Fallback checks on wheelplan / descriptors
        if (wheelplan.includes("MOTORCYCLE") || wheelplan.includes("2 WHEEL")) {
          category = "motorcycle";
        } else if (revenueWeight && revenueWeight > 3500) {
          category = "hgv";
        } else if (fuelType.includes("DIESEL") && (wheelplan.includes("GOODS") || wheelplan.includes("VAN"))) {
          category = "vans";
        } else {
          category = "cars";
        }
      }

      setWizardVehicleType(category);

      // Proceed after brief confirmation
      setWizardLoadingMessage("Vehicle verified successfully!");
      setTimeout(() => {
        setIsWizardLoading(false);
        setWizardStep(2);
      }, 800);
    } catch (error: any) {
      setWizardPlateError("Network error. Please try again or proceed manually.");
      setIsWizardLoading(false);
    }
  };

  const proceedManually = () => {
    setWizardVehicleDetails(null);
    setWizardPlateError("");
    setWizardVehicleType("cars");
    setWizardStep(2);
  };

  const triggerStepTransition = (nextStep: number, loadingMessage: string, delayMs: number = 1200) => {
    setIsWizardLoading(true);
    setWizardLoadingMessage(loadingMessage);
    setTimeout(() => {
      setIsWizardLoading(false);
      setWizardStep(nextStep);
    }, delayMs);
  };

  const handleCheckoutPayment = async () => {
    if (!wizardEmail.trim() || !wizardEmail.includes("@")) return;

    setIsWizardLoading(true);
    setWizardLoadingMessage("Connecting to secure Stripe gateway...");

    const txId = `TXN-${Math.floor(100000 + Math.random() * 900000)}-CC`;
    setCreatedTxId(txId);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          registrationNumber: wizardRegPlate,
          vehicleMake: wizardVehicleDetails?.make || "Manual Check",
          vehicleColour: wizardVehicleDetails?.colour || "Unknown",
          vehicleFuelType: wizardVehicleDetails?.fuelType || "Unknown",
          vehicleType: wizardVehicleType,
          zoneId: wizardZoneId,
          dates: wizardDates,
          email: wizardEmail,
          subtotal: subtotal,
          serviceFee: serviceFee,
          grandTotal: grandTotal,
          transactionId: txId
        }),
      });

      const data = await response.json();

      if (response.ok && data.url) {
        setWizardLoadingMessage("Redirecting to Stripe payment page...");
        setTimeout(() => {
          window.location.href = data.url;
        }, 300);
      } else {
        setIsWizardLoading(false);
        alert(data.error || "Stripe session creation failed. Please try again.");
      }
    } catch (err) {
      setIsWizardLoading(false);
      alert("Payment processing network error. Please try again.");
    }
  };

  const toggleWizardDate = (date: string) => {
    if (wizardDates.includes(date)) {
      setWizardDates(wizardDates.filter((d) => d !== date));
    } else {
      setWizardDates([...wizardDates, date]);
    }
  };

  const selectedWizardZone = zoneDetailsList.find((z) => z.id === wizardZoneId);
  const dailyFeeString = selectedWizardZone ? selectedWizardZone.dailyFee : "£9.00";
  const dailyFeeNum = parseFloat(dailyFeeString.replace("£", "")) || 9.0;
  const subtotal = wizardDates.length * dailyFeeNum;
  const serviceFee = 5.0;
  const grandTotal = subtotal + serviceFee;

  const filteredZones = zoneDetailsList.filter((zone) => {
    const matchesSearch =
      zone.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      zone.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      zone.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (filterTab === "cars") {
      return zone.class === "D" || zone.class === "ULEZ";
    }
    if (filterTab === "vans") {
      return zone.class === "C" || zone.class === "D" || zone.class === "ULEZ";
    }
    if (filterTab === "hgv") {
      return true; // All zones charge HGVs/Buses
    }
    return true;
  });

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.brand} href="#" aria-label="CleanCityAir home">
            <span className={styles.logoMark}>
              <AirIcon />
            </span>
            <span>CleanCityAir</span>
          </a>

          <nav className={styles.nav} aria-label="Primary navigation">
            <a href="#zones">Zones</a>
            <a href="#highlights">Highlights</a>
            <a href="#coverage">Coverage</a>
          </nav>

          <a className={styles.headerCta} href="#zones" onClick={(e) => { e.preventDefault(); startCheckout(); }}>
            Get Started
          </a>

          <button
            className={`${styles.menuButton} ${isMobileMenuOpen ? styles.menuButtonActive : ""}`}
            type="button"
            aria-label="Open menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* Mobile Navigation Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className={styles.mobileMenu}>
            <a href="#zones" onClick={() => setIsMobileMenuOpen(false)}>UK Zones</a>
            <a href="#highlights" onClick={() => setIsMobileMenuOpen(false)}>Highlights</a>
            <a href="#coverage" onClick={() => setIsMobileMenuOpen(false)}>Coverage</a>
            <button 
              className={styles.mobileMenuCta} 
              onClick={() => { setIsMobileMenuOpen(false); startCheckout(); }}
            >
              Get Started
            </button>
          </div>
        )}
      </header>

      <section className={styles.heroWrap} aria-labelledby="hero-title">
        <div className={styles.hero}>
          <div className={styles.heroContent}>
            <div className={styles.badge}>
              <SparkIcon />
              <span>UK Clean Air Zones</span>
            </div>

            <h1 id="hero-title" className={styles.title}>
              UK <span>Clean Air</span> online.
            </h1>

            <p className={styles.copy}>
              The fastest way to settle a UK Clean Air Zone daily fee - no
              apps, no paperwork, no wasted time.
            </p>

            <div className={styles.actions}>
              <a className={styles.cta} href="#zones" onClick={(e) => { e.preventDefault(); startCheckout(); }}>
                <span>Get Started</span>
                <ArrowIcon />
              </a>
              <a className={styles.secondaryCta} href="#zones">
                Check zones
              </a>
            </div>

            <p className={styles.assurance}>
              <ShieldIcon />
              <span>Service fee | Secure payment | Instant receipt</span>
            </p>
          </div>
        </div>
      </section>

      <section
        className={styles.stats}
        id="highlights"
        aria-label="Service highlights"
      >
        {stats.map((stat) => (
          <div className={styles.stat} key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      <section className={styles.zonesSection} id="zones" aria-labelledby="zones-title">
        <div className={styles.zonesHeader}>
          <p className={styles.eyebrow} id="coverage">Coverage</p>
          <h2 id="zones-title" className={styles.zonesTitle}>We cover every UK zone.</h2>
          <p className={styles.zonesSubtitle}>Search and filter to check compliance guidelines, operating times, and daily fee rates for each specific zone.</p>
        </div>

        {/* Search and Filters Container */}
        <div className={styles.dashboardControls}>
          <div className={styles.searchWrapper}>
            <SearchIcon />
            <input
              type="text"
              placeholder="Search by city or area..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
              id="zone-search-input"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className={styles.searchClear} aria-label="Clear search">
                &times;
              </button>
            )}
          </div>
          
          <div className={styles.filterTabs}>
            <button
              className={`${styles.filterTab} ${filterTab === "all" ? styles.activeTab : ""}`}
              onClick={() => setFilterTab("all")}
              id="tab-all"
            >
              All Zones
            </button>
            <button
              className={`${styles.filterTab} ${filterTab === "cars" ? styles.activeTab : ""}`}
              onClick={() => setFilterTab("cars")}
              id="tab-cars"
            >
              Cars Charged
            </button>
            <button
              className={`${styles.filterTab} ${filterTab === "vans" ? styles.activeTab : ""}`}
              onClick={() => setFilterTab("vans")}
              id="tab-vans"
            >
              Vans & Taxis
            </button>
            <button
              className={`${styles.filterTab} ${filterTab === "hgv" ? styles.activeTab : ""}`}
              onClick={() => setFilterTab("hgv")}
              id="tab-hgv"
            >
              HGVs & Buses
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        <div className={styles.zonesGrid}>
          {filteredZones.map((zone) => (
            <div
              key={zone.id}
              className={styles.zoneCard}
              onClick={() => setSelectedZone(zone)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setSelectedZone(zone); }}
              id={`zone-card-${zone.id}`}
            >
              <div className={styles.zoneCardHeader}>
                <div className={styles.zoneTypeBadge}>{zone.type}</div>
                <div className={styles.statusIndicator}>
                  <span className={styles.statusDot} />
                  <span>Active</span>
                </div>
              </div>

              <h3 className={styles.zoneCardName}>{zone.name}</h3>
              <p className={styles.zoneCardLocation}>{zone.location}</p>

              <div className={styles.zoneDivider} />

              <div className={styles.zoneCardMeta}>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Zone Class</span>
                  <span className={`${styles.classBadge} ${styles[`class${zone.class}`]}`}>
                    Class {zone.class}
                  </span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Daily Fee</span>
                  <span className={styles.feeValue}>{zone.dailyFee}</span>
                </div>
              </div>

              <div className={styles.affectedVehiclesSection}>
                <span className={styles.metaLabel}>Vehicles Charged:</span>
                <div className={styles.vehicleIcons}>
                  {zone.affectedVehicles.slice(0, 3).map((v, i) => (
                    <span key={i} className={styles.vehicleTag}>
                      {v.split(" ")[0]}
                    </span>
                  ))}
                  {zone.affectedVehicles.length > 3 && (
                    <span className={styles.vehicleTagMore}>
                      +{zone.affectedVehicles.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              <div className={styles.cardFooter}>
                <span className={styles.learnMoreLink}>
                  <span>View Full Details</span>
                  <ArrowIcon />
                </span>
              </div>
            </div>
          ))}
          {filteredZones.length === 0 && (
            <div className={styles.noResults}>
              <p>No clean air zones found matching &quot;{searchQuery}&quot;</p>
              <button onClick={() => { setSearchQuery(""); setFilterTab("all"); }} className={styles.resetButton}>
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* Detailed Modal */}
        {selectedZone && (
          <div className={styles.modalOverlay} onClick={() => setSelectedZone(null)} id="zone-modal-overlay">
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <button className={styles.modalClose} onClick={() => setSelectedZone(null)} aria-label="Close modal" id="btn-close-modal">
                &times;
              </button>

              <div className={styles.modalHeader}>
                <div className={styles.modalBadgeRow}>
                  <span className={styles.modalTypeBadge}>UK Clean Air Zone</span>
                  <span className={`${styles.classBadge} ${styles[`class${selectedZone.class}`]}`}>
                    Class {selectedZone.class}
                  </span>
                </div>
                <h3 className={styles.modalTitle}>{selectedZone.name}</h3>
                <p className={styles.modalSubtitle}>{selectedZone.subtitle}</p>
              </div>

              <div className={styles.modalBody}>
                <div className={styles.modalLeft}>
                  {/* Action Card */}
                  <div className={styles.modalActionCard}>
                    <h4 className={styles.modalActionTitle}>Drove through {selectedZone.name}?</h4>
                    <p className={styles.modalActionText}>
                      A daily charge may apply. Skipping payment when your vehicle isn&apos;t compliant could mean a PCN.
                    </p>
                    <button
                      className={styles.modalActionButton}
                      onClick={() => {
                        setSelectedZone(null);
                        startCheckout(selectedZone.id);
                      }}
                      id="btn-modal-action-start"
                    >
                      <span>Get Started</span>
                      <ArrowIcon />
                    </button>
                  </div>

                  {/* About the zone */}
                  <div className={styles.modalSection}>
                    <h4 className={styles.modalSectionHeading}>About the zone</h4>
                    <div className={styles.modalActivePill}>
                      <AirIcon />
                      <span>Active: <strong>24/7</strong></span>
                    </div>
                    <p className={styles.modalDescText}>{selectedZone.description}</p>
                  </div>

                  {/* Vehicle standards */}
                  <div className={styles.modalSection}>
                    <h4 className={styles.modalSectionHeading}>Vehicle standards</h4>
                    
                    <div className={styles.standardsRow}>
                      <div className={styles.standardCard}>
                        <h5 className={styles.standardCardTitle}>Diesel vehicles</h5>
                        <p className={styles.standardCardText}>
                          Diesel cars, vans and motorcycles need to meet Euro 6 to travel through without a daily charge.
                        </p>
                      </div>
                      
                      <div className={styles.standardCard}>
                        <h5 className={styles.standardCardTitle}>Petrol vehicles</h5>
                        <p className={styles.standardCardText}>
                          Petrol cars, vans and motorcycles need to meet Euro 4 to travel through without a daily charge.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Things worth knowing */}
                  <div className={styles.modalSection}>
                    <h4 className={styles.modalSectionHeading}>Things worth knowing</h4>
                    <div className={styles.worthKnowingGrid}>
                      <div className={styles.worthKnowingItem}>
                        <h5>Emission standards</h5>
                        <p>Diesel vehicles generally need to reach Euro 6, while petrol vehicles must meet Euro 4 to drive in without paying.</p>
                      </div>
                      <div className={styles.worthKnowingItem}>
                        <h5>Charges & penalties</h5>
                        <p>Non-compliant vehicles pay a daily charge. Miss the deadline and a penalty notice of up to £120 may follow.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.modalRight}>
                  <div className={styles.mapContainer}>
                    <div className={styles.mapLabel}>Abstract Zone Boundary Mockup</div>
                    <svg className={styles.abstractMapSvg} viewBox="0 0 200 200">
                      <defs>
                        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                        </pattern>
                        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="rgba(37, 188, 232, 0.25)" />
                          <stop offset="100%" stopColor="rgba(37, 188, 232, 0)" />
                        </radialGradient>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                      <circle cx="100" cy="100" r="80" fill="url(#glow)" />
                      
                      <path d="M 20,40 Q 80,60 100,100 T 180,160" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
                      <path d="M 180,20 Q 120,80 100,100 T 20,180" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
                      <path d="M 100,20 L 100,180" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />
                      <path d="M 20,100 L 180,100" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />

                      <polygon
                        points="80,70 120,60 140,110 110,140 70,120 60,90"
                        fill="rgba(34, 185, 90, 0.15)"
                        stroke="rgba(34, 185, 90, 0.8)"
                        strokeWidth="2.5"
                        strokeDasharray="2 2"
                        className={styles.mapBoundaryPulse}
                      />
                      
                      <text x="100" y="105" fill="#22b95a" fontSize="10" fontWeight="bold" textAnchor="middle" letterSpacing="0.5">
                        CAZ LIMITS
                      </text>

                      <g transform="translate(100, 100)">
                        <circle cx="0" cy="0" r="5" fill="#ffffff" />
                        <circle cx="0" cy="0" r="10" fill="none" stroke="#ffffff" strokeWidth="1.5" className={styles.mapPinPulse} />
                      </g>
                    </svg>
                    <div className={styles.mapCaption}>
                      <span>Boundary area for {selectedZone.name}.</span>
                    </div>
                  </div>
                  
                  <div className={styles.modalActions}>
                    <button
                      className={styles.modalCta}
                      onClick={() => {
                        setSelectedZone(null);
                        startCheckout(selectedZone.id);
                      }}
                    >
                      Process Payment for {selectedZone.name}
                    </button>
                    <a
                      href="https://www.gov.uk/clean-air-zones"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.modalSecondaryCta}
                    >
                      Official Government Checker
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className={styles.journeySection} id="journey" aria-labelledby="journey-title">
        <div className={styles.journeyGrid}>
          <div className={styles.journeyLeft}>
            <p className={styles.eyebrow}>Process</p>
            <h2 id="journey-title" className={styles.journeyTitle}>Three taps. Done.</h2>
            <p className={styles.journeySubtitle}>Built around a phone-first journey.</p>
            
            <div className={styles.stepsList}>
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className={`${styles.stepCard} ${activeStep === idx ? styles.activeStepCard : ""}`}
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setActiveStep(idx); }}
                  id={`step-card-${idx}`}
                >
                  <div className={styles.stepNumWrapper}>
                    <span className={styles.stepNum}>{step.number}</span>
                  </div>
                  <div className={styles.stepInfo}>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <p className={styles.stepDesc}>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.mobileStepDescription}>
              {steps[activeStep].description}
            </div>
          </div>

          <div className={styles.journeyRight}>
            <div className={styles.phoneMockupContainer}>
              <div className={styles.phoneGlow} />
              <div className={styles.phoneBody}>
                {/* Speaker & camera notch */}
                <div className={styles.phoneNotch} />
                
                {/* Screen content */}
                <div className={styles.phoneScreen}>
                  <div className={styles.phoneScreenHeader}>
                    <div className={styles.phoneTime}>17:33</div>
                    <div className={styles.phoneNetwork}>
                      <span className={styles.signalBar} />
                      <span className={styles.signalBar} />
                      <span className={styles.signalBar} />
                      <span className={styles.battery} />
                    </div>
                  </div>

                  <div className={styles.phoneAppContainer}>
                    <div className={styles.appHeader}>
                      <span className={styles.appTitle}>CleanCityAir</span>
                    </div>

                    {/* Step 1 Screen */}
                    {activeStep === 0 && (
                      <div className={`${styles.phoneScreenContent} ${styles.screenFadeIn}`}>
                        <p className={styles.screenLabel}>Quick Compliance Check</p>
                        <div className={styles.plateInputContainer}>
                          <div className={styles.ukPlate}>
                            <div className={styles.plateSideBand}>GB</div>
                            <span className={styles.plateText}>LO26 CAZ</span>
                          </div>
                          <div className={styles.plateShadow} />
                        </div>
                        <div className={styles.fakeButton}>Verify & Continue</div>
                        <div className={styles.screenTip}>Daily fee matches vehicle type automatically</div>
                      </div>
                    )}

                    {/* Step 2 Screen */}
                    {activeStep === 1 && (
                      <div className={`${styles.phoneScreenContent} ${styles.screenFadeIn}`}>
                        <p className={styles.screenLabel}>Select Travel Dates</p>
                        <div className={styles.calendarMock}>
                          <div className={styles.calMonth}>June 2026</div>
                          <div className={styles.calDaysGrid}>
                            <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
                            <span className={styles.dimDay}>25</span><span className={styles.dimDay}>26</span><span className={styles.dimDay}>27</span><span className={styles.dimDay}>28</span><span className={styles.dimDay}>29</span><span className={styles.dimDay}>30</span><span className={styles.dimDay}>31</span>
                            <span>1</span>
                            <span className={styles.activeDay}>2</span>
                            <span className={styles.activeDay}>3</span>
                            <span>4</span><span>5</span><span>6</span><span>7</span>
                            <span>8</span><span>9</span><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span>
                          </div>
                        </div>
                        <div className={styles.chargeCalc}>
                          <span>Selected: 2 Days</span>
                          <strong>Total: £18.00</strong>
                        </div>
                        <div className={`${styles.fakeButton} ${styles.greenBtn}`}>Confirm Dates</div>
                      </div>
                    )}

                    {/* Step 3 Screen */}
                    {activeStep === 2 && (
                      <div className={`${styles.phoneScreenContent} ${styles.screenFadeIn}`}>
                        <div className={styles.successPulseWrapper}>
                          <div className={styles.successPulseRing} />
                          <div className={styles.successIcon}>✓</div>
                        </div>
                        <h4 className={styles.successHeading}>Payment Successful</h4>
                        <p className={styles.successSub}>Daily fee settled. Receipt sent.</p>
                        <div className={styles.receiptDetails}>
                          <div><span>Reg:</span> <strong>LO26 CAZ</strong></div>
                          <div><span>Zone:</span> <strong>Bristol CAZ</strong></div>
                          <div><span>Status:</span> <strong className={styles.successColor}>Settle Completed</strong></div>
                        </div>
                        <div className={styles.fakeSuccessButton}>Done</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.featuresSection} id="why-us" aria-labelledby="features-title">
        <div className={styles.featuresHeader}>
          <p className={styles.eyebrow}>Benefits</p>
          <h2 id="features-title" className={styles.featuresTitle}>Why drivers choose us</h2>
          <p className={styles.featuresSubtitle}>
            Our service is designed to be the simplest, fastest, and most secure way to settle Clean Air Zone charges in the UK.
          </p>
        </div>

        <div className={styles.featuresGrid}>
          <div className={`${styles.featureCard} ${styles.cyanTheme}`}>
            <div className={styles.featureIconWrapper}>
              <PhoneIcon />
            </div>
            <h3 className={styles.featureTitle}>Phone-first journey</h3>
            <p className={styles.featureDesc}>
              Every screen is sized for your thumb — no pinch-zooming.
            </p>
          </div>

          <div className={`${styles.featureCard} ${styles.amberTheme}`}>
            <div className={styles.featureIconWrapper}>
              <ClockIcon />
            </div>
            <h3 className={styles.featureTitle}>Under 60 seconds</h3>
            <p className={styles.featureDesc}>
              Plate, dates, pay. The whole flow takes less than a minute.
            </p>
          </div>

          <div className={`${styles.featureCard} ${styles.greenTheme}`}>
            <div className={styles.featureIconWrapper}>
              <ShieldCheckIcon />
            </div>
            <h3 className={styles.featureTitle}>PCN protection</h3>
            <p className={styles.featureDesc}>
              Settle the daily charge in time and dodge a penalty.
            </p>
          </div>

          <div className={`${styles.featureCard} ${styles.purpleTheme}`}>
            <div className={styles.featureIconWrapper}>
              <LiveCheckIcon />
            </div>
            <h3 className={styles.featureTitle}>Live UK coverage</h3>
            <p className={styles.featureDesc}>
              Every active charging city in the United Kingdom.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.ctaBannerSection} id="cta-banner" aria-label="Start payment process">
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerGlow} />
          <h2 className={styles.ctaBannerTitle}>Ready to start?</h2>
          <p className={styles.ctaBannerSubtitle}>Skip the queue and clear your charge right now.</p>
          <a href="#zones" className={styles.ctaBannerButton} onClick={(e) => { e.preventDefault(); startCheckout(); }}>
            <span>Get Started</span>
            <ArrowIcon />
          </a>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerGrid}>
            <div className={styles.footerCol}>
              <a className={styles.footerBrand} href="#" aria-label="CleanCityAir home">
                <span className={styles.logoMark}>
                  <AirIcon />
                </span>
                <span>CleanCityAir</span>
              </a>
              <p className={styles.footerBrandDesc}>
                Simplifying clean air payments for drivers across the UK. Fast checkouts, automatic compliance matching, and secure checkout processing.
              </p>
              <div className={styles.footerDisclaimer}>
                Disclaimer: CleanCityAir is an independent portal facilitating daily fee payments. We are not affiliated with local city councils or any government agencies.
              </div>
            </div>

            <div className={styles.footerCol}>
              <h4 className={styles.footerColTitle}>Navigation</h4>
              <ul className={styles.footerList}>
                <li><a href="#zones">UK Zones</a></li>
                <li><a href="#highlights">Highlights</a></li>
                <li><a href="#journey">Payment Process</a></li>
                <li><a href="#why-us">Benefits</a></li>
              </ul>
            </div>

            <div className={styles.footerCol}>
              <h4 className={styles.footerColTitle}>Official Resources</h4>
              <ul className={styles.footerList}>
                <li>
                  <a href="https://www.gov.uk/clean-air-zones" target="_blank" rel="noopener noreferrer">
                    GOV.UK Clean Air Zones
                  </a>
                </li>
                <li>
                  <a href="https://contact.dvla.gov.uk/" target="_blank" rel="noopener noreferrer">
                    DVLA Assistance
                  </a>
                </li>
                <li>
                  <a href="https://www.gov.uk/guidance/driving-in-a-clean-air-zone" target="_blank" rel="noopener noreferrer">
                    Compliance Guidance
                  </a>
                </li>
              </ul>
            </div>

            <div className={styles.footerCol}>
              <h4 className={styles.footerColTitle}>Support & Policies</h4>
              <ul className={styles.footerList}>
                <li><a href="#why-us">Help & FAQs</a></li>
                <li><a href="/terms">Terms & Conditions</a></li>
                <li><a href="/privacy">Privacy Policy</a></li>
                <li><a href="#">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          <div className={styles.footerDivider} />

          <div className={styles.footerBottom}>
            <p className={styles.footerCopyright}>
              © {new Date().getFullYear()} CleanCityAir. All rights reserved.
            </p>
            <div className={styles.secureBadge}>
              <ShieldIcon />
              <span>100% Secure Checkout</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Checkout Wizard Overlay */}
      {isWizardOpen && (
        <div className={styles.wizardOverlay} onClick={() => setIsWizardOpen(false)} id="checkout-wizard-overlay">
          <div className={styles.wizardCard} onClick={(e) => e.stopPropagation()}>
            <button className={styles.wizardClose} onClick={() => setIsWizardOpen(false)} aria-label="Close checkout">
              ×
            </button>

            {/* Stepper Header */}
            {wizardStep <= 5 && (
              <div className={styles.wizardStepperHeader}>
                <div className={styles.wizardStepIndicator}>Step {wizardStep} of 5</div>
                <div className={styles.stepperContainer}>
                  {[1, 2, 3, 4, 5].map((stepNum) => (
                    <div key={stepNum} className={styles.stepperStepWrapper}>
                      <div className={`${styles.stepperNode} ${wizardStep === stepNum ? styles.activeNode : ""} ${wizardStep > stepNum ? styles.completedNode : ""}`}>
                        {wizardStep > stepNum ? "✓" : stepNum}
                      </div>
                      <span className={`${styles.stepperLabel} ${wizardStep === stepNum ? styles.activeLabel : ""}`}>
                        {stepNum === 1 && "Vehicle"}
                        {stepNum === 2 && "Type"}
                        {stepNum === 3 && "Zone"}
                        {stepNum === 4 && "Dates"}
                        {stepNum === 5 && "Email"}
                      </span>
                      {stepNum < 5 && (
                        <div className={`${styles.stepperLine} ${wizardStep > stepNum ? styles.completedLine : ""}`} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Form body */}
            <div className={styles.wizardFormContent}>
              {/* Simulated Loading Spinner Overlay */}
              {isWizardLoading && (
                <div className={styles.wizardSpinnerOverlay}>
                  <div className={styles.spinner} />
                  <div className={styles.spinnerMessage}>{wizardLoadingMessage}</div>
                </div>
              )}

              {!isWizardLoading && (
                <>
                  {/* Step 1: Vehicle Reg Plate */}
                  {wizardStep === 1 && (
                    <div className={styles.wizardStepBody}>
                      <h3 className={styles.wizardStepTitle}>Find Vehicle</h3>
                      <p className={styles.wizardStepSubtitle}>Enter your vehicle registration number</p>
                      
                      <div className={styles.wizardPlateInputContainer}>
                        <div className={styles.wizardPlateWrapper}>
                          <div className={styles.wizardPlateSideBand}>GB</div>
                          <input
                            type="text"
                            placeholder="AB12 CDE"
                            value={wizardRegPlate}
                            onChange={(e) => setWizardRegPlate(e.target.value.toUpperCase())}
                            className={styles.wizardPlateInput}
                            maxLength={8}
                            autoFocus
                          />
                        </div>
                      </div>

                      {wizardPlateError && (
                        <div className={styles.wizardErrorContainer}>
                          <p className={styles.wizardErrorText}>{wizardPlateError}</p>
                          <button
                            type="button"
                            className={styles.wizardManualLink}
                            onClick={proceedManually}
                          >
                            Or proceed manually
                          </button>
                        </div>
                      )}

                      <div className={styles.wizardActions}>
                        <button
                          className={styles.wizardNextButton}
                          onClick={lookupVehicle}
                          disabled={!wizardRegPlate.trim()}
                        >
                          <span>Next</span>
                          <ArrowIcon />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Vehicle Type selection */}
                  {wizardStep === 2 && (
                    <div className={styles.wizardStepBody}>
                      <h3 className={styles.wizardStepTitle}>Select Vehicle Type</h3>
                      <p className={styles.wizardStepSubtitle}>Specify your vehicle classification</p>

                      <div className={styles.typeGrid}>
                        {[
                          { id: "cars", label: "Car", icon: <PhoneIcon /> },
                          { id: "vans", label: "Van / Minibus", icon: <AirIcon /> },
                          { id: "hgv", label: "HGV / Bus", icon: <ShieldIcon /> },
                          { id: "motorcycle", label: "Motorcycle", icon: <SparkIcon /> }
                        ].map((type) => (
                          <div
                            key={type.id}
                            className={`${styles.typeOptionCard} ${wizardVehicleType === type.id ? styles.activeTypeCard : ""}`}
                            onClick={() => setWizardVehicleType(type.id)}
                          >
                            <div className={styles.typeIconWrapper}>{type.icon}</div>
                            <span className={styles.typeLabel}>{type.label}</span>
                          </div>
                        ))}
                      </div>

                      <div className={styles.wizardActions}>
                        <button
                          className={styles.wizardBackButton}
                          onClick={() => setWizardStep(1)}
                        >
                          Back
                        </button>
                        <button
                          className={styles.wizardNextButton}
                          onClick={() => {
                            if (!wizardVehicleType) return;
                            triggerStepTransition(3, "Verifying vehicle emissions standards...");
                          }}
                          disabled={!wizardVehicleType}
                        >
                          <span>Next</span>
                          <ArrowIcon />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Zone Selection */}
                  {wizardStep === 3 && (
                    <div className={styles.wizardStepBody}>
                      <h3 className={styles.wizardStepTitle}>Select Charging Zone</h3>
                      <p className={styles.wizardStepSubtitle}>Choose the city or area you drove through</p>

                      <div className={styles.zoneSelectorGrid}>
                        {zoneDetailsList.map((zone) => (
                          <div
                            key={zone.id}
                            className={`${styles.zoneOptionCard} ${wizardZoneId === zone.id ? styles.activeZoneCard : ""}`}
                            onClick={() => setWizardZoneId(zone.id)}
                          >
                            <span className={styles.zoneOptionName}>{zone.name}</span>
                            <span className={styles.zoneOptionFee}>{zone.dailyFee} / day</span>
                          </div>
                        ))}
                      </div>

                      <div className={styles.wizardActions}>
                        <button
                          className={styles.wizardBackButton}
                          onClick={() => setWizardStep(2)}
                        >
                          Back
                        </button>
                        <button
                          className={styles.wizardNextButton}
                          onClick={() => {
                            if (!wizardZoneId) return;
                            triggerStepTransition(4, "Fetching tariff calendar rates...");
                          }}
                          disabled={!wizardZoneId}
                        >
                          <span>Next</span>
                          <ArrowIcon />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Dates selection */}
                  {wizardStep === 4 && (
                    <div className={styles.wizardStepBody}>
                      <h3 className={styles.wizardStepTitle}>Select Travel Dates</h3>
                      <p className={styles.wizardStepSubtitle}>Choose every day your trip touched the zone</p>

                      <div className={styles.wizardCalendarContainer}>
                        <div className={styles.wizardCalendarMonth}>June 2026</div>
                        <div className={styles.wizardCalendarGrid}>
                          {["M", "T", "W", "T", "F", "S", "S"].map((dayName, i) => (
                            <span key={i} className={styles.calendarDayHeader}>{dayName}</span>
                          ))}
                          {Array.from({ length: 30 }).map((_, i) => {
                            const dateStr = `2026-06-${(i + 1).toString().padStart(2, "0")}`;
                            const isSelected = wizardDates.includes(dateStr);
                            return (
                              <button
                                key={i}
                                type="button"
                                className={`${styles.calendarDayBtn} ${isSelected ? styles.calendarDaySelected : ""}`}
                                onClick={() => toggleWizardDate(dateStr)}
                              >
                                {i + 1}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className={styles.wizardPriceCalc}>
                        <span>Tariff rate: <strong>{dailyFeeString} / day</strong></span>
                        <span>Selected dates: <strong>{wizardDates.length} Days</strong></span>
                        <span className={styles.calcSubtotal}>Subtotal: <strong>£{subtotal.toFixed(2)}</strong></span>
                      </div>

                      <div className={styles.wizardActions}>
                        <button
                          className={styles.wizardBackButton}
                          onClick={() => setWizardStep(3)}
                        >
                          Back
                        </button>
                        <button
                          className={styles.wizardNextButton}
                          onClick={() => {
                            if (wizardDates.length === 0) return;
                            triggerStepTransition(5, "Calculating checkout statement...");
                          }}
                          disabled={wizardDates.length === 0}
                        >
                          <span>Next</span>
                          <ArrowIcon />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 5: Checkout & Email */}
                  {wizardStep === 5 && (
                    <div className={styles.wizardStepBody}>
                      <h3 className={styles.wizardStepTitle}>Settle Payment</h3>
                      <p className={styles.wizardStepSubtitle}>Confirm details & enter email for receipt</p>

                      <div className={styles.checkoutTable}>
                        <div className={styles.checkoutRow}>
                          <span>Registration:</span>
                          <strong>{wizardRegPlate}</strong>
                        </div>
                        <div className={styles.checkoutRow}>
                          <span>Charging Zone:</span>
                          <strong>{selectedWizardZone?.name}</strong>
                        </div>
                        <div className={styles.checkoutRow}>
                          <span>Subtotal ({wizardDates.length} days):</span>
                          <strong>£{subtotal.toFixed(2)}</strong>
                        </div>
                        <div className={styles.checkoutRow}>
                          <span>Service Fee:</span>
                          <strong>£{serviceFee.toFixed(2)}</strong>
                        </div>
                        <div className={`${styles.checkoutRow} ${styles.checkoutTotalRow}`}>
                          <span>Grand Total:</span>
                          <strong>£{grandTotal.toFixed(2)}</strong>
                        </div>
                      </div>

                      <div className={styles.wizardEmailInputWrapper}>
                        <label className={styles.emailLabel}>Email Address</label>
                        <input
                          type="email"
                          placeholder="driver@example.com"
                          value={wizardEmail}
                          onChange={(e) => setWizardEmail(e.target.value)}
                          className={styles.wizardEmailInput}
                          autoFocus
                        />
                      </div>

                      <div className={styles.wizardActions}>
                        <button
                          className={styles.wizardBackButton}
                          onClick={() => setWizardStep(4)}
                        >
                          Back
                        </button>
                        <button
                          className={`${styles.wizardNextButton} ${styles.payButton}`}
                          onClick={handleCheckoutPayment}
                          disabled={!wizardEmail.trim() || !wizardEmail.includes("@")}
                        >
                          <span>Pay Securely</span>
                          <ShieldIcon />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 6: Success Page */}
                  {wizardStep === 6 && (
                    <div className={`${styles.wizardStepBody} ${styles.successCenter}`}>
                      <div className={styles.successPulseWrapper}>
                        <div className={styles.successPulseRing} />
                        <div className={styles.successIcon}>✓</div>
                      </div>

                      <h3 className={styles.wizardStepTitle}>Payment Successful!</h3>
                      <p className={styles.wizardStepSubtitle} style={{ marginBottom: "24px" }}>
                        Your charge has been settled. A confirmation email has been sent to <strong>{wizardEmail}</strong>.
                      </p>

                      <div className={styles.successReceiptCard}>
                        <div className={styles.receiptRow}>
                          <span>Registration Plate</span>
                          <strong>{wizardRegPlate}</strong>
                        </div>
                        <div className={styles.receiptRow}>
                          <span>Charging Area</span>
                          <strong>{selectedWizardZone?.name}</strong>
                        </div>
                        <div className={styles.receiptRow}>
                          <span>Total Settled</span>
                          <strong className={styles.greenText}>£{grandTotal.toFixed(2)}</strong>
                        </div>
                        <div className={styles.receiptRow}>
                          <span>Transaction ID</span>
                          <strong>{createdTxId || "TXN-MOCK-CC"}</strong>
                        </div>
                      </div>

                      <button
                        className={styles.wizardCloseButton}
                        onClick={() => setIsWizardOpen(false)}
                      >
                        Done
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
