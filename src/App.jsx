import { useState, useEffect } from "react";

/**
 * ============================================================================
 * 0. INLINE CRISP SVG ICONS (ZERO EXTERNAL LIBRARY DEPENDENCY)
 * ============================================================================
 */
const IconArrowRight = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const IconClose = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const IconMail = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect width="20" height="16" x="2" y="4" rx="1" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const IconExternal = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </svg>
);

const IconCompass = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </svg>
);

const IconPen = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M12 19l7-7 3 3-7 7-3-3z" />
    <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
    <circle cx="11" cy="11" r="2" />
  </svg>
);

const IconLayers = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

const IconPin = ({ className = "w-3 h-3" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const IconFile = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="4" ry="4" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

/**
 * ============================================================================
 * 1. VERIFIED PORTFOLIO DATA (ENGINEER SIDE & CREATIVE SIDE)
 * ============================================================================
 */
const PORTFOLIO_DATA = {
  engineer: {
    id: "engineer",
    label: "left brain",
    roleTitle: "geomatics & spatial systems engineer.",
    tagline:
      '"the engineer", computing and calculating spatial problems according to the data, accurately.',
    ctaLabel: "see the technical work",
    metrics: [
      { value: "117", label: "sentinel-1a scenes" },
      { value: "-25.8", label: "mm/yr subsidence" },
      { value: "500+", label: "land parcels qa'd" },
      { value: "3x", label: "hazard maps (bnpb)" },
    ],
    experiences: [
      {
        role: "Surveyor & Drafter Intern",
        org: "KJSB Jeffry Koto dan Rekan",
        location: "Sumedang",
        period: "Oct 2026 – Nov 2026",
        bullets: [
          "Coordinated large-scale UAV aerial photogrammetry workflows (DJI Mavic 3E with PPK) and processed GNSS static geodetic control networks in Trimble Business Center (TBC) for PTSL working maps.",
          "Analyzed 2026 BPN PTSL Technical Guidelines to optimize field-to-QC Standard Operating Procedures (SOP).",
        ],
      },
      {
        role: "Spatial Analysis Intern",
        org: "Badan Nasional Penanggulangan Bencana (BNPB)",
        location: "Jakarta Timur",
        period: "Jul 2025 – Aug 2025",
        bullets: [
          "Processed 3 Disaster Hazard Maps (Flood, Earthquake, Landslide) across Jabodetabek using advanced hydrological and topographic spatial analysis.",
          "Produced a strategic Multi-Hazard Map used as the primary reference for regional disaster mitigation policy.",
        ],
      },
      {
        role: "Capstone Project Lead (WebGIS & UAV)",
        org: "Dinas Koperasi dan UKM Kota Surabaya",
        location: "Surabaya",
        period: "Feb 2025 – Jun 2025",
        bullets: [
          "Built a WebGIS information system for MSME digitalization and classification, improving business-distribution monitoring.",
          "Led aerial survey acquisition to produce a high-resolution Orthophoto Map of Pasar Rakyat Jambangan and delivered stakeholder training modules.",
        ],
      },
      {
        role: "Cadastral QA Specialist (PTSL Project)",
        org: "BPN Surabaya 2",
        location: "Surabaya",
        period: "Mar 2024 – Jun 2024",
        bullets: [
          "Validated and performed Quality Assurance (QA) on 500+ land-parcel topographic records to meet BPN measurement accuracy standards and built a systematic anomaly correction database.",
        ],
      },
    ],
    projects: [
      {
        title: "PS-InSAR & Geomorphic Flood Index (Thesis — Grade A)",
        tag: "SAR Interferometry / Python / QGIS",
        svgSlotName: "project-psinsar.svg",
        svgType: "gis",
        description:
          "Processed 117 Sentinel-1A radar images (-25.8 mm/yr max subsidence), uncovered 5.69 km² (12.72%) previously undetected flood hazard zones in North Jakarta, boosted detection sensitivity by 8.50%, and validated 21 actual flood events.",
        link: "https://portoramy.netlify.app",
      },
      {
        title: "SiRuBi — Sistem Informasi Rute & Halte Bus Sekolah Surabaya",
        tag: "WebGIS / Leaflet.js / Figma UI",
        svgSlotName: "project-sirubi.svg",
        svgType: "webgis",
        description:
          "Conceived the initial navigation environment design in Figma and translated it into a responsive Leaflet.js WebGIS prototype for Surabaya school bus routing.",
        link: "https://sirubi.netlify.app",
      },
      {
        title: "PtP — Visualisasi Penilaian Tanah & Properti Wilayah Serengan",
        tag: "ZNT Spatial Dashboard / Routing",
        svgSlotName: "project-ptp.svg",
        svgType: "webgis",
        description:
          "Interactive Land Value Zone (ZNT) WebGIS integrated with a dynamic tabular dashboard and nearest/fastest route search to healthcare, education, and transit facilities.",
        link: "https://ptpkel5.netlify.app",
      },
    ],
    skills: [
      "ArcGIS",
      "QGIS",
      "Civil 3D / AutoCAD",
      "Trimble Business Center",
      "Python",
      "SQL",
      "JavaScript / Leaflet.js",
      "Spatial Analysis",
      "Geodata QA",
    ],
  },

  creative: {
    id: "creative",
    label: "right brain",
    roleTitle: "creative strategist & brand architect.",
    tagline:
      "i pour ideas into work. i make people feel something. that's the job.",
    ctaLabel: "see the creative work",
    metrics: [
      { value: "GSM", label: "brand identity systems" },
      { value: "IP", label: "original light novel" },
      { value: "7+", label: "media & lead roles" },
      { value: "360°", label: "campaign to motion" },
    ],
    experiences: [
      {
        role: "Creative Strategist",
        org: "Madjadevs",
        location: "Remote / Indonesia",
        period: "Jan 2026 – Present",
        bullets: [
          "Designed content publication strategy and visual architecture for a novel-launch campaign on social media, analyzing audience trends to optimize digital reach and engagement.",
          "Developed and produced original Intellectual Property (IP) in the form of a light novel series, designing a narrative flow to build a reader community.",
        ],
      },
      {
        role: "Head of Journalistic Bureau",
        org: "HIMAGE-ITS",
        location: "Surabaya",
        period: "Dec 2024 – Dec 2025",
        bullets: [
          "Supervised staff operations and mentored teams in copywriting, editorial writing, and work-program management.",
          "Developed and enforced a Brand Identity Framework (Graphic Standard Manual) across all organizational publication channels.",
        ],
      },
      {
        role: "Head of Publication, Design, and Documentation",
        org: "G-STATION HIMAGE-ITS",
        location: "Surabaya",
        period: "Apr 2024 – Nov 2024",
        bullets: [
          "Supervised staff in design production, photography, and content creation; authored the event's Graphic Standard Manual (GSM).",
        ],
      },
      {
        role: "Expert Staff of Design, Documentation, and Decoration",
        org: "Geosentric ITS",
        location: "Surabaya",
        period: "Mar 2024 – Oct 2024",
        bullets: [
          "Created storyboards and led shoot execution and event documentation supervision.",
        ],
      },
      {
        role: "Director of HIMAGE-ITS Company Video Profile",
        org: "HIMAGE-ITS",
        location: "Surabaya",
        period: "Feb 2024 – Sep 2024",
        bullets: [
          "Conceived the master storyboard flow, allocated crew job descriptions, and directed the company video profile production shoot.",
        ],
      },
      {
        role: "Publication Staff (Aftermovie Lead)",
        org: "ILITS Jakarta 2024",
        location: "Jakarta",
        period: "Dec 2023 – Feb 2024",
        bullets: [
          "Planned the creative concept and led production execution of the event aftermovie according to storyboard.",
        ],
      },
      {
        role: "Video Editor Volunteer",
        org: "Youth Ranger Indonesia",
        location: "Indonesia",
        period: "Jan 2023 – Jan 2024",
        bullets: [
          "Executed daily short-form video (Reels) content-marketing strategy and post-production.",
        ],
      },
    ],
    projects: [
      {
        title: "HIMAGE-ITS & G-STATION Graphic Standard Manual (GSM)",
        tag: "Brand Identity / Editorial Layout",
        svgSlotName: "project-gsm.svg",
        svgType: "gsm",
        description:
          "Comprehensive visual identity guidelines governing typography, grid geometry, burgundy-charcoal color tokens, and publication consistency across multi-channel campaigns.",
        link: "https://portoramy.netlify.app",
      },
      {
        title: "Madjadevs Original Light Novel IP & Launch Architecture",
        tag: "IP Development / Content Strategy",
        svgSlotName: "project-madjadevs.svg",
        svgType: "ip",
        description:
          "End-to-end narrative worldbuilding, visual key-art direction, and audience-centric social distribution funnel for an original light novel series.",
        link: "https://portoramy.netlify.app",
      },
      {
        title: "HIMAGE-ITS Company Video Profile & ILITS Aftermovie",
        tag: "Storyboarding / Directing / Post-Production",
        svgSlotName: "project-video.svg",
        svgType: "video",
        description:
          "Directed cinematography, crew allocation, narrative pacing, and post-production grading from initial storyboard frames to final release.",
        link: "https://portoramy.netlify.app",
      },
    ],
    skills: [
      "Media & Content Strategy",
      "Brand Identity (GSM)",
      "UI/UX Prototyping (Figma)",
      "Audience-Centric Storytelling",
      "Storyboarding & Directing",
      "Cross-Functional Leadership",
    ],
  },
};

/**
 * ============================================================================
 * 2. MODULAR SVG SLOTS (AUTO-LOADS /assets/svg/*.svg WITH BLUEPRINT FALLBACK)
 * ============================================================================
 */
function HeroCenterpieceSvgSlot({ onTrigger }) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={onTrigger}
      aria-label="Explore Dual Discipline Portfolio"
      className="group relative block w-[210px] sm:w-[250px] md:w-[280px] aspect-[280/380] bg-[#1A1A1A] border-2 border-[#8C2F3D] shadow-[8px_8px_0px_#8C2F3D] hover:shadow-[12px_12px_0px_#F0EDEB] hover:border-[#F0EDEB] transition-all duration-300 focus:outline-none cursor-pointer overflow-hidden"
    >
      {!imgError ? (
        <img
          src="/assets/svg/hero-center.svg"
          alt="Ramadhan Aulia Malin — Dual Discipline Centerpiece"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <>
          {/* Top Blueprint Bar (Shown until /assets/svg/hero-center.svg is added) */}
          <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-[#8C2F3D]/70 bg-[#1A1A1A] font-mono text-[9px] tracking-widest uppercase text-[#F0EDEB]/80">
            <span>SLOT: HERO-CENTER.SVG</span>
            <span className="text-[#F0EDEB] bg-[#8C2F3D] px-1.5 py-0.5">01</span>
          </div>

          <div className="relative w-full h-[calc(100%-28px)] overflow-hidden flex items-center justify-center bg-[#1A1A1A]">
            <svg
              viewBox="0 0 280 352"
              className="w-full h-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <line x1="70" y1="0" x2="70" y2="352" stroke="#F0EDEB" strokeOpacity="0.1" />
              <line x1="140" y1="0" x2="140" y2="352" stroke="#8C2F3D" strokeOpacity="0.6" />
              <line x1="210" y1="0" x2="210" y2="352" stroke="#F0EDEB" strokeOpacity="0.1" />
              <line x1="0" y1="88" x2="280" y2="88" stroke="#F0EDEB" strokeOpacity="0.1" />
              <line x1="0" y1="176" x2="280" y2="176" stroke="#8C2F3D" strokeOpacity="0.6" />
              <line x1="0" y1="264" x2="280" y2="264" stroke="#F0EDEB" strokeOpacity="0.1" />

              <circle cx="140" cy="176" r="102" stroke="#F0EDEB" strokeOpacity="0.25" strokeDasharray="4 4" />
              <circle cx="140" cy="176" r="72" stroke="#F0EDEB" strokeOpacity="0.55" />
              <circle cx="140" cy="176" r="42" stroke="#8C2F3D" strokeWidth="2" />

              <rect x="140" y="74" width="102" height="204" fill="#8C2F3D" fillOpacity="0.32" stroke="#F0EDEB" strokeWidth="1.2" />
              <line x1="140" y1="74" x2="242" y2="278" stroke="#F0EDEB" strokeOpacity="0.45" />

              <circle cx="140" cy="176" r="24" fill="#F0EDEB" />
              <path d="M140 152 A24 24 0 0 1 140 200 A12 12 0 0 1 140 176 A12 12 0 0 0 140 152 Z" fill="#1A1A1A" />
              <circle cx="140" cy="164" r="3.5" fill="#F0EDEB" />
              <circle cx="140" cy="188" r="3.5" fill="#8C2F3D" />

              <path d="M14 10V22M8 16H20" stroke="#F0EDEB" strokeWidth="1.2" />
              <path d="M266 10V22M260 16H272" stroke="#F0EDEB" strokeWidth="1.2" />
              <path d="M14 330V342M8 336H20" stroke="#F0EDEB" strokeWidth="1.2" />
              <path d="M266 330V342M260 336H272" stroke="#F0EDEB" strokeWidth="1.2" />
            </svg>

            <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between bg-[#1A1A1A]/90 border border-[#F0EDEB]/25 px-2.5 py-1.5 font-mono text-[10px] text-[#F0EDEB]">
              <span>dual pipeline</span>
              <span className="inline-flex items-center gap-1 text-[#F0EDEB] group-hover:translate-x-0.5 transition-transform">
                inspect <IconArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </>
      )}
    </button>
  );
}

function ProjectSvgSlot({ slotName, type = "gis" }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative w-full aspect-[16/9] bg-[#1A1A1A] border border-[#F0EDEB]/25 overflow-hidden">
      {!imgError ? (
        <img
          src={`/assets/svg/${slotName}`}
          alt={slotName}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <>
          <svg
            viewBox="0 0 400 225"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 45H400M0 90H400M0 135H400M0 180H400M80 0V225M160 0V225M240 0V225M320 0V225"
              stroke="#F0EDEB"
              strokeOpacity="0.08"
            />

            {type === "gis" || type === "webgis" ? (
              <>
                <path
                  d="M30 165 C100 120, 140 190, 210 135 C270 90, 320 140, 375 80"
                  stroke="#8C2F3D"
                  strokeWidth="2.5"
                />
                <path
                  d="M25 130 C95 85, 150 155, 220 105 C280 60, 330 105, 380 50"
                  stroke="#F0EDEB"
                  strokeOpacity="0.45"
                  strokeDasharray="5 4"
                />
                <circle cx="210" cy="135" r="18" stroke="#F0EDEB" strokeWidth="1.2" />
                <circle cx="210" cy="135" r="4" fill="#8C2F3D" />
              </>
            ) : (
              <>
                <rect x="44" y="34" width="136" height="157" stroke="#F0EDEB" strokeOpacity="0.45" />
                <rect x="196" y="34" width="160" height="72" fill="#8C2F3D" fillOpacity="0.38" stroke="#F0EDEB" strokeOpacity="0.6" />
                <rect x="196" y="118" width="160" height="73" stroke="#F0EDEB" strokeOpacity="0.3" strokeDasharray="4 4" />
                <line x1="44" y1="34" x2="180" y2="191" stroke="#8C2F3D" strokeWidth="1.5" />
              </>
            )}

            <path d="M12 8V18M7 13H17" stroke="#F0EDEB" strokeOpacity="0.7" />
            <path d="M388 8V18M383 13H393" stroke="#F0EDEB" strokeOpacity="0.7" />
            <path d="M12 207V217M7 212H17" stroke="#F0EDEB" strokeOpacity="0.7" />
            <path d="M388 207V217M383 212H393" stroke="#F0EDEB" strokeOpacity="0.7" />
          </svg>

          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between bg-[#1A1A1A]/90 border border-[#8C2F3D] px-2 py-1 font-mono text-[10px] text-[#F0EDEB]">
            <span className="truncate">READY: /assets/svg/{slotName}</span>
            <span className="uppercase text-[#F0EDEB]/70 ml-2 shrink-0">400×225</span>
          </div>
        </>
      )}
    </div>
  );
}

function PersonaCutoutSvgSlot() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative w-[210px] sm:w-[240px] aspect-[260/300] select-none">
      {!imgError ? (
        <img
          src="/assets/svg/persona-cutout.svg"
          alt="Ramadhan Aulia Malin"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.65)]"
        />
      ) : (
        <>
          <svg
            viewBox="0 0 260 300"
            className="w-full h-full drop-shadow-[0_10px_24px_rgba(0,0,0,0.65)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M62 292 L54 196 C48 164, 68 140, 96 134 C84 120, 82 96, 94 78 C102 64, 118 56, 134 56 C152 56, 168 66, 174 84 C180 102, 174 122, 162 134 C192 140, 214 162, 224 192 L240 232 L212 248 L198 292 Z"
              fill="#1A1A1A"
              stroke="#F0EDEB"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <circle cx="133" cy="96" r="28" fill="#F0EDEB" fillOpacity="0.16" stroke="#F0EDEB" strokeWidth="1.5" />
            <path d="M104 82 Q133 68 164 82 L172 86 L102 86 Z" fill="#F0EDEB" />
            <rect x="114" y="92" width="15" height="9" stroke="#F0EDEB" strokeWidth="1.5" />
            <rect x="135" y="92" width="15" height="9" stroke="#F0EDEB" strokeWidth="1.5" />
            <line x1="129" y1="96" x2="135" y2="96" stroke="#F0EDEB" strokeWidth="1.5" />
            <path
              d="M72 288 L68 198 C68 172, 92 152, 133 152 C174 152, 198 172, 204 202 L192 288 Z"
              fill="#262626"
              stroke="#F0EDEB"
              strokeOpacity="0.4"
              strokeWidth="1.2"
            />
            <line x1="133" y1="152" x2="133" y2="288" stroke="#8C2F3D" strokeWidth="2.5" />
          </svg>

          <div className="absolute bottom-2 inset-x-3 bg-[#1A1A1A]/95 border border-[#F0EDEB] px-2 py-1 text-center font-mono text-[9px] text-[#F0EDEB]">
            READY: PERSONA-CUTOUT.SVG
          </div>
        </>
      )}
    </div>
  );
}

/**
 * ============================================================================
 * 3. RESPONSIVE EXPERIENCE & PROJECT DRAWER (BOTTOM SHEET ON MOBILE)
 * ============================================================================
 */
function ExperienceDrawer({ isOpen, discipline, onSwitchDiscipline, onClose }) {
  const data = PORTFOLIO_DATA[discipline] || PORTFOLIO_DATA.engineer;

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#0D0507]/85 backdrop-blur-sm animate-fadeIn"
      />

      {/* Mobile Bottom Sheet / Desktop Neo-Brutalist Drawer */}
      <div className="relative z-10 w-full md:max-w-4xl max-h-[89dvh] md:max-h-[86vh] flex flex-col bg-[#1A1A1A] text-[#F0EDEB] border-t-2 md:border-2 border-[#8C2F3D] md:shadow-[8px_8px_0px_#8C2F3D] animate-drawerSlideUp">
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-2 px-4 sm:px-6 py-3.5 bg-[#1A1A1A] border-b border-[#8C2F3D]">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onSwitchDiscipline("engineer")}
              className={`px-3 py-1.5 font-mono text-xs lowercase border transition-colors cursor-pointer ${
                discipline === "engineer"
                  ? "bg-[#F0EDEB] text-[#1A1A1A] border-[#F0EDEB] font-bold"
                  : "bg-transparent text-[#F0EDEB]/75 border-[#F0EDEB]/25 hover:border-[#F0EDEB]"
              }`}
            >
              left brain // engineer
            </button>
            <button
              type="button"
              onClick={() => onSwitchDiscipline("creative")}
              className={`px-3 py-1.5 font-mono text-xs lowercase border transition-colors cursor-pointer ${
                discipline === "creative"
                  ? "bg-[#8C2F3D] text-[#F0EDEB] border-[#F0EDEB] font-bold"
                  : "bg-transparent text-[#F0EDEB]/75 border-[#F0EDEB]/25 hover:border-[#F0EDEB]"
              }`}
            >
              right brain // creative
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close work history popup"
            className="p-2 border border-[#F0EDEB]/30 hover:border-[#F0EDEB] hover:bg-[#8C2F3D] text-[#F0EDEB] transition-colors cursor-pointer"
          >
            <IconClose className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-4 sm:px-6 py-6 space-y-8">
          <div className="space-y-4">
            <div className="inline-block px-2.5 py-1 bg-[#8C2F3D] text-[#F0EDEB] font-mono text-[11px] uppercase tracking-wider">
              {data.label} — curriculum vitae
            </div>
            <h2
              id="drawer-title"
              className="text-2xl sm:text-4xl font-extrabold tracking-tight lowercase text-[#F0EDEB]"
            >
              {data.roleTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#F0EDEB]/80 max-w-2xl leading-relaxed">
              {data.tagline}
            </p>

            {/* 4-Metric Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
              {data.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-3 border border-[#F0EDEB]/20 bg-[#222222]"
                >
                  <div className="text-xl sm:text-2xl font-extrabold text-[#F0EDEB]">
                    {m.value}
                  </div>
                  <div className="font-mono text-[11px] text-[#F0EDEB]/70 lowercase mt-0.5">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Work Experience Timeline */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#F0EDEB]/70 border-b border-[#F0EDEB]/15 pb-2">
              01 // work & leadership history ({data.experiences.length})
            </h3>
            <div className="space-y-3.5">
              {data.experiences.map((exp, idx) => (
                <div
                  key={`${exp.org}-${idx}`}
                  className="p-4 border border-[#F0EDEB]/20 bg-[#1F1F1F] hover:border-[#8C2F3D] transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h4 className="font-bold text-base sm:text-lg text-[#F0EDEB]">
                      {exp.role}
                    </h4>
                    <span className="font-mono text-xs px-2 py-0.5 bg-[#8C2F3D] text-[#F0EDEB] self-start">
                      {exp.period}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-xs text-[#F0EDEB]/70 mt-1">
                    <span>{exp.org}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <IconPin className="w-3 h-3" />
                      {exp.location}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-[#F0EDEB]/85 list-disc pl-4 leading-relaxed">
                    {exp.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Works + Replaceable SVG Placeholders */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#F0EDEB]/70 border-b border-[#F0EDEB]/15 pb-2">
              02 // selected artifacts & deliverables
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {data.projects.map((proj) => (
                <div
                  key={proj.title}
                  className="flex flex-col justify-between border border-[#F0EDEB]/25 bg-[#1F1F1F] p-3.5 space-y-3"
                >
                  <div className="space-y-3">
                    <ProjectSvgSlot
                      slotName={proj.svgSlotName}
                      type={proj.svgType}
                    />
                    <div className="font-mono text-[10px] text-[#F0EDEB] bg-[#8C2F3D] inline-block px-2 py-0.5">
                      {proj.tag}
                    </div>
                    <h4 className="font-bold text-sm text-[#F0EDEB] leading-snug">
                      {proj.title}
                    </h4>
                    <p className="text-xs text-[#F0EDEB]/75 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>

                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-between w-full px-3 py-2 border border-[#F0EDEB]/40 hover:bg-[#F0EDEB] hover:text-[#1A1A1A] font-mono text-xs transition-colors"
                  >
                    <span>inspect artifact</span>
                    <IconExternal className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Technical / Creative Stack */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#F0EDEB]/70 border-b border-[#F0EDEB]/15 pb-2">
              03 // core toolkit
            </h3>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 border border-[#F0EDEB]/30 bg-[#222222] font-mono text-xs text-[#F0EDEB]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Drawer Footer CTA */}
          <div className="pt-4 border-t border-[#F0EDEB]/20 flex flex-wrap items-center justify-between gap-3">
            <a
              href="mailto:ramyonwork@gmail.com"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#8C2F3D] text-[#F0EDEB] border border-[#F0EDEB] font-mono text-xs hover:bg-[#F0EDEB] hover:text-[#1A1A1A] transition-colors"
            >
              <IconMail className="w-3.5 h-3.5" />
              ramyonwork@gmail.com
            </a>
            <a
              href="https://portoramy.netlify.app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#F0EDEB]/40 text-[#F0EDEB] font-mono text-xs hover:border-[#F0EDEB] transition-colors"
            >
              <IconFile className="w-3.5 h-3.5" />
              portoramy.netlify.app
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * 4. MAIN APPLICATION
 * ============================================================================
 */
export default function App() {
  const [activeDiscipline, setActiveDiscipline] = useState("engineer");
  const [hoveredBrain, setHoveredBrain] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const openBrainDrawer = (discipline) => {
    setActiveDiscipline(discipline);
    setDrawerOpen(true);
  };

  return (
    <div
      id="top"
      className="relative min-h-screen w-full text-[#F0EDEB] selection:bg-[#8C2F3D] selection:text-[#F0EDEB] overflow-x-hidden"
      style={{
        backgroundColor: "#240D11",
        backgroundImage: [
          "radial-gradient(ellipse at 50% 20%, rgba(140, 47, 61, 0.34), transparent 65%)",
          "radial-gradient(ellipse at 20% 78%, rgba(140, 47, 61, 0.22), transparent 60%)",
          "repeating-linear-gradient(90deg, rgba(26, 26, 26, 0.34) 0px, rgba(26, 26, 26, 0.08) 90px, rgba(140, 47, 61, 0.16) 195px, rgba(26, 26, 26, 0.32) 310px)",
          "linear-gradient(180deg, #1E0A0E 0%, #2B0F14 48%, #1A080B 100%)",
        ].join(", "),
      }}
    >
      {/* Google Fonts, Layout Guardrails & Spring Keyframes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;700&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,700;0,800;1,400&display=swap');
        html, body, #root {
          width: 100%;
          max-width: 100%;
          margin: 0;
          padding: 0;
          scroll-behavior: smooth;
          font-family: 'Plus Jakarta Sans', sans-serif;
          background-color: #240D11;
        }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        .font-editorial { font-family: 'Instrument Serif', serif; }
        .gsm-trapezoid {
          clip-path: polygon(0 4%, 100% 0%, 98% 96%, 2% 100%);
        }
        .fluid-brain-pane {
          transition: flex-grow 520ms cubic-bezier(0.22, 1, 0.36, 1), background-color 300ms ease;
        }
        .fluid-yinyang {
          transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(-5px); }
          50% { transform: translateY(5px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes drawerSlideUp {
          from { opacity: 0.4; transform: translateY(36px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-float-a { animation: floatSlow 5s ease-in-out infinite; }
        .animate-float-b { animation: floatSlow 5.8s ease-in-out infinite 0.7s; }
        .animate-fadeIn { animation: fadeIn 220ms ease-out forwards; }
        .animate-drawerSlideUp { animation: drawerSlideUp 320ms cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        @media (prefers-reduced-motion: reduce) {
          .animate-float-a, .animate-float-b { animation: none; }
        }
      `}</style>

      {/* SILKY BURGUNDY (#8C2F3D) & CHARCOAL BLACK (#1A1A1A) WOODGRAIN TEXTURE OVERLAY */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 w-full h-full z-30"
      >
        <defs>
          <filter id="burgundy-woodgrain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.11 0.0065"
              numOctaves="4"
              seed="14"
              stitchTiles="stitch"
              result="fibers"
            />
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.007 0.014"
              numOctaves="2"
              seed="7"
              stitchTiles="stitch"
              result="knots"
            />
            <feDisplacementMap
              in="fibers"
              in2="knots"
              scale="16"
              xChannelSelector="R"
              yChannelSelector="G"
              result="warpedWood"
            />
            <feGaussianBlur
              in="warpedWood"
              stdDeviation="0.45"
              result="smoothWood"
            />
            <feComponentTransfer in="smoothWood" result="stainedWood">
              <feFuncR type="table" tableValues="0.102 0.24 0.42 0.549" />
              <feFuncG type="table" tableValues="0.102 0.12 0.16 0.184" />
              <feFuncB type="table" tableValues="0.102 0.14 0.20 0.239" />
              <feFuncA type="table" tableValues="0.65 0.65" />
            </feComponentTransfer>
          </filter>
        </defs>
        <rect
          width="100%"
          height="100%"
          filter="url(#burgundy-woodgrain)"
          className="opacity-[0.58] mix-blend-soft-light"
        />
      </svg>

      {/* =====================================================================
          1. TOP MINIMALIST NAVBAR
         ===================================================================== */}
      <header className="relative z-20 max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-2 flex items-center justify-between">
        <a
          href="#top"
          className="font-extrabold text-lg sm:text-xl tracking-tight lowercase text-[#F0EDEB]"
        >
          ramy.
        </a>
        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-3.5 sm:gap-6 text-[11px] sm:text-xs font-medium lowercase text-[#F0EDEB]/85"
        >
          <a href="#top" className="hover:text-[#F0EDEB] transition-colors">
            top
          </a>
          <a href="#what-i-do" className="hover:text-[#F0EDEB] transition-colors">
            what i do
          </a>
          <a
            href="#selected-work"
            className="hover:text-[#F0EDEB] transition-colors"
          >
            selected work
          </a>
          <a href="#about" className="hover:text-[#F0EDEB] transition-colors">
            about
          </a>
          <a href="#contact" className="hover:text-[#F0EDEB] transition-colors">
            contact
          </a>
        </nav>
      </header>

      {/* =====================================================================
          2. MONUMENTAL 3-LAYER SPATIAL DEPTH HERO
         ===================================================================== */}
      <section className="relative z-10 min-h-[88dvh] max-w-6xl mx-auto px-4 sm:px-8 py-10 flex flex-col items-center justify-center text-center">
        <div className="mb-4 sm:mb-6 space-y-1">
          <div className="inline-block px-3 py-1 bg-[#1A1A1A] border border-[#8C2F3D] font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#F0EDEB]">
            ramadhan aulia malin
          </div>
          <p className="text-xl sm:text-3xl text-[#F0EDEB]">
            <span className="font-bold lowercase">from raw coordinates </span>
            <span className="font-editorial italic text-2xl sm:text-4xl text-[#F0EDEB]/95">
              to final pixel.
            </span>
          </p>
        </div>

        {/* 3-Layer Overlapping Stage */}
        <div className="relative w-full flex items-center justify-center my-2 sm:my-4">
          {/* LAYER 1 (Background): Monumental Edge-to-Edge Typography */}
          <h1
            aria-label="ramy."
            className="select-none pointer-events-none font-extrabold lowercase tracking-[-0.06em] leading-[0.82] text-[#F0EDEB] text-[clamp(6.2rem,25vw,19rem)]"
          >
            ramy.
          </h1>

          {/* LAYER 2 (Midground): Overlapping Centerpiece Monolith SVG Slot */}
          <div className="relative z-10 -my-12 sm:-my-20">
            <HeroCenterpieceSvgSlot
              onTrigger={() => {
                const el = document.getElementById("selected-work");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            />
          </div>

          {/* LAYER 3 (Foreground): Floating Coordinate & Editorial Stamps */}
          <div className="animate-float-a hidden sm:flex items-center gap-1.5 absolute top-3 left-6 md:left-14 px-2.5 py-1 bg-[#1A1A1A] border border-[#F0EDEB]/35 font-mono text-[11px] text-[#F0EDEB]">
            <IconCompass className="w-3.5 h-3.5 text-[#8C2F3D]" />
            <span>-7.2819° S, 112.7944° E</span>
          </div>

          <div className="animate-float-b hidden sm:flex items-center gap-1.5 absolute bottom-4 left-10 md:left-20 px-2.5 py-1 bg-[#8C2F3D] border border-[#F0EDEB] font-mono text-[11px] text-[#F0EDEB]">
            <IconLayers className="w-3.5 h-3.5" />
            <span>PS-InSAR // 117 SCENES</span>
          </div>

          <div className="animate-float-b hidden sm:flex items-center gap-1.5 absolute top-6 right-6 md:right-14 px-2.5 py-1 bg-[#F0EDEB] text-[#1A1A1A] border border-[#1A1A1A] font-mono text-[11px] font-bold">
            <IconPen className="w-3.5 h-3.5 text-[#8C2F3D]" />
            <span>GSM // BRAND ARCHITECT</span>
          </div>

          <div className="animate-float-a hidden sm:flex items-center gap-1.5 absolute bottom-3 right-10 md:right-20 px-2.5 py-1 bg-[#1A1A1A] border border-[#8C2F3D] font-mono text-[11px] text-[#F0EDEB]">
            <span>ONE PIPELINE // ONE PERSON</span>
          </div>
        </div>

        {/* Bottom Sub-Copy & Primary CTA */}
        <div className="mt-10 sm:mt-14 max-w-md mx-auto space-y-4">
          <p className="text-xs sm:text-sm text-[#F0EDEB]/85 leading-relaxed lowercase">
            the one who led the acquisition, processed the geodata, built the
            web platform, and designed the interface. all{" "}
            <strong className="text-[#F0EDEB] font-bold">one</strong> pipeline,
            all <strong className="text-[#F0EDEB] font-bold">one</strong>{" "}
            person.
          </p>
          <a
            href="#selected-work"
            className="inline-flex items-center gap-2.5 px-4 py-2 bg-[#1A1A1A]/90 border border-[#F0EDEB] text-xs font-medium lowercase text-[#F0EDEB] hover:bg-[#8C2F3D] transition-colors"
          >
            <span>explore my portfolio</span>
            <span className="inline-flex items-center justify-center w-4 h-4 bg-[#F0EDEB] text-[#1A1A1A]">
              <IconArrowRight className="w-3 h-3" />
            </span>
          </a>
        </div>
      </section>

      {/* =====================================================================
          3. WHAT I DO (TILTED NEO-BRUTALIST TRAPEZOID SLAB)
         ===================================================================== */}
      <section
        id="what-i-do"
        className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-24"
      >
        <h2 className="text-2xl sm:text-3xl font-extrabold lowercase tracking-tight text-[#F0EDEB] mb-3 sm:-rotate-1">
          what i do.
        </h2>

        <div
          className="gsm-trapezoid p-7 sm:p-12 border border-[#F0EDEB]/20"
          style={{
            background:
              "linear-gradient(105deg, #1A1A1A 0%, #3E1219 52%, #8C2F3D 100%)",
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            <div className="space-y-2.5">
              <h3 className="text-xl sm:text-2xl font-extrabold lowercase text-[#F0EDEB]">
                build.
              </h3>
              <p className="text-xs sm:text-sm text-[#F0EDEB]/85 leading-relaxed lowercase">
                i develop webgis platforms, from spatial databases to
                interactive dashboards. the full stack, gis-flavored.
              </p>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xl sm:text-2xl font-extrabold lowercase text-[#F0EDEB]">
                analyze.
              </h3>
              <p className="text-xs sm:text-sm text-[#F0EDEB]/85 leading-relaxed lowercase">
                satellite imagery, lidar processing, flood hazard mapping. i
                extract insight from raw data and make it visual.
              </p>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xl sm:text-2xl font-extrabold lowercase text-[#F0EDEB]">
                design.
              </h3>
              <p className="text-xs sm:text-sm text-[#F0EDEB]/85 leading-relaxed lowercase">
                ui/ux, visual identity, copywriting. if the product works but
                nobody wants to use it, that's where i come in.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end mt-3">
          <a
            href="#selected-work"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1A1A1A] border border-[#F0EDEB]/70 text-xs lowercase text-[#F0EDEB] hover:bg-[#8C2F3D] transition-colors"
          >
            <span>see my works</span>
            <span className="inline-flex items-center justify-center w-4 h-4 bg-[#F0EDEB] text-[#1A1A1A]">
              <IconArrowRight className="w-3 h-3" />
            </span>
          </a>
        </div>
      </section>

      {/* =====================================================================
          4. SELECTED WORKS — FLUID YIN & YANG SPLIT (50:50 WEIGHT)
         ===================================================================== */}
      <section
        id="selected-work"
        className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-20"
      >
        <div className="text-center mb-6 space-y-1">
          <h2 className="text-2xl sm:text-4xl font-extrabold lowercase tracking-tight text-[#F0EDEB]">
            selected works.
          </h2>
          <p className="font-mono text-[11px] text-[#F0EDEB]/75 lowercase">
            tap either side to open cv history & deliverables popup
          </p>
        </div>

        {/* Fluid Split Container */}
        <div className="relative flex flex-col md:flex-row w-full min-h-[420px] md:min-h-[340px] border-2 border-[#F0EDEB]/35 overflow-hidden">
          {/* CENTER YIN & YANG WATERMARK EMBLEM */}
          <div
            aria-hidden="true"
            style={{
              transform: `translate(-50%, -50%) rotate(${
                hoveredBrain === "engineer"
                  ? "-45deg"
                  : hoveredBrain === "creative"
                  ? "45deg"
                  : "0deg"
              })`,
            }}
            className="fluid-yinyang pointer-events-none absolute left-1/2 top-1/2 z-20 w-24 h-24 sm:w-32 sm:h-32 opacity-30"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle
                cx="50"
                cy="50"
                r="48"
                fill="#8C2F3D"
                stroke="#F0EDEB"
                strokeWidth="2"
              />
              <path
                d="M50 2 A48 48 0 0 1 50 98 A24 24 0 0 1 50 50 A24 24 0 0 0 50 2 Z"
                fill="#1A1A1A"
              />
              <circle cx="50" cy="26" r="7" fill="#8C2F3D" />
              <circle cx="50" cy="74" r="7" fill="#1A1A1A" />
            </svg>
          </div>

          {/* LEFT BRAIN: ENGINEER SIDE (#1A1A1A) */}
          <div
            onMouseEnter={() => setHoveredBrain("engineer")}
            onMouseLeave={() => setHoveredBrain(null)}
            onClick={() => openBrainDrawer("engineer")}
            style={{
              flexGrow:
                hoveredBrain === "engineer"
                  ? 1.65
                  : hoveredBrain === "creative"
                  ? 0.65
                  : 1,
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openBrainDrawer("engineer");
              }
            }}
            className="fluid-brain-pane relative z-10 flex-1 basis-0 bg-[#1A1A1A] p-7 sm:p-10 flex flex-col justify-between items-start text-left border-b-2 md:border-b-0 md:border-r-2 border-[#8C2F3D] cursor-pointer group focus:outline-none"
          >
            <div className="space-y-3 max-w-xs">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#F0EDEB]/60">
                01 // geomatics & webgis
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold italic lowercase leading-none text-[#F0EDEB]">
                left
                <br />
                brain
              </h3>
              <p className="text-xs sm:text-sm text-[#F0EDEB]/85 lowercase leading-relaxed pt-1">
                {PORTFOLIO_DATA.engineer.tagline}
              </p>
            </div>

            <div className="mt-8 inline-flex items-center gap-2.5 px-3.5 py-2 bg-[#262626] border border-[#F0EDEB]/60 group-hover:bg-[#F0EDEB] group-hover:text-[#1A1A1A] text-xs font-medium lowercase transition-colors">
              <span>{PORTFOLIO_DATA.engineer.ctaLabel}</span>
              <span className="inline-flex items-center justify-center w-4 h-4 bg-[#F0EDEB] text-[#1A1A1A] group-hover:bg-[#1A1A1A] group-hover:text-[#F0EDEB]">
                <IconArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>

          {/* RIGHT BRAIN: CREATIVE SIDE (#8C2F3D) */}
          <div
            onMouseEnter={() => setHoveredBrain("creative")}
            onMouseLeave={() => setHoveredBrain(null)}
            onClick={() => openBrainDrawer("creative")}
            style={{
              flexGrow:
                hoveredBrain === "creative"
                  ? 1.65
                  : hoveredBrain === "engineer"
                  ? 0.65
                  : 1,
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openBrainDrawer("creative");
              }
            }}
            className="fluid-brain-pane relative z-10 flex-1 basis-0 bg-[#8C2F3D] p-7 sm:p-10 flex flex-col justify-between items-start md:items-end text-left md:text-right cursor-pointer group focus:outline-none"
          >
            <div className="space-y-3 max-w-xs">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#F0EDEB]/80">
                02 // gsm, ip & motion
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold italic lowercase leading-none text-[#F0EDEB]">
                right
                <br />
                brain
              </h3>
              <p className="text-xs sm:text-sm text-[#F0EDEB]/95 lowercase leading-relaxed pt-1">
                {PORTFOLIO_DATA.creative.tagline}
              </p>
            </div>

            <div className="mt-8 inline-flex items-center gap-2.5 px-3.5 py-2 bg-[#1A1A1A]/35 border border-[#F0EDEB]/80 group-hover:bg-[#F0EDEB] group-hover:text-[#1A1A1A] text-xs font-medium lowercase transition-colors">
              <span>{PORTFOLIO_DATA.creative.ctaLabel}</span>
              <span className="inline-flex items-center justify-center w-4 h-4 bg-[#F0EDEB] text-[#1A1A1A] group-hover:bg-[#1A1A1A] group-hover:text-[#F0EDEB]">
                <IconArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. ABOUT SECTION
         ===================================================================== */}
      <section
        id="about"
        className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-20"
      >
        <div className="max-w-2xl space-y-4">
          <h2 className="text-2xl sm:text-4xl font-extrabold lowercase tracking-tight text-[#F0EDEB]">
            about.
          </h2>
          <p className="text-sm sm:text-base text-[#F0EDEB]/90 leading-relaxed lowercase">
            geomatics engineering graduate from institut teknologi sepuluh
            nopember (its) with field & spatial analytics experience at atr/bpn
            and bnpb — paired with multi-channel creative direction, graphic
            standard manuals (gsm), and original ip development. part engineer,
            part designer, part writer: i sit behind the data and make systems
            work, look good, and make sense to people.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={() => openBrainDrawer("engineer")}
              className="px-3.5 py-2 bg-[#1A1A1A] border border-[#F0EDEB]/50 font-mono text-xs lowercase text-[#F0EDEB] hover:border-[#F0EDEB] transition-colors cursor-pointer"
            >
              open engineer cv ↗
            </button>
            <button
              type="button"
              onClick={() => openBrainDrawer("creative")}
              className="px-3.5 py-2 bg-[#8C2F3D] border border-[#F0EDEB]/80 font-mono text-xs lowercase text-[#F0EDEB] hover:bg-[#F0EDEB] hover:text-[#1A1A1A] transition-colors cursor-pointer"
            >
              open creative cv ↗
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. CONTACT & STICKER-CUTOUT PERSONA FOOTER
         ===================================================================== */}
      <footer
        id="contact"
        className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-0"
      >
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-10 border-t border-[#F0EDEB]/20 pt-12">
          <div className="pb-12 space-y-5 w-full md:max-w-sm">
            <div>
              <h2 className="text-2xl sm:text-4xl font-extrabold lowercase tracking-tight text-[#F0EDEB]">
                feel intrigued?
              </h2>
              <p className="text-sm sm:text-base font-medium lowercase text-[#F0EDEB]/85">
                let's work together
              </p>
            </div>

            <div className="space-y-2.5">
              <a
                href="mailto:ramyonwork@gmail.com"
                className="flex items-center gap-3 p-3 bg-[#1A1A1A]/85 border border-[#F0EDEB]/25 hover:border-[#F0EDEB] transition-colors"
              >
                <span className="p-1.5 bg-[#F0EDEB] text-[#1A1A1A]">
                  <IconMail className="w-4 h-4" />
                </span>
                <span className="text-xs sm:text-sm font-mono text-[#F0EDEB]">
                  ramyonwork@gmail.com
                </span>
              </a>

              <a
                href="https://linkedin.com/in/ramymalin"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 bg-[#1A1A1A]/85 border border-[#F0EDEB]/25 hover:border-[#F0EDEB] transition-colors"
              >
                <span className="p-1.5 bg-[#F0EDEB] text-[#1A1A1A]">
                  <LinkedinIcon className="w-4 h-4" />
                </span>
                <span className="text-xs sm:text-sm text-[#F0EDEB]">
                  Ramadhan Aulia Malin
                </span>
              </a>

              <a
                href="https://instagram.com/ramymalin"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 bg-[#1A1A1A]/85 border border-[#F0EDEB]/25 hover:border-[#F0EDEB] transition-colors"
              >
                <span className="p-1.5 bg-[#F0EDEB] text-[#1A1A1A]">
                  <InstagramIcon className="w-4 h-4" />
                </span>
                <span className="text-xs sm:text-sm font-mono text-[#F0EDEB]">
                  @ramymalin
                </span>
              </a>
            </div>
          </div>

          <div className="self-center md:self-end">
            <PersonaCutoutSvgSlot />
          </div>
        </div>
      </footer>

      {/* =====================================================================
          7. INTERACTIVE CV & WORK HISTORY POPUP DRAWER
         ===================================================================== */}
      <ExperienceDrawer
        isOpen={drawerOpen}
        discipline={activeDiscipline}
        onSwitchDiscipline={(next) => setActiveDiscipline(next)}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}