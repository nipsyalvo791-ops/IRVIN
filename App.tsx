import { useEffect, useMemo, useRef, useState } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

const defaultSiteData = {
  hero: {
    tag: "Aurelian Voyages",
    headline: "Travel designed to be almost unseen.",
    description: "Bespoke journeys for private clients who value rare access, precise timing, and the quiet confidence of a deeply personal itinerary.",
    bgImage: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2400&q=90",
  },
  about: {
    title: "Behind the Gates of Aurelian",
    story: "Founded as a private collective for families requiring discrete coordination, Aurelian creates routes that omit nothing except delays. We do not source from lists. We vet access pathways in person.",
    team: "Coordinated by a strict circle of five legacy travel planners, maritime officers, and security escorts.",
  },
  contact: {
    email: "office@aurelianvoyages.com",
    phone: "+44 20 7946 0192",
    address: "Mayfair, London, W1J 7JZ",
  },
  collections: [
    {
      title: "Private Jet Charters",
      description: "Point-to-point aviation arranged around your rhythm, with private terminals, discreet transfers, and no waiting rooms.",
      image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1400&q=85",
    },
    {
      title: "Hidden Gems",
      description: "Unpublished villas, conservation lodges, and remote cultural access curated for travelers who prefer the unlisted door.",
      image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1400&q=85",
    },
    {
      title: "Yacht Expeditions",
      description: "Mediterranean crossings, polar tenders, and island routes shaped by weather, privacy, and impeccable crews.",
      image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1400&q=85",
    },
  ],
  services: [
    {
      title: "24/7 Concierge",
      description: "A human team, not a queue, prepared to adjust routes, reservations, and arrivals as your days unfold.",
    },
    {
      title: "Personalized Itineraries",
      description: "Each journey begins with your pace, privacy preferences, rituals, and the moments that cannot be repeated.",
    },
    {
      title: "Private Access",
      description: "After-hours museums, closed estates, chef-hosted tables, remote guides, and invitations rarely published.",
    },
  ],
  journeys: [
    {
      title: "A terrace above Lake Como",
      location: "Italy",
      image: "https://images.unsplash.com/photo-1513581166391-887a96ddeafd?auto=format&fit=crop&w=1200&q=85",
      span: "md:row-span-2",
    },
    {
      title: "Silent mornings in Kyoto",
      location: "Japan",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85",
      span: "",
    },
    {
      title: "Aegean by private sail",
      location: "Greece",
      image: "https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?auto=format&fit=crop&w=1200&q=85",
      span: "",
    },
    {
      title: "Dawn over the dunes",
      location: "Morocco",
      image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=85",
      span: "",
    },
    {
      title: "Patagonian stillness",
      location: "Chile",
      image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85",
      span: "md:row-span-2",
    },
  ],
  testimonials: [
    {
      quote: "Aurelian handles logistical planning with precision. Our European itineraries are perfectly timed.",
      author: "V. Sterling",
      role: "Founding Partner",
    },
    {
      quote: "Accessing estates closed to the public completely reframes what leisure feels like.",
      author: "Helena R.",
      role: "Private Collector",
    },
  ],
  metrics: [
    { value: "140+", label: "Vetted Havens" },
    { value: "24h", label: "Ground Support" },
    { value: "12", label: "Flight Alliances" },
  ],
  security: {
    memberPin: "2026",
  },
};

function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-[1000ms] ease-[cubic-bezier(.16,1,.3,1)] ${
        visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// Analytics Spreadsheet Tools Component
function WorksheetAnalytics({ inquiries }: { inquiries: any[] }) {
  const [gridData, setGridData] = useState<string[][]>([
    ["Route Segment", "Est. Distance (nm)", "Base Cost ($)", "VIP Uplift", "Total Segment ($)"],
    ["Charter 101-London", "1200", "14500", "0.25", "18125"],
    ["Villa Amalfi", "450", "28000", "0.30", "36400"],
    ["Yacht crossing", "600", "45000", "0.15", "51750"],
    ["Ground Security", "0", "8000", "0.10", "8800"],
    ["Total", "", "", "", "115075"],
  ]);

  const [activeCell, setActiveCell] = useState<{ r: number; c: number } | null>(null);

  const updateCell = (r: number, c: number, val: string) => {
    const next = [...gridData];
    next[r] = [...next[r]];
    next[r][c] = val;

    // Recalculate totals
    let runningTotal = 0;
    for (let i = 1; i < next.length - 1; i++) {
      const base = parseFloat(next[i][2]) || 0;
      const uplift = parseFloat(next[i][3]) || 0;
      const rowTotal = base + base * uplift;
      next[i][4] = rowTotal.toFixed(0);
      runningTotal += rowTotal;
    }
    next[next.length - 1][4] = runningTotal.toFixed(0);
    setGridData(next);
  };

  // Math stats for analytics
  const analyticsCalculations = useMemo(() => {
    const totalInquiries = inquiries.length;
    const moodCounts = inquiries.reduce((acc: any, curr) => {
      acc[curr.mood] = (acc[curr.mood] || 0) + 1;
      return acc;
    }, {});

    const topMood = Object.keys(moodCounts).reduce(
      (a, b) => (moodCounts[a] > moodCounts[b] ? a : b),
      "No Data"
    );

    // Predictive margin
    const projectedRevenue = totalInquiries * 85000;
    const grossProfitMargin = projectedRevenue * 0.22;

    return { totalInquiries, topMood, projectedRevenue, grossProfitMargin };
  }, [inquiries]);

  return (
    <div className="space-y-10">
      <div>
        <h4 className="font-serif text-2xl text-[#ffffff] mb-2">Predictive Math Analytics</h4>
        <p className="font-sans text-xs text-[#f7f4ed]/50 uppercase tracking-widest mb-6">
          Aggregate analysis of standard lead valuations
        </p>
        <div className="grid gap-6 sm:grid-cols-4 text-center">
          <div className="bg-[#1a1a18] border border-[#f7f4ed]/5 p-5">
            <span className="block font-serif text-3xl text-[#d9b87a]">
              {analyticsCalculations.totalInquiries}
            </span>
            <span className="mt-2 block font-sans text-[0.6rem] uppercase tracking-widest text-[#f7f4ed]/40">
              Active Inquiries
            </span>
          </div>
          <div className="bg-[#1a1a18] border border-[#f7f4ed]/5 p-5">
            <span className="block font-sans text-sm font-semibold truncate text-[#ffffff] pt-2">
              {analyticsCalculations.topMood}
            </span>
            <span className="mt-4 block font-sans text-[0.6rem] uppercase tracking-widest text-[#f7f4ed]/40">
              Target Segment Focus
            </span>
          </div>
          <div className="bg-[#1a1a18] border border-[#f7f4ed]/5 p-5">
            <span className="block font-serif text-3xl text-[#d9b87a]">
              ${analyticsCalculations.projectedRevenue.toLocaleString()}
            </span>
            <span className="mt-2 block font-sans text-[0.6rem] uppercase tracking-widest text-[#f7f4ed]/40">
              Projected Intake
            </span>
          </div>
          <div className="bg-[#1a1a18] border border-[#f7f4ed]/5 p-5">
            <span className="block font-serif text-3xl text-emerald-400">
              ${analyticsCalculations.grossProfitMargin.toLocaleString()}
            </span>
            <span className="mt-2 block font-sans text-[0.6rem] uppercase tracking-widest text-[#f7f4ed]/40">
              Calculated Margin (22%)
            </span>
          </div>
        </div>
      </div>

      <div>
        <h4 className="font-serif text-2xl text-[#ffffff] mb-2">Charter Cost Worksheet</h4>
        <p className="font-sans text-xs text-[#f7f4ed]/50 uppercase tracking-widest mb-6">
          Real-time dynamic formulation ledger. Click cells to modify.
        </p>
        <div className="overflow-x-auto border border-[#f7f4ed]/10 bg-[#1a1a18]">
          <table className="w-full border-collapse font-sans text-xs text-[#f7f4ed]/80">
            <thead>
              <tr className="bg-[#111111] text-[#d9b87a] border-b border-[#f7f4ed]/10">
                {gridData[0].map((heading, cIdx) => (
                  <th key={cIdx} className="p-3 text-left font-semibold tracking-wider border-r border-[#f7f4ed]/5">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {gridData.slice(1).map((row, rIdx) => {
                const actualRowIdx = rIdx + 1;
                const isTotalRow = actualRowIdx === gridData.length - 1;

                return (
                  <tr
                    key={actualRowIdx}
                    className={`border-b border-[#f7f4ed]/5 hover:bg-[#ffffff]/5 ${
                      isTotalRow ? "bg-[#111111] text-[#ffffff] font-semibold border-t-2 border-[#d9b87a]/20" : ""
                    }`}
                  >
                    {row.map((cell, cIdx) => {
                      const isEditable = cIdx > 0 && cIdx < 4 && !isTotalRow;
                      const isCellActive = activeCell?.r === actualRowIdx && activeCell?.c === cIdx;

                      return (
                        <td
                          key={cIdx}
                          className={`p-3 border-r border-[#f7f4ed]/5 ${isEditable ? "cursor-pointer" : ""}`}
                          onClick={() => {
                            if (isEditable) setActiveCell({ r: actualRowIdx, c: cIdx });
                          }}
                        >
                          {isCellActive ? (
                            <input
                              type="text"
                              value={cell}
                              autoFocus
                              onChange={(e) => updateCell(actualRowIdx, cIdx, e.target.value)}
                              onBlur={() => setActiveCell(null)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") setActiveCell(null);
                              }}
                              className="w-full bg-[#111111] border border-[#d9b87a] px-2 py-1 text-[#f7f4ed] focus:outline-none"
                            />
                          ) : (
                            <span>
                              {cIdx === 2 || cIdx === 4
                                ? `$${parseFloat(cell).toLocaleString() || cell}`
                                : cIdx === 3
                                ? `${(parseFloat(cell) * 100).toFixed(0)}%`
                                : cell}
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [memberOpen, setMemberOpen] = useState(false);
  const [adminAuthOpen, setAdminAuthOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminTab, setAdminTab] = useState<"content" | "inquiries" | "analytics" | "settings">("content");

  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [memberPinInput, setMemberPinInput] = useState("");

  // Inquiries local persistence
  const [inquiries, setInquiries] = useState<any[]>(() => {
    const saved = localStorage.getItem("aurelian_inquiries");
    return saved ? JSON.parse(saved) : [];
  });

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    mood: "Remote coastline",
    timeline: "",
    details: "",
  });
  const [formSuccess, setFormSuccess] = useState(false);

  // Site general details persistence
  const [siteData, setSiteData] = useState(() => {
    const saved = localStorage.getItem("aurelian_site_data_v4");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { ...defaultSiteData, ...parsed };
      } catch (e) {
        return defaultSiteData;
      }
    }
    return defaultSiteData;
  });

  const currentYear = useMemo(() => new Date().getFullYear(), []);

  useEffect(() => {
    const shouldLock = menuOpen || memberOpen || adminAuthOpen || adminOpen;
    document.body.style.overflow = shouldLock ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, memberOpen, adminAuthOpen, adminOpen]);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "2026") {
      setAdminAuthOpen(false);
      setAdminOpen(true);
      setAuthError("");
      setPassword("");
    } else {
      setAuthError("Credentials invalid. Access blocked.");
    }
  };

  const handleMemberLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (memberPinInput === siteData.security.memberPin) {
      alert("Credentials verified. Entering the Private Portfolio.");
      setMemberOpen(false);
      setMemberPinInput("");
    } else {
      alert("Verification Code Invalid.");
    }
  };

  const saveToStorage = (updatedData: typeof siteData) => {
    setSiteData(updatedData);
    localStorage.setItem("aurelian_site_data_v4", JSON.stringify(updatedData));
  };

  const submitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email) return;

    const newInquiry = {
      ...formState,
      id: Date.now(),
      date: new Date().toLocaleString(),
    };

    const updated = [newInquiry, ...inquiries];
    setInquiries(updated);
    localStorage.setItem("aurelian_inquiries", JSON.stringify(updated));

    setFormSuccess(true);
    setFormState({ name: "", email: "", mood: "Remote coastline", timeline: "", details: "" });
    setTimeout(() => setFormSuccess(false), 5000);
  };

  const deleteInquiry = (id: number) => {
    const updated = inquiries.filter((item) => item.id !== id);
    setInquiries(updated);
    localStorage.setItem("aurelian_inquiries", JSON.stringify(updated));
  };

  // Content Handlers
  const handleHeroChange = (key: keyof typeof siteData.hero, value: string) => {
    const updated = { ...siteData, hero: { ...siteData.hero, [key]: value } };
    saveToStorage(updated);
  };

  const handleAboutChange = (key: keyof typeof siteData.about, value: string) => {
    const updated = { ...siteData, about: { ...siteData.about, [key]: value } };
    saveToStorage(updated);
  };

  const handleContactChange = (key: keyof typeof siteData.contact, value: string) => {
    const updated = { ...siteData, contact: { ...siteData.contact, [key]: value } };
    saveToStorage(updated);
  };

  const updateCollection = (index: number, key: string, value: string) => {
    const updatedCollections = [...siteData.collections];
    updatedCollections[index] = { ...updatedCollections[index], [key]: value };
    saveToStorage({ ...siteData, collections: updatedCollections });
  };

  const addCollection = () => {
    const updatedCollections = [
      ...siteData.collections,
      { title: "New Haven", description: "Bespoke logistics details.", image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b" },
    ];
    saveToStorage({ ...siteData, collections: updatedCollections });
  };

  const removeCollection = (index: number) => {
    const updatedCollections = siteData.collections.filter((_: any, i: number) => i !== index);
    saveToStorage({ ...siteData, collections: updatedCollections });
  };

  const updateService = (index: number, key: string, value: string) => {
    const updatedServices = [...siteData.services];
    updatedServices[index] = { ...updatedServices[index], [key]: value };
    saveToStorage({ ...siteData, services: updatedServices });
  };

  const addService = () => {
    const updatedServices = [...siteData.services, { title: "New Provision", description: "Exclusive priority support." }];
    saveToStorage({ ...siteData, services: updatedServices });
  };

  const removeService = (index: number) => {
    const updatedServices = siteData.services.filter((_: any, i: number) => i !== index);
    saveToStorage({ ...siteData, services: updatedServices });
  };

  const updateJourney = (index: number, key: string, value: string) => {
    const updatedJourneys = [...siteData.journeys];
    updatedJourneys[index] = { ...updatedJourneys[index], [key]: value };
    saveToStorage({ ...siteData, journeys: updatedJourneys });
  };

  const addJourney = () => {
    const updatedJourneys = [
      ...siteData.journeys,
      { title: "Exclusive Estate", location: "Global", image: "https://images.unsplash.com/photo-1513581166391-887a96ddeafd", span: "" },
    ];
    saveToStorage({ ...siteData, journeys: updatedJourneys });
  };

  const removeJourney = (index: number) => {
    const updatedJourneys = siteData.journeys.filter((_: any, i: number) => i !== index);
    saveToStorage({ ...siteData, journeys: updatedJourneys });
  };

  const updateTestimonial = (index: number, key: string, value: string) => {
    const updated = [...siteData.testimonials];
    updated[index] = { ...updated[index], [key]: value };
    saveToStorage({ ...siteData, testimonials: updated });
  };

  const updateMetric = (index: number, key: string, value: string) => {
    const updated = [...siteData.metrics];
    updated[index] = { ...updated[index], [key]: value };
    saveToStorage({ ...siteData, metrics: updated });
  };

  const handleSecurityChange = (key: string, value: string) => {
    const updated = { ...siteData, security: { ...siteData.security, [key]: value } };
    saveToStorage(updated);
  };

  const resetSiteData = () => {
    if (confirm("Reset layout structures to brand standards?")) {
      setSiteData(defaultSiteData);
      localStorage.removeItem("aurelian_site_data_v4");
    }
  };

  return (
    <main className="min-h-screen bg-[#111111] text-[#f7f4ed] selection:bg-[#d9b87a] selection:text-[#111111]">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-6 text-[#f7f4ed] sm:px-10 lg:px-14">
        <a
          href="#top"
          className="font-sans text-[0.72rem] font-medium uppercase tracking-[0.45em] text-[#f7f4ed] transition duration-500 hover:text-[#d9b87a]"
        >
          Aurelian
        </a>
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setMemberOpen(true)}
            className="hidden font-sans text-[0.68rem] uppercase tracking-[0.3em] text-[#f7f4ed]/80 transition duration-500 hover:text-[#d9b87a] sm:block"
          >
            Member Access
          </button>
          <button
            type="button"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#f7f4ed]/15 transition duration-500 hover:border-[#d9b87a]/40"
          >
            <span className="relative h-2 w-6">
              <span className="absolute left-0 top-0 h-px w-6 bg-[#f7f4ed] transition-all duration-500 group-hover:w-4 group-hover:bg-[#d9b87a]" />
              <span className="absolute bottom-0 right-0 h-px w-6 bg-[#f7f4ed] transition-all duration-500 group-hover:w-4 group-hover:bg-[#d9b87a]" />
            </span>
          </button>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative flex min-h-screen items-end overflow-hidden">
        <div
          className="absolute inset-0 animate-[cinematicDrift_24s_ease-in-out_infinite_alternate] bg-cover bg-center transition-all duration-1000"
          style={{ backgroundImage: `url('${siteData.hero.bgImage}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/45 to-[#111111]/15" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(217,184,122,0.12),transparent_35%)]" />

        <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-end px-6 pb-20 pt-32 sm:px-10 lg:px-14">
          <div className="max-w-5xl">
            <p className="mb-6 animate-[fadeInUp_1.2s_ease_.1s_both] font-sans text-[0.72rem] font-semibold uppercase tracking-[0.6em] text-[#d9b87a]">
              {siteData.hero.tag}
            </p>
            <h1 className="max-w-4xl animate-[fadeInUp_1.2s_ease_.3s_both] font-serif text-5xl leading-[0.92] tracking-[-0.04em] text-[#ffffff] sm:text-7xl lg:text-[7.8rem]">
              {siteData.hero.headline}
            </h1>
            <p className="mt-8 max-w-2xl animate-[fadeInUp_1.2s_ease_.5s_both] font-sans text-base leading-[1.85] text-[#f7f4ed]/75 sm:text-lg">
              {siteData.hero.description}
            </p>
            <div className="mt-12 flex animate-[fadeInUp_1.2s_ease_.7s_both] flex-col gap-4 sm:flex-row">
              <a
                href="#inquiry"
                className="group inline-flex items-center justify-center border border-[#d9b87a]/50 px-8 py-4 font-sans text-[0.72rem] uppercase tracking-[0.3em] text-[#ffffff] transition duration-700 hover:bg-[#d9b87a] hover:text-[#111111] hover:border-[#d9b87a]"
              >
                Request a Bespoke Itinerary
              </a>
              <button
                type="button"
                onClick={() => setMemberOpen(true)}
                className="inline-flex items-center justify-center px-8 py-4 font-sans text-[0.72rem] uppercase tracking-[0.3em] text-[#f7f4ed]/80 transition duration-700 hover:text-[#d9b87a]"
              >
                Private Portfolio
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Bar Section */}
      <section className="bg-[#1a1a18] py-16 border-b border-[#f7f4ed]/5">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <div className="grid grid-cols-1 gap-12 text-center sm:grid-cols-3">
            {siteData.metrics.map((m: any, idx: number) => (
              <Reveal key={idx} delay={idx * 100}>
                <div className="flex flex-col items-center">
                  <span className="font-serif text-5xl font-light text-[#d9b87a] md:text-6xl">{m.value}</span>
                  <span className="mt-2 font-sans text-[0.65rem] uppercase tracking-[0.4em] text-[#f7f4ed]/50">
                    {m.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About Us (New) */}
      <section id="about" className="bg-[#151513] px-6 py-24 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-5xl border border-[#f7f4ed]/5 p-10 sm:p-16 relative bg-[#111111]">
          <div className="absolute top-0 left-12 w-px h-16 bg-[#d9b87a]/40" />
          <Reveal>
            <p className="mb-4 font-sans text-[0.68rem] uppercase tracking-[0.5em] text-[#d9b87a]">
              The Establishment
            </p>
            <h2 className="font-serif text-3xl leading-tight tracking-[-0.03em] text-[#ffffff] sm:text-4xl lg:text-5xl">
              {siteData.about.title}
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2 font-sans text-sm leading-[1.85] text-[#f7f4ed]/70">
              <p>{siteData.about.story}</p>
              <p className="text-[#f7f4ed]/50 border-l border-[#f7f4ed]/10 pl-6 italic">
                {siteData.about.team}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Collections */}
      <section id="collections" className="bg-[#f7f4ed] px-6 py-28 text-[#111111] sm:px-10 lg:px-14 lg:py-36">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-16 max-w-3xl">
            <p className="mb-6 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.5em] text-[#a4814c]">
              Curated Collections
            </p>
            <h2 className="font-serif text-4xl leading-[1.1] tracking-[-0.04em] text-[#111111] sm:text-6xl">
              Unrivaled portals to escape.
            </h2>
          </Reveal>

          <div className="grid gap-px bg-[#111111]/10 lg:grid-cols-3">
            {siteData.collections.map((item: any, index: number) => (
              <Reveal key={index} delay={index * 150}>
                <article className="group relative min-h-[36rem] overflow-hidden bg-[#111111] text-[#f7f4ed]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-75 transition duration-1000 ease-[cubic-bezier(.215,.61,.355,1)] group-hover:scale-105 group-hover:opacity-50"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent" />
                  <div className="relative flex h-full min-h-[36rem] flex-col justify-end p-8 sm:p-10">
                    <span className="mb-6 h-px w-12 bg-[#d9b87a] transition-all duration-700 group-hover:w-20" />
                    <h3 className="font-serif text-3xl tracking-[-0.02em] text-[#ffffff]">
                      {item.title}
                    </h3>
                    <p className="mt-5 max-w-sm font-sans text-sm leading-[1.75] text-[#f7f4ed]/75">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="service" className="relative overflow-hidden bg-[#1a1a18] px-6 py-28 sm:px-10 lg:px-14 lg:py-36">
        <div className="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_70%_20%,rgba(217,184,122,0.1),transparent_45%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal>
            <p className="mb-6 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.5em] text-[#d9b87a]">
              White Glove Service
            </p>
            <h2 className="font-serif text-4xl leading-[1.1] tracking-[-0.04em] text-[#ffffff] sm:text-6xl">
              An ecosystem tailored to your lifestyle.
            </h2>
            <p className="mt-8 max-w-xl font-sans text-base leading-[1.85] text-[#f7f4ed]/75">
              A private travel concierge remains aligned before departure, on the ground, and post-return. We carefully execute access, logistics, protection, routing, and unexpected requirements.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="border-l border-[#d9b87a]/30 pl-8 sm:pl-12">
              <div className="space-y-12">
                {siteData.services.map((svc: any, idx: number) => (
                  <div key={idx}>
                    <h3 className="font-serif text-2xl text-[#ffffff]">{svc.title}</h3>
                    <p className="mt-3 font-sans text-sm leading-[1.75] text-[#f7f4ed]/70">
                      {svc.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials Quote Section */}
      <section className="bg-[#111111] px-6 py-24 border-y border-[#f7f4ed]/10">
        <div className="mx-auto max-w-4xl text-center">
          {siteData.testimonials.map((t: any, idx: number) => (
            <Reveal key={idx} delay={idx * 200} className={idx > 0 ? "mt-16" : ""}>
              <p className="font-serif text-2xl font-light italic leading-relaxed text-[#ffffff] md:text-3xl">
                "{t.quote}"
              </p>
              <div className="mt-6 flex flex-col items-center">
                <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.25em] text-[#d9b87a]">
                  {t.author}
                </span>
                <span className="mt-1 font-sans text-[0.65rem] uppercase tracking-widest text-[#f7f4ed]/50">
                  {t.role}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Journeys Grid */}
      <section id="journeys" className="bg-[#111111] px-6 py-28 sm:px-10 lg:px-14 lg:py-36">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-16 max-w-3xl">
            <p className="mb-6 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.5em] text-[#d9b87a]">
              Past Journeys
            </p>
            <h2 className="font-serif text-4xl leading-[1.1] tracking-[-0.04em] text-[#ffffff] sm:text-6xl">
              An archival record of rare spaces.
            </h2>
          </Reveal>

          <div className="grid auto-rows-[20rem] gap-6 md:grid-cols-3 md:auto-rows-[18rem] lg:auto-rows-[24rem]">
            {siteData.journeys.map((journey: any, index: number) => (
              <Reveal key={index} delay={index * 100} className={journey.span}>
                <figure className="group relative h-full overflow-hidden bg-[#1a1a18]">
                  <img
                    src={journey.image}
                    alt={journey.title}
                    className="h-full w-full object-cover opacity-80 transition duration-1000 ease-[cubic-bezier(.215,.61,.355,1)] group-hover:scale-105 group-hover:opacity-50"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111111]/90 to-transparent p-6 opacity-100 transition duration-700 md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                    <p className="font-sans text-[0.65rem] font-medium uppercase tracking-[0.4em] text-[#d9b87a]">
                      {journey.location}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl text-[#ffffff]">{journey.title}</h3>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="inquiry" className="bg-[#f7f4ed] px-6 py-28 text-[#111111] sm:px-10 lg:px-14 lg:py-36">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="mb-6 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.5em] text-[#a4814c]">
              Bespoke Inquiry
            </p>
            <h2 className="font-serif text-4xl leading-[1.1] tracking-[-0.04em] sm:text-6xl">
              Let us shape your next voyage.
            </h2>
            <p className="mt-8 max-w-md font-sans text-base leading-[1.85] text-[#111111]/70">
              Provide your details, and an experience strategist will contact you privately.
            </p>

            <div className="mt-12 border-l border-[#a4814c]/30 pl-6 font-sans text-xs space-y-4 text-[#111111]/80 tracking-wide">
              <span className="block uppercase text-[0.65rem] tracking-[0.3em] font-semibold text-[#a4814c]">Contact Coordinates</span>
              <p className="flex items-center gap-2"><span className="text-[#a4814c]">E:</span> {siteData.contact.email}</p>
              <p className="flex items-center gap-2"><span className="text-[#a4814c]">T:</span> {siteData.contact.phone}</p>
              <p className="flex items-center gap-2"><span className="text-[#a4814c]">A:</span> {siteData.contact.address}</p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            {formSuccess ? (
              <div className="flex h-full flex-col justify-center border-t border-[#111111]/15 pt-8 text-center sm:text-left">
                <h3 className="font-serif text-3xl text-[#a4814c]">Inquiry Lodged.</h3>
                <p className="mt-4 font-sans text-sm text-[#111111]/70">
                  Your coordinates are registered. A private advisor will initiate contact.
                </p>
              </div>
            ) : (
              <form className="grid gap-8 border-t border-[#111111]/15 pt-8" onSubmit={submitInquiry}>
                <div className="grid gap-8 sm:grid-cols-2">
                  <label className="block">
                    <span className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-[#111111]/60">
                      Full Name
                    </span>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="mt-4 w-full border-b border-[#111111]/20 bg-transparent py-3 font-serif text-2xl outline-none transition duration-500 focus:border-[#a4814c] placeholder:text-[#111111]/25"
                      placeholder="Name"
                    />
                  </label>
                  <label className="block">
                    <span className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-[#111111]/60">
                      Email Address
                    </span>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="mt-4 w-full border-b border-[#111111]/20 bg-transparent py-3 font-serif text-2xl outline-none transition duration-500 focus:border-[#a4814c] placeholder:text-[#111111]/25"
                      placeholder="private@domain.com"
                    />
                  </label>
                </div>

                <div className="grid gap-8 sm:grid-cols-2">
                  <label className="block">
                    <span className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-[#111111]/60">
                      Destination Focus
                    </span>
                    <select
                      value={formState.mood}
                      onChange={(e) => setFormState({ ...formState, mood: e.target.value })}
                      className="mt-4 w-full border-b border-[#111111]/20 bg-transparent py-3 font-serif text-2xl outline-none transition duration-500 focus:border-[#a4814c]"
                    >
                      <option>Remote coastline</option>
                      <option>Cultural Capitals</option>
                      <option>Private Vessel / Aviation</option>
                      <option>Wellness Sanctuary</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-[#111111]/60">
                      Preferred Timeline
                    </span>
                    <input
                      type="text"
                      value={formState.timeline}
                      onChange={(e) => setFormState({ ...formState, timeline: e.target.value })}
                      className="mt-4 w-full border-b border-[#111111]/20 bg-transparent py-3 font-serif text-2xl outline-none transition duration-500 focus:border-[#a4814c] placeholder:text-[#111111]/25"
                      placeholder="E.g., Winter, Autumn"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-[#111111]/60">
                    Desired Journey Feeling
                  </span>
                  <textarea
                    rows={3}
                    value={formState.details}
                    onChange={(e) => setFormState({ ...formState, details: e.target.value })}
                    className="mt-4 w-full resize-none border-b border-[#111111]/20 bg-transparent py-3 font-serif text-2xl outline-none transition duration-500 focus:border-[#a4814c] placeholder:text-[#111111]/25"
                    placeholder="How should this feel?"
                  />
                </label>

                <div className="flex flex-col gap-6 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center bg-[#111111] px-10 py-4 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-[#ffffff] transition duration-700 hover:bg-[#a4814c]"
                  >
                    Send Inquiry
                  </button>
                  <p className="max-w-xs font-sans text-[0.75rem] leading-relaxed text-[#111111]/50">
                    All consultations strictly managed by private priority tier access.
                  </p>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111111] px-6 py-14 text-[#f7f4ed]/50 sm:px-10 lg:px-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 border-t border-[#f7f4ed]/10 pt-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-[0.68rem] uppercase tracking-[0.45em] text-[#d9b87a]">
            Aurelian Voyages
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setAdminAuthOpen(true)}
              className="font-sans text-[0.68rem] uppercase tracking-[0.25em] text-[#f7f4ed]/50 transition hover:text-[#d9b87a]"
            >
              Admin Controls
            </button>
            <p className="font-sans text-[0.7rem] tracking-wider">Office of Travel, {currentYear}</p>
          </div>
        </div>
      </footer>

      {/* Overlay Nav */}
      <div
        className={`fixed inset-0 z-50 bg-[#111111]/98 text-[#f7f4ed] transition duration-700 ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex h-full flex-col px-6 py-6 sm:px-10 lg:px-14">
          <div className="flex items-center justify-between">
            <p className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.5em] text-[#d9b87a]">
              Navigation
            </p>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="font-sans text-[0.68rem] uppercase tracking-[0.3em] text-[#f7f4ed]/60 transition duration-500 hover:text-[#d9b87a]"
            >
              Close
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-6">
            {[
              { label: "About Us", href: "#about" },
              { label: "Collections", href: "#collections" },
              { label: "White Glove", href: "#service" },
              { label: "Past Journeys", href: "#journeys" },
              { label: "Inquiry", href: "#inquiry" },
            ].map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`group font-serif text-5xl leading-none tracking-[-0.03em] text-[#ffffff] transition duration-700 hover:translate-x-4 hover:text-[#d9b87a] sm:text-7xl lg:text-8xl ${
                  menuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${menuOpen ? 150 + index * 100 : 0}ms` }}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Member Portal Overlay */}
      <div
        className={`fixed inset-0 z-[60] flex items-center justify-center bg-[#111111]/90 px-6 backdrop-blur-sm transition duration-700 ${
          memberOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!memberOpen}
        onClick={() => setMemberOpen(false)}
      >
        <div
          className={`w-full max-w-lg bg-[#f7f4ed] p-8 text-[#111111] transition duration-700 sm:p-12 ${
            memberOpen ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mb-12 flex items-start justify-between gap-6">
            <div>
              <p className="mb-4 font-sans text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-[#a4814c]">
                Member Access
              </p>
              <h2 className="font-serif text-4xl leading-tight tracking-[-0.04em]">
                Private portfolio access.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setMemberOpen(false)}
              className="font-sans text-[0.65rem] uppercase tracking-[0.3em] text-[#111111]/40 transition duration-500 hover:text-[#a4814c]"
            >
              Close
            </button>
          </div>
          <form className="grid gap-6" onSubmit={handleMemberLogin}>
            <label className="block">
              <span className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-[#111111]/60">
                Registered Email
              </span>
              <input
                type="email"
                required
                className="mt-4 w-full border-b border-[#111111]/20 bg-transparent py-3 font-serif text-2xl outline-none transition duration-500 focus:border-[#a4814c] placeholder:text-[#111111]/25"
                placeholder="member@domain.com"
              />
            </label>
            <label className="block">
              <span className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-[#111111]/60">
                Access Code
              </span>
              <input
                type="password"
                value={memberPinInput}
                onChange={(e) => setMemberPinInput(e.target.value)}
                required
                className="mt-4 w-full border-b border-[#111111]/20 bg-transparent py-3 font-serif text-2xl outline-none transition duration-500 focus:border-[#a4814c] placeholder:text-slate-400"
                placeholder="Private Code"
              />
            </label>
            <button
              type="submit"
              className="mt-4 bg-[#111111] px-8 py-4 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-[#ffffff] transition duration-700 hover:bg-[#a4814c]"
            >
              Login to Portfolio
            </button>
          </form>
        </div>
      </div>

      {/* Admin Authorization Modal */}
      <div
        className={`fixed inset-0 z-[60] flex items-center justify-center bg-[#111111]/90 px-6 backdrop-blur-sm transition duration-700 ${
          adminAuthOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!adminAuthOpen}
        onClick={() => setAdminAuthOpen(false)}
      >
        <div
          className={`w-full max-w-lg bg-[#1a1a18] p-8 border border-[#d9b87a]/20 text-[#f7f4ed] transition duration-700 sm:p-12 ${
            adminAuthOpen ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mb-10 flex items-start justify-between gap-6">
            <div>
              <p className="mb-4 font-sans text-[0.65rem] uppercase tracking-[0.4em] text-[#d9b87a]">
                Authorization
              </p>
              <h2 className="font-serif text-3xl leading-tight tracking-[-0.03em] text-[#ffffff]">
                Secure Entry
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setAdminAuthOpen(false)}
              className="font-sans text-[0.65rem] uppercase tracking-[0.3em] text-[#f7f4ed]/40 transition duration-500 hover:text-[#d9b87a]"
            >
              Close
            </button>
          </div>
          <form className="grid gap-6" onSubmit={handleAuthSubmit}>
            <label className="block">
              <span className="font-sans text-[0.68rem] uppercase tracking-[0.3em] text-[#f7f4ed]/60">
                Access Key
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-4 w-full border-b border-[#f7f4ed]/20 bg-transparent py-3 font-serif text-2xl outline-none transition duration-500 focus:border-[#d9b87a] placeholder:text-[#f7f4ed]/20 text-[#ffffff]"
                placeholder="Access credentials required"
                autoFocus
              />
            </label>
            {authError && <p className="font-sans text-xs text-red-400">{authError}</p>}
            <button
              type="submit"
              className="mt-4 bg-[#d9b87a] px-8 py-4 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-[#111111] transition duration-700 hover:bg-[#ffffff]"
            >
              Enter Dashboard
            </button>
          </form>
        </div>
      </div>

      {/* Admin Dashboard Overlay */}
      <div
        className={`fixed inset-0 z-[70] overflow-y-auto bg-[#111111] text-[#f7f4ed] transition duration-700 ${
          adminOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!adminOpen}
      >
        <div className="mx-auto max-w-5xl px-6 py-12 sm:px-10 sm:py-20 lg:px-14">
          <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between border-b border-[#f7f4ed]/10 pb-8">
            <div>
              <p className="font-sans text-[0.65rem] uppercase tracking-[0.4em] text-[#d9b87a]">
                Aurelian Operations
              </p>
              <h2 className="mt-2 font-serif text-4xl text-[#ffffff]">Enterprise settings</h2>
            </div>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={resetSiteData}
                className="border border-red-500/40 px-5 py-3 font-sans text-[0.65rem] uppercase tracking-[0.2em] text-red-400 transition hover:bg-red-500 hover:text-white"
              >
                Reset standards
              </button>
              <button
                type="button"
                onClick={() => setAdminOpen(false)}
                className="bg-[#d9b87a] px-5 py-3 font-sans text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#111111] transition hover:bg-[#ffffff]"
              >
                Save & Exit
              </button>
            </div>
          </div>

          {/* Admin Navigation Tabs */}
          <div className="mb-12 flex flex-wrap gap-6 border-b border-[#f7f4ed]/5 pb-4 font-sans text-xs uppercase tracking-[0.3em]">
            <button
              onClick={() => setAdminTab("content")}
              className={`pb-2 ${adminTab === "content" ? "border-b-2 border-[#d9b87a] text-[#d9b87a]" : "text-[#f7f4ed]/50 hover:text-[#f7f4ed]"}`}
            >
              Content Modules
            </button>
            <button
              onClick={() => setAdminTab("inquiries")}
              className={`pb-2 ${adminTab === "inquiries" ? "border-b-2 border-[#d9b87a] text-[#d9b87a]" : "text-[#f7f4ed]/50 hover:text-[#f7f4ed]"}`}
            >
              Inquiries ({inquiries.length})
            </button>
            <button
              onClick={() => setAdminTab("analytics")}
              className={`pb-2 ${adminTab === "analytics" ? "border-b-2 border-[#d9b87a] text-[#d9b87a]" : "text-[#f7f4ed]/50 hover:text-[#f7f4ed]"}`}
            >
              Worksheets & Analytics
            </button>
            <button
              onClick={() => setAdminTab("settings")}
              className={`pb-2 ${adminTab === "settings" ? "border-b-2 border-[#d9b87a] text-[#d9b87a]" : "text-[#f7f4ed]/50 hover:text-[#f7f4ed]"}`}
            >
              Preferences
            </button>
          </div>

          {/* Editor Grid Tab panels */}
          {adminTab === "content" && (
            <div className="space-y-16">
              {/* Section 1: Hero */}
              <section className="space-y-6">
                <h3 className="font-serif text-2xl text-[#ffffff]">Hero Settings</h3>
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block bg-[#1a1a18] border border-[#f7f4ed]/5 p-5">
                    <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-[#d9b87a]">
                      Hero Tagline
                    </span>
                    <input
                      type="text"
                      value={siteData.hero.tag}
                      onChange={(e) => handleHeroChange("tag", e.target.value)}
                      className="mt-3 w-full border-b border-[#f7f4ed]/20 bg-transparent py-2 font-serif text-lg text-[#f7f4ed] focus:border-[#d9b87a] outline-none"
                    />
                  </label>
                  <label className="block bg-[#1a1a18] border border-[#f7f4ed]/5 p-5">
                    <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-[#d9b87a]">
                      Hero Image Background URL
                    </span>
                    <input
                      type="text"
                      value={siteData.hero.bgImage}
                      onChange={(e) => handleHeroChange("bgImage", e.target.value)}
                      className="mt-3 w-full border-b border-[#f7f4ed]/20 bg-transparent py-2 font-serif text-lg text-[#f7f4ed] focus:border-[#d9b87a] outline-none"
                    />
                  </label>
                </div>
                <label className="block bg-[#1a1a18] border border-[#f7f4ed]/5 p-5">
                  <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-[#d9b87a]">
                    Hero Headline
                  </span>
                  <input
                    type="text"
                    value={siteData.hero.headline}
                    onChange={(e) => handleHeroChange("headline", e.target.value)}
                    className="mt-3 w-full border-b border-[#f7f4ed]/20 bg-transparent py-2 font-serif text-2xl text-[#f7f4ed] focus:border-[#d9b87a] outline-none"
                  />
                </label>
                <label className="block bg-[#1a1a18] border border-[#f7f4ed]/5 p-5">
                  <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-[#d9b87a]">
                    Hero Paragraph
                  </span>
                  <textarea
                    value={siteData.hero.description}
                    onChange={(e) => handleHeroChange("description", e.target.value)}
                    className="mt-3 w-full resize-none border-b border-[#f7f4ed]/20 bg-transparent py-2 font-serif text-lg text-[#f7f4ed] focus:border-[#d9b87a] outline-none"
                    rows={3}
                  />
                </label>
              </section>

              {/* Section: About Us & Contact */}
              <section className="space-y-6">
                <h3 className="font-serif text-2xl text-[#ffffff]">About Us & Contact Mapping</h3>
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block bg-[#1a1a18] border border-[#f7f4ed]/5 p-5">
                    <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-[#d9b87a]">
                      About Us Headline
                    </span>
                    <input
                      type="text"
                      value={siteData.about.title}
                      onChange={(e) => handleAboutChange("title", e.target.value)}
                      className="mt-3 w-full border-b border-[#f7f4ed]/20 bg-transparent py-2 font-serif text-lg text-[#f7f4ed] focus:border-[#d9b87a] outline-none"
                    />
                  </label>
                  <label className="block bg-[#1a1a18] border border-[#f7f4ed]/5 p-5">
                    <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-[#d9b87a]">
                      Contact Email
                    </span>
                    <input
                      type="email"
                      value={siteData.contact.email}
                      onChange={(e) => handleContactChange("email", e.target.value)}
                      className="mt-3 w-full border-b border-[#f7f4ed]/20 bg-transparent py-2 font-sans text-sm text-[#f7f4ed] focus:border-[#d9b87a] outline-none"
                    />
                  </label>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block bg-[#1a1a18] border border-[#f7f4ed]/5 p-5">
                    <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-[#d9b87a]">
                      Contact Phone
                    </span>
                    <input
                      type="text"
                      value={siteData.contact.phone}
                      onChange={(e) => handleContactChange("phone", e.target.value)}
                      className="mt-3 w-full border-b border-[#f7f4ed]/20 bg-transparent py-2 font-sans text-sm text-[#f7f4ed] focus:border-[#d9b87a] outline-none"
                    />
                  </label>
                  <label className="block bg-[#1a1a18] border border-[#f7f4ed]/5 p-5">
                    <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-[#d9b87a]">
                      Contact Address
                    </span>
                    <input
                      type="text"
                      value={siteData.contact.address}
                      onChange={(e) => handleContactChange("address", e.target.value)}
                      className="mt-3 w-full border-b border-[#f7f4ed]/20 bg-transparent py-2 font-sans text-sm text-[#f7f4ed] focus:border-[#d9b87a] outline-none"
                    />
                  </label>
                </div>

                <label className="block bg-[#1a1a18] border border-[#f7f4ed]/5 p-5">
                  <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-[#d9b87a]">
                    Our Narrative Story
                  </span>
                  <textarea
                    value={siteData.about.story}
                    onChange={(e) => handleAboutChange("story", e.target.value)}
                    className="mt-3 w-full resize-none border-b border-[#f7f4ed]/20 bg-transparent py-2 font-sans text-sm text-[#f7f4ed] focus:border-[#d9b87a] outline-none"
                    rows={3}
                  />
                </label>
                <label className="block bg-[#1a1a18] border border-[#f7f4ed]/5 p-5">
                  <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-[#d9b87a]">
                    Team Detail Context
                  </span>
                  <input
                    type="text"
                    value={siteData.about.team}
                    onChange={(e) => handleAboutChange("team", e.target.value)}
                    className="mt-3 w-full border-b border-[#f7f4ed]/20 bg-transparent py-2 font-sans text-sm text-[#f7f4ed] focus:border-[#d9b87a] outline-none"
                  />
                </label>
              </section>

              {/* Section 2: Collections */}
              <section className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl text-[#ffffff]">Curated Collections</h3>
                  <button
                    type="button"
                    onClick={addCollection}
                    className="border border-[#d9b87a]/30 px-4 py-2 font-sans text-[0.62rem] uppercase tracking-[0.2em] text-[#d9b87a] hover:bg-[#d9b87a] hover:text-[#111111]"
                  >
                    + Add Haven
                  </button>
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                  {siteData.collections.map((item: any, idx: number) => (
                    <div key={idx} className="bg-[#1a1a18] border border-[#f7f4ed]/5 p-6 space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-[#d9b87a]">
                          Haven #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeCollection(idx)}
                          className="text-red-400 text-xs hover:underline uppercase tracking-wider font-sans text-[0.6rem]"
                        >
                          Delete
                        </button>
                      </div>
                      <label className="block">
                        <span className="font-sans text-[0.62rem] text-[#f7f4ed]/60 uppercase tracking-widest">Title</span>
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) => updateCollection(idx, "title", e.target.value)}
                          className="mt-2 w-full border-b border-[#f7f4ed]/10 bg-transparent py-1 font-serif text-lg text-[#ffffff] focus:border-[#d9b87a] outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="font-sans text-[0.62rem] text-[#f7f4ed]/60 uppercase tracking-widest">Details</span>
                        <textarea
                          value={item.description}
                          onChange={(e) => updateCollection(idx, "description", e.target.value)}
                          className="mt-2 w-full resize-none border-b border-[#f7f4ed]/10 bg-transparent py-1 font-sans text-sm text-[#f7f4ed] focus:border-[#d9b87a] outline-none"
                          rows={2}
                        />
                      </label>
                      <label className="block">
                        <span className="font-sans text-[0.62rem] text-[#f7f4ed]/60 uppercase tracking-widest">Image URL</span>
                        <input
                          type="text"
                          value={item.image}
                          onChange={(e) => updateCollection(idx, "image", e.target.value)}
                          className="mt-2 w-full border-b border-[#f7f4ed]/10 bg-transparent py-1 font-serif text-sm text-[#f7f4ed] focus:border-[#d9b87a] outline-none"
                        />
                      </label>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 3: White Glove */}
              <section className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl text-[#ffffff]">White Glove Services</h3>
                  <button
                    type="button"
                    onClick={addService}
                    className="border border-[#d9b87a]/30 px-4 py-2 font-sans text-[0.62rem] uppercase tracking-[0.2em] text-[#d9b87a] hover:bg-[#d9b87a] hover:text-[#111111]"
                  >
                    + Add Support Service
                  </button>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                  {siteData.services.map((svc: any, idx: number) => (
                    <div key={idx} className="bg-[#1a1a18] border border-[#f7f4ed]/5 p-6 space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-[#d9b87a]">
                          Provision #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeService(idx)}
                          className="text-red-400 text-xs hover:underline uppercase tracking-wider font-sans text-[0.6rem]"
                        >
                          Delete
                        </button>
                      </div>
                      <label className="block">
                        <span className="font-sans text-[0.62rem] text-[#f7f4ed]/60 uppercase tracking-widest">Title</span>
                        <input
                          type="text"
                          value={svc.title}
                          onChange={(e) => updateService(idx, "title", e.target.value)}
                          className="mt-2 w-full border-b border-[#f7f4ed]/10 bg-transparent py-1 font-serif text-lg text-[#ffffff] focus:border-[#d9b87a] outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="font-sans text-[0.62rem] text-[#f7f4ed]/60 uppercase tracking-widest">Provision Context</span>
                        <textarea
                          value={svc.description}
                          onChange={(e) => updateService(idx, "description", e.target.value)}
                          className="mt-2 w-full resize-none border-b border-[#f7f4ed]/10 bg-transparent py-1 font-sans text-sm text-[#f7f4ed] focus:border-[#d9b87a] outline-none"
                          rows={3}
                        />
                      </label>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 4: Journeys */}
              <section className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl text-[#ffffff]">Past Journeys</h3>
                  <button
                    type="button"
                    onClick={addJourney}
                    className="border border-[#d9b87a]/30 px-4 py-2 font-sans text-[0.62rem] uppercase tracking-[0.2em] text-[#d9b87a] hover:bg-[#d9b87a] hover:text-[#111111]"
                  >
                    + Add Journey
                  </button>
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                  {siteData.journeys.map((journey: any, idx: number) => (
                    <div key={idx} className="bg-[#1a1a18] border border-[#f7f4ed]/5 p-6 space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-[#d9b87a]">
                          Log #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeJourney(idx)}
                          className="text-red-400 text-xs hover:underline uppercase tracking-wider font-sans text-[0.6rem]"
                        >
                          Delete
                        </button>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block">
                          <span className="font-sans text-[0.62rem] text-[#f7f4ed]/60 uppercase tracking-widest">Title</span>
                          <input
                            type="text"
                            value={journey.title}
                            onChange={(e) => updateJourney(idx, "title", e.target.value)}
                            className="mt-2 w-full border-b border-[#f7f4ed]/10 bg-transparent py-1 font-serif text-lg text-[#ffffff] focus:border-[#d9b87a] outline-none"
                          />
                        </label>
                        <label className="block">
                          <span className="font-sans text-[0.62rem] text-[#f7f4ed]/60 uppercase tracking-widest">Location</span>
                          <input
                            type="text"
                            value={journey.location}
                            onChange={(e) => updateJourney(idx, "location", e.target.value)}
                            className="mt-2 w-full border-b border-[#f7f4ed]/10 bg-transparent py-1 font-sans text-sm text-[#f7f4ed] focus:border-[#d9b87a] outline-none"
                          />
                        </label>
                      </div>
                      <label className="block">
                        <span className="font-sans text-[0.62rem] text-[#f7f4ed]/60 uppercase tracking-widest">Journey Image URL</span>
                        <input
                          type="text"
                          value={journey.image}
                          onChange={(e) => updateJourney(idx, "image", e.target.value)}
                          className="mt-2 w-full border-b border-[#f7f4ed]/10 bg-transparent py-1 font-serif text-sm text-[#f7f4ed] focus:border-[#d9b87a] outline-none"
                        />
                      </label>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {adminTab === "inquiries" && (
            <div className="space-y-6">
              <h3 className="font-serif text-2xl text-[#ffffff]">Client Inquiries</h3>
              {inquiries.length === 0 ? (
                <p className="font-sans text-sm text-[#f7f4ed]/40">No inquiries logged presently.</p>
              ) : (
                <div className="space-y-6">
                  {inquiries.map((iq: any) => (
                    <div key={iq.id} className="bg-[#1a1a18] border border-[#f7f4ed]/5 p-6 space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-serif text-2xl text-[#ffffff]">{iq.name}</h4>
                          <p className="font-sans text-xs text-[#d9b87a] uppercase tracking-wider mt-1">{iq.email}</p>
                        </div>
                        <button
                          onClick={() => deleteInquiry(iq.id)}
                          className="text-red-400 text-xs font-sans uppercase tracking-widest hover:underline"
                        >
                          Archive
                        </button>
                      </div>
                      <div className="grid gap-4 font-sans text-xs sm:grid-cols-3 text-[#f7f4ed]/80">
                        <div>
                          <span className="block text-[#f7f4ed]/40 uppercase tracking-widest">Focus</span>
                          <span className="mt-1 block font-medium">{iq.mood}</span>
                        </div>
                        <div>
                          <span className="block text-[#f7f4ed]/40 uppercase tracking-widest">Timeline</span>
                          <span className="mt-1 block font-medium">{iq.timeline || "N/A"}</span>
                        </div>
                        <div>
                          <span className="block text-[#f7f4ed]/40 uppercase tracking-widest">Created</span>
                          <span className="mt-1 block font-medium">{iq.date}</span>
                        </div>
                      </div>
                      {iq.details && (
                        <div className="border-t border-[#f7f4ed]/10 pt-4">
                          <span className="block font-sans text-xs text-[#f7f4ed]/40 uppercase tracking-widest mb-1">Context</span>
                          <p className="font-sans text-sm text-[#f7f4ed]/70 italic">"{iq.details}"</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {adminTab === "analytics" && (
            <WorksheetAnalytics inquiries={inquiries} />
          )}

          {adminTab === "settings" && (
            <div className="space-y-12">
              <section className="space-y-6">
                <h3 className="font-serif text-2xl text-[#ffffff]">Security & Member Logic</h3>
                <label className="block bg-[#1a1a18] border border-[#f7f4ed]/5 p-5 max-w-md">
                  <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-[#d9b87a]">
                    Private Member Login PIN
                  </span>
                  <input
                    type="text"
                    value={siteData.security.memberPin}
                    onChange={(e) => handleSecurityChange("memberPin", e.target.value)}
                    className="mt-3 w-full border-b border-[#f7f4ed]/20 bg-transparent py-2 font-serif text-lg text-[#f7f4ed] focus:border-[#d9b87a] outline-none"
                  />
                  <span className="block font-sans text-[0.62rem] text-[#f7f4ed]/40 mt-2 uppercase tracking-wide">
                    Default: 2026
                  </span>
                </label>
              </section>

              <section className="space-y-6">
                <h3 className="font-serif text-2xl text-[#ffffff]">Company Metrics</h3>
                <div className="grid gap-6 sm:grid-cols-3">
                  {siteData.metrics.map((m: any, idx: number) => (
                    <div key={idx} className="bg-[#1a1a18] border border-[#f7f4ed]/5 p-5 space-y-3">
                      <label className="block">
                        <span className="font-sans text-[0.62rem] text-[#f7f4ed]/40 uppercase tracking-widest">Value</span>
                        <input
                          type="text"
                          value={m.value}
                          onChange={(e) => updateMetric(idx, "value", e.target.value)}
                          className="mt-1 w-full border-b border-[#f7f4ed]/10 bg-transparent py-1 font-serif text-xl text-[#ffffff] focus:border-[#d9b87a] outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="font-sans text-[0.62rem] text-[#f7f4ed]/40 uppercase tracking-widest">Label</span>
                        <input
                          type="text"
                          value={m.label}
                          onChange={(e) => updateMetric(idx, "label", e.target.value)}
                          className="mt-1 w-full border-b border-[#f7f4ed]/10 bg-transparent py-1 font-sans text-xs text-[#f7f4ed]/70 focus:border-[#d9b87a] outline-none"
                        />
                      </label>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-6">
                <h3 className="font-serif text-2xl text-[#ffffff]">Client Testimonials</h3>
                <div className="grid gap-6 md:grid-cols-2">
                  {siteData.testimonials.map((t: any, idx: number) => (
                    <div key={idx} className="bg-[#1a1a18] border border-[#f7f4ed]/5 p-5 space-y-3">
                      <label className="block">
                        <span className="font-sans text-[0.62rem] text-[#f7f4ed]/40 uppercase tracking-widest">Testimonial Quote</span>
                        <textarea
                          value={t.quote}
                          onChange={(e) => updateTestimonial(idx, "quote", e.target.value)}
                          className="mt-1 w-full resize-none border-b border-[#f7f4ed]/10 bg-transparent py-1 font-serif text-sm text-[#f7f4ed]/80 focus:border-[#d9b87a] outline-none"
                          rows={3}
                        />
                      </label>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block">
                          <span className="font-sans text-[0.62rem] text-[#f7f4ed]/40 uppercase tracking-widest">Author</span>
                          <input
                            type="text"
                            value={t.author}
                            onChange={(e) => updateTestimonial(idx, "author", e.target.value)}
                            className="mt-1 w-full border-b border-[#f7f4ed]/10 bg-transparent py-1 font-sans text-xs text-[#ffffff] focus:border-[#d9b87a] outline-none"
                          />
                        </label>
                        <label className="block">
                          <span className="font-sans text-[0.62rem] text-[#f7f4ed]/40 uppercase tracking-widest">Role</span>
                          <input
                            type="text"
                            value={t.role}
                            onChange={(e) => updateTestimonial(idx, "role", e.target.value)}
                            className="mt-1 w-full border-b border-[#f7f4ed]/10 bg-transparent py-1 font-sans text-xs text-[#f7f4ed]/70 focus:border-[#d9b87a] outline-none"
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
