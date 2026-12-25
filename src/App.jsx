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

const IconStar = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 0.8L14.9 8.6L23.2 9.2L16.8 14.5L18.9 22.8L12 18.2L5.1 22.8L7.2 14.5L0.8 9.2L9.1 8.6L12 0.8Z" />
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
      className="group relative block shrink-0 w-[138px] min-[390px]:w-[158px] md:w-[260px] lg:w-[305px] aspect-[280/360] bg-[#1A1A1A] border-[3px] border-[#F0EDEB] outline outline-2 outline-[#8C2F3D] shadow-[5px_5px_0px_#0D0507,9px_9px_0px_#8C2F3D] md:shadow-[8px_8px_0px_#0D0507,14px_14px_0px_#8C2F3D] hover:-rotate-1 hover:scale-[1.03] hover:shadow-[10px_10px_0px_#0D0507,16px_16px_0px_#F0EDEB] transition-all duration-200 focus:outline-none cursor-pointer overflow-hidden rotate-[1.5deg]"
    >
      {!imgError ? (
        <img
          src="/assets/svg/hero-center.svg"
          alt="Ramadhan Aulia Malin — Dual Discipline Centerpiece"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-center"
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
 * 3. RESPONSIVE EXPERIENCE & PROJECT DRAWER (PERSONA 5 CONFIDANT MENU STYLE)
 * ============================================================================
 */
function ExperienceDrawer({ isOpen, discipline, onSwitchDiscipline, onClose }) {
  const data = PORTFOLIO_DATA[discipline] || PORTFOLIO_DATA.engineer;
  const isEngineer = discipline === "engineer";
  const titleWords = data.roleTitle.split(" ");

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
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
    >
      {/* Dramatic P5 Takeover Backdrop with Diagonal Speed-Slash Shards */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#0D0507]/90 backdrop-blur-sm animate-fadeIn overflow-hidden"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 900"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-90"
          preserveAspectRatio="none"
        >
          <polygon points="0,680 1440,80 1440,260 0,860" fill="#8C2F3D" fillOpacity="0.48" />
          <polygon points="0,872 1440,272 1440,288 0,888" fill="#F0EDEB" fillOpacity="0.28" />
          <polygon points="1040,0 1320,0 920,900 760,900" fill="#1A1A1A" fillOpacity="0.7" />
          <polygon points="160,0 215,0 0,480 0,360" fill="#F0EDEB" fillOpacity="0.16" />
        </svg>
        <div className="p5-halftone pointer-events-none absolute inset-0 opacity-20" />
      </div>

      {/* Mobile Bottom Sheet / Desktop P5 Comic Dossier Shell */}
      <div className="relative z-10 w-full md:max-w-5xl max-h-[90dvh] md:max-h-[88vh] flex flex-col bg-[#1A1A1A] text-[#F0EDEB] border-t-[4px] md:border-[4px] border-[#F0EDEB] md:outline md:outline-2 md:outline-[#8C2F3D] md:shadow-[10px_10px_0px_#0D0507,18px_18px_0px_#8C2F3D] animate-p5-popup-in overflow-hidden">
        {/* Decorative Corner Starburst Behind Outer Content */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 220"
          className="pointer-events-none absolute -top-12 -right-12 w-56 h-56 opacity-25 z-0"
        >
          <polygon
            points="110,4 134,74 208,34 162,96 216,134 150,142 170,214 110,164 50,214 70,142 4,134 58,96 12,34 86,74"
            fill="#8C2F3D"
          />
        </svg>

        {/* P5 Diagonal Command Menu Header */}
        <div className="relative z-20 shrink-0 bg-[#1A1A1A] border-b-[3px] border-[#F0EDEB] overflow-hidden">
          {/* Dynamic Crimson Slash Ribbon Behind Header Tabs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(108deg, #8C2F3D 0%, #8C2F3D 34%, #1A1A1A 34.4%, #1A1A1A 84%, #8C2F3D 84.4%, #8C2F3D 100%)",
            }}
          />
          <div className="p5-halftone pointer-events-none absolute inset-0 opacity-20" />

          <div className="relative z-10 flex items-center justify-between gap-2 px-3.5 sm:px-6 py-3 sm:py-3.5">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => onSwitchDiscipline("engineer")}
                className={`p5-blade px-3 sm:px-4 py-1.5 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider border-2 transition-all cursor-pointer ${
                  isEngineer
                    ? "bg-[#F0EDEB] text-[#1A1A1A] border-[#1A1A1A] shadow-[4px_4px_0px_#0D0507] -translate-y-0.5 scale-[1.03]"
                    : "bg-[#1A1A1A] text-[#F0EDEB] border-[#F0EDEB]/60 hover:bg-[#F0EDEB] hover:text-[#1A1A1A]"
                }`}
              >
                <span className="p5-unskew inline-flex items-center gap-1.5">
                  {isEngineer && <IconStar className="w-3 h-3 text-[#8C2F3D]" />}
                  <span>left brain</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSwitchDiscipline("creative")}
                className={`p5-blade px-3 sm:px-4 py-1.5 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider border-2 transition-all cursor-pointer ${
                  !isEngineer
                    ? "bg-[#F0EDEB] text-[#1A1A1A] border-[#1A1A1A] shadow-[4px_4px_0px_#0D0507] -translate-y-0.5 scale-[1.03]"
                    : "bg-[#1A1A1A] text-[#F0EDEB] border-[#F0EDEB]/60 hover:bg-[#F0EDEB] hover:text-[#1A1A1A]"
                }`}
              >
                <span className="p5-unskew inline-flex items-center gap-1.5">
                  {!isEngineer && <IconStar className="w-3 h-3 text-[#8C2F3D]" />}
                  <span>right brain</span>
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close work history popup"
              className="p5-blade inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 border-2 border-[#F0EDEB] bg-[#1A1A1A] hover:bg-[#F0EDEB] hover:text-[#1A1A1A] text-[#F0EDEB] font-mono text-[10px] font-bold uppercase shadow-[3px_3px_0px_#0D0507] transition-all cursor-pointer shrink-0"
            >
              <span className="p5-unskew inline-flex items-center gap-1">
                <span className="hidden sm:inline">esc</span>
                <IconClose className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>

        {/* Scrollable Dossier Body with Custom P5 Scrollbar */}
        <div className="relative z-10 overflow-y-auto p5-scroll px-4 sm:px-7 py-6 space-y-9 overflow-x-hidden">
          {/* Oversized Cropped Background Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute top-6 -right-8 font-extrabold italic uppercase text-[5.5rem] sm:text-[9rem] leading-none tracking-tighter text-[#F0EDEB]/[0.04] -rotate-6 whitespace-nowrap"
          >
            {isEngineer ? "ENGINEER" : "CREATIVE"}
          </div>

          {/* Calling-Card Header + Ransom-Note Cutout Role Title */}
          <div className="relative z-10 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <div className="p5-blade inline-flex items-center gap-1.5 px-3 py-1 bg-[#8C2F3D] border-2 border-[#F0EDEB] text-[#F0EDEB] font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest shadow-[4px_4px_0px_#0D0507]">
                <span className="p5-unskew inline-flex items-center gap-1.5">
                  <IconStar className="w-3 h-3" />
                  <span>{data.label} // dossier file</span>
                </span>
              </div>
              <span className="p5-blade inline-flex items-center px-2.5 py-1 bg-[#F0EDEB] text-[#1A1A1A] border-2 border-[#1A1A1A] font-mono text-[10px] font-bold uppercase tracking-widest shadow-[3px_3px_0px_#8C2F3D]">
                <span className="p5-unskew inline-block">rank max</span>
              </span>
            </div>

            <h2
              id="drawer-title"
              className="flex flex-wrap items-center gap-x-2 gap-y-2.5 text-xl sm:text-3xl md:text-4xl font-extrabold lowercase tracking-tight pt-1"
            >
              {titleWords.map((word, idx) => {
                const variant =
                  idx % 3 === 0
                    ? "bg-[#F0EDEB] text-[#1A1A1A] border-2 border-[#1A1A1A] -rotate-2 shadow-[4px_4px_0px_#8C2F3D]"
                    : idx % 3 === 1
                    ? "bg-[#8C2F3D] text-[#F0EDEB] border-2 border-[#F0EDEB] rotate-1 shadow-[4px_4px_0px_#0D0507] italic"
                    : "bg-[#1A1A1A] text-[#F0EDEB] border-2 border-[#F0EDEB] -rotate-1 shadow-[4px_4px_0px_#8C2F3D]";
                return (
                  <span
                    key={`${word}-${idx}`}
                    className={`inline-block px-2.5 py-0.5 leading-tight ${variant}`}
                  >
                    {word}
                  </span>
                );
              })}
            </h2>

            {/* P5 Dialogue Strip Tagline */}
            <div className="relative bg-[#0D0507] border-l-[6px] border-[#8C2F3D] border-y-2 border-r-2 border-y-[#F0EDEB] border-r-[#F0EDEB] px-4 py-3 max-w-2xl shadow-[5px_5px_0px_#8C2F3D]">
              <p className="text-xs sm:text-sm md:text-base text-[#F0EDEB] leading-relaxed italic">
                {data.tagline}
              </p>
            </div>

            {/* P5 Confidant Stat Slabs (Alternating High-Contrast Comic Blocks) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {data.metrics.map((m, idx) => {
                const isHighlight = idx % 2 === 1;
                return (
                  <div
                    key={m.label}
                    className={`relative p-3.5 border-[2.5px] overflow-hidden transition-transform hover:-translate-y-0.5 ${
                      isHighlight
                        ? "bg-[#8C2F3D] text-[#F0EDEB] border-[#F0EDEB] rotate-1 shadow-[5px_5px_0px_#0D0507]"
                        : "bg-[#F0EDEB] text-[#1A1A1A] border-[#1A1A1A] -rotate-1 shadow-[5px_5px_0px_#8C2F3D]"
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -bottom-3 -right-3 w-12 h-12 opacity-25 ${
                        isHighlight ? "p5-halftone" : "p5-halftone-dark"
                      }`}
                    />
                    <div className="font-mono text-[9px] font-bold uppercase tracking-widest opacity-80">
                      stat 0{idx + 1}
                    </div>
                    <div className="text-2xl sm:text-3xl font-extrabold italic leading-none mt-1">
                      {m.value}
                    </div>
                    <div className="font-mono text-[10px] font-bold lowercase mt-1.5 leading-snug">
                      {m.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 01 // Work & Leadership History (P5 Battle-Log Dossier Cards) */}
          <div className="relative z-10 space-y-5">
            <div className="inline-flex items-center p5-blade bg-[#F0EDEB] text-[#1A1A1A] border-2 border-[#1A1A1A] shadow-[5px_5px_0px_#8C2F3D]">
              <span className="px-2.5 py-1.5 bg-[#8C2F3D] text-[#F0EDEB] font-mono text-xs font-extrabold">
                <span className="p5-unskew inline-block">01</span>
              </span>
              <h3 className="p5-unskew px-3 py-1.5 font-mono text-[11px] sm:text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5">
                <IconStar className="w-3 h-3 text-[#8C2F3D]" />
                work &amp; leadership log ({data.experiences.length})
              </h3>
            </div>

            <div className="space-y-5">
              {data.experiences.map((exp, idx) => (
                <div
                  key={`${exp.org}-${idx}`}
                  className={`relative pt-4 sm:pt-3.5 px-4 sm:px-5 pb-4 border-[2.5px] border-[#F0EDEB] border-l-[8px] border-l-[#8C2F3D] bg-[#141414] shadow-[5px_5px_0px_#0D0507,8px_8px_0px_#8C2F3D] hover:-translate-x-0.5 hover:border-l-[#F0EDEB] transition-all ${
                    idx % 2 === 0 ? "md:-rotate-[0.45deg]" : "md:rotate-[0.45deg]"
                  }`}
                >
                  {/* Overlapping Top-Left Index Badge */}
                  <span className="p5-blade absolute -top-3 left-3 px-2 py-0.5 bg-[#F0EDEB] text-[#1A1A1A] border border-[#1A1A1A] font-mono text-[9px] font-extrabold uppercase tracking-widest shadow-[2px_2px_0px_#8C2F3D]">
                    <span className="p5-unskew inline-block">
                      log 0{idx + 1}
                    </span>
                  </span>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h4 className="font-extrabold italic text-base sm:text-lg text-[#F0EDEB] tracking-tight">
                      {exp.role}
                    </h4>
                    <span className="p5-blade font-mono text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 bg-[#8C2F3D] border-2 border-[#F0EDEB] text-[#F0EDEB] self-start shadow-[2px_2px_0px_#0D0507] shrink-0">
                      <span className="p5-unskew inline-block">{exp.period}</span>
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] sm:text-xs text-[#F0EDEB]/75 mt-1.5 pb-2 border-b border-[#F0EDEB]/15">
                    <span className="font-bold text-[#F0EDEB]/90">{exp.org}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <IconPin className="w-3 h-3" />
                      {exp.location}
                    </span>
                  </div>

                  <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[#F0EDEB]/90 leading-relaxed">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <IconStar className="w-3 h-3 text-[#F0EDEB] shrink-0 mt-1" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 02 // Selected Artifacts (P5 Mission Cards) */}
          <div className="relative z-10 space-y-5">
            <div className="inline-flex items-center p5-blade bg-[#F0EDEB] text-[#1A1A1A] border-2 border-[#1A1A1A] shadow-[5px_5px_0px_#8C2F3D]">
              <span className="px-2.5 py-1.5 bg-[#8C2F3D] text-[#F0EDEB] font-mono text-xs font-extrabold">
                <span className="p5-unskew inline-block">02</span>
              </span>
              <h3 className="p5-unskew px-3 py-1.5 font-mono text-[11px] sm:text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5">
                <IconStar className="w-3 h-3 text-[#8C2F3D]" />
                selected artifacts &amp; deliverables
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {data.projects.map((proj, idx) => (
                <div
                  key={proj.title}
                  className="flex flex-col justify-between border-[2.5px] border-[#F0EDEB] bg-[#141414] p-3.5 space-y-3 shadow-[5px_5px_0px_#0D0507,8px_8px_0px_#8C2F3D] hover:-translate-y-1 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between bg-[#8C2F3D] border border-[#F0EDEB] px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-widest text-[#F0EDEB]">
                      <span>file 0{idx + 1}</span>
                      <IconStar className="w-2.5 h-2.5" />
                    </div>
                    <ProjectSvgSlot
                      slotName={proj.svgSlotName}
                      type={proj.svgType}
                    />
                    <div className="p5-blade font-mono text-[10px] font-bold text-[#1A1A1A] bg-[#F0EDEB] border border-[#1A1A1A] inline-block px-2 py-0.5 shadow-[2px_2px_0px_#8C2F3D]">
                      <span className="p5-unskew inline-block">{proj.tag}</span>
                    </div>
                    <h4 className="font-extrabold text-sm text-[#F0EDEB] leading-snug">
                      {proj.title}
                    </h4>
                    <p className="text-xs text-[#F0EDEB]/80 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>

                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noreferrer"
                    className="p5-btn inline-flex items-center justify-between w-full px-3 py-2 border-2 border-[#F0EDEB] bg-[#1A1A1A] text-[#F0EDEB] hover:bg-[#F0EDEB] hover:text-[#1A1A1A] hover:shadow-[4px_4px_0px_#8C2F3D] font-mono text-xs font-bold uppercase transition-all"
                  >
                    <span>inspect artifact</span>
                    <IconExternal className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* 03 // Core Toolkit (Alternating Skewed Blades) */}
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center p5-blade bg-[#F0EDEB] text-[#1A1A1A] border-2 border-[#1A1A1A] shadow-[5px_5px_0px_#8C2F3D]">
              <span className="px-2.5 py-1.5 bg-[#8C2F3D] text-[#F0EDEB] font-mono text-xs font-extrabold">
                <span className="p5-unskew inline-block">03</span>
              </span>
              <h3 className="p5-unskew px-3 py-1.5 font-mono text-[11px] sm:text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5">
                <IconStar className="w-3 h-3 text-[#8C2F3D]" />
                equipped toolkit
              </h3>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {data.skills.map((skill, idx) => (
                <span
                  key={skill}
                  className={`p5-blade px-3 py-1 border-2 font-mono text-[11px] sm:text-xs font-bold ${
                    idx % 3 === 0
                      ? "bg-[#F0EDEB] text-[#1A1A1A] border-[#1A1A1A] shadow-[3px_3px_0px_#8C2F3D]"
                      : idx % 3 === 1
                      ? "bg-[#8C2F3D] text-[#F0EDEB] border-[#F0EDEB] shadow-[3px_3px_0px_#0D0507]"
                      : "bg-[#1A1A1A] text-[#F0EDEB] border-[#F0EDEB] shadow-[3px_3px_0px_#8C2F3D]"
                  }`}
                >
                  <span className="p5-unskew inline-block">{skill}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Drawer Calling Card Action Strip */}
          <div className="relative z-10 p-4 sm:p-5 bg-[#8C2F3D] border-[3px] border-[#F0EDEB] shadow-[6px_6px_0px_#0D0507] overflow-hidden">
            <div className="p5-halftone pointer-events-none absolute inset-0 opacity-25" />
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <div className="font-mono text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-[#F0EDEB] inline-flex items-center gap-2">
                <IconStar className="w-3.5 h-3.5" />
                <span>send the calling card</span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="mailto:ramyonwork@gmail.com"
                  className="p5-blade inline-flex items-center gap-2 px-4 py-2 bg-[#F0EDEB] text-[#1A1A1A] border-2 border-[#1A1A1A] font-mono text-xs font-extrabold shadow-[4px_4px_0px_#0D0507] hover:bg-[#1A1A1A] hover:text-[#F0EDEB] hover:border-[#F0EDEB] transition-all"
                >
                  <span className="p5-unskew inline-flex items-center gap-2">
                    <IconMail className="w-3.5 h-3.5" />
                    ramyonwork@gmail.com
                  </span>
                </a>
                <a
                  href="https://portoramy.netlify.app"
                  target="_blank"
                  rel="noreferrer"
                  className="p5-blade inline-flex items-center gap-2 px-4 py-2 border-2 border-[#F0EDEB] bg-[#1A1A1A] text-[#F0EDEB] font-mono text-xs font-bold shadow-[4px_4px_0px_#0D0507] hover:bg-[#F0EDEB] hover:text-[#1A1A1A] transition-all"
                >
                  <span className="p5-unskew inline-flex items-center gap-2">
                    <IconFile className="w-3.5 h-3.5" />
                    portoramy.netlify.app
                  </span>
                </a>
              </div>
            </div>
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
        /* Persona 5 x Brutalist Utility Primitives */
        .p5-blade {
          transform: skewX(-10deg);
        }
        .p5-unskew {
          transform: skewX(10deg);
        }
        .p5-cut {
          clip-path: polygon(1.5% 0%, 100% 3%, 98.5% 97%, 0% 100%);
        }
        .p5-halftone {
          background-image: radial-gradient(rgba(240, 237, 235, 0.22) 1.3px, transparent 1.3px);
          background-size: 9px 9px;
        }
        .p5-halftone-subtle {
          background-image: radial-gradient(rgba(240, 237, 235, 0.08) 1.2px, transparent 1.2px);
          background-size: 8px 8px;
        }
        .p5-halftone-dark {
          background-image: radial-gradient(rgba(26, 26, 26, 0.2) 1.25px, transparent 1.25px);
          background-size: 8px 8px;
        }
        .p5-btn {
          transition: transform 140ms cubic-bezier(0.22, 1, 0.36, 1), background-color 140ms ease, color 140ms ease, box-shadow 140ms ease;
        }
        .p5-btn:hover {
          transform: skewX(-8deg) translate(-2px, -2px);
        }
        .p5-nav-link {
          transition: transform 150ms cubic-bezier(0.22, 1, 0.36, 1), background-color 150ms ease, color 150ms ease, box-shadow 150ms ease;
        }
        .p5-nav-link:hover {
          transform: skewX(-10deg) translateY(-2px) rotate(-1.5deg);
        }
        .fluid-brain-pane {
          transition: flex-grow 520ms cubic-bezier(0.22, 1, 0.36, 1), background-color 300ms ease;
        }
        .fluid-yinyang {
          transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        @keyframes p5Marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-p5-marquee {
          display: flex;
          width: max-content;
          animation: p5Marquee 22s linear infinite;
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(-5px) rotate(-1deg); }
          50% { transform: translateY(5px) rotate(1deg); }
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
        /* Persona 5 Popup Entry Whip & Sharp Burgundy Scrollbar */
        @keyframes p5PopupIn {
          0% { opacity: 0; transform: translateY(38px) scale(0.94) skewX(-2deg); }
          70% { opacity: 1; transform: translateY(-4px) scale(1.01) skewX(0.4deg); }
          100% { opacity: 1; transform: translateY(0) scale(1) skewX(0deg); }
        }
        .animate-p5-popup-in {
          animation: p5PopupIn 300ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .p5-scroll {
          scrollbar-width: thin;
          scrollbar-color: #8C2F3D #0D0507;
        }
        .p5-scroll::-webkit-scrollbar {
          width: 10px;
        }
        .p5-scroll::-webkit-scrollbar-track {
          background: #0D0507;
          border-left: 2px solid #F0EDEB;
        }
        .p5-scroll::-webkit-scrollbar-thumb {
          background: #8C2F3D;
          border: 2px solid #F0EDEB;
        }
        .p5-scroll::-webkit-scrollbar-thumb:hover {
          background: #F0EDEB;
          border-color: #1A1A1A;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-float-a, .animate-float-b, .animate-p5-marquee, .animate-p5-popup-in { animation: none; }
        }
      `}</style>

      {/* =====================================================================
          1. STICKY P5 COMMAND MENU NAVBAR
         ===================================================================== */}
      <header className="sticky top-0 z-40 w-full h-14 bg-[#1A1A1A]/95 backdrop-blur-sm border-b-[3px] border-[#F0EDEB] shadow-[0_4px_0px_#8C2F3D]">
        <nav className="max-w-6xl mx-auto h-full px-3 sm:px-8 flex items-center justify-between gap-2">
          <a
            href="#top"
            className="p5-blade inline-flex items-center px-2.5 py-1 bg-[#8C2F3D] border-2 border-[#F0EDEB] shadow-[3px_3px_0px_#0D0507] font-extrabold lowercase text-sm sm:text-base tracking-tight text-[#F0EDEB] hover:bg-[#F0EDEB] hover:text-[#1A1A1A] transition-colors shrink-0"
          >
            <span className="p5-unskew inline-flex items-center gap-1">
              <IconStar className="w-3 h-3" />
              ramy.
            </span>
          </a>

          <div className="flex items-center gap-0.5 sm:gap-2 font-mono text-[10px] sm:text-xs font-bold lowercase">
            <a
              href="#top"
              className="p5-nav-link hidden sm:inline-block whitespace-nowrap px-2.5 py-1 text-[#F0EDEB] hover:bg-[#F0EDEB] hover:text-[#1A1A1A] hover:shadow-[3px_3px_0px_#8C2F3D] border border-transparent hover:border-[#1A1A1A]"
            >
              top
            </a>
            {[
              { href: "#what-i-do", label: "what i do" },
              { href: "#selected-work", label: "selected work", mobileLabel: "works" },
              { href: "#about", label: "about" },
              { href: "#contact", label: "contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="p5-nav-link whitespace-nowrap px-1.5 sm:px-2.5 py-1 text-[#F0EDEB] hover:bg-[#F0EDEB] hover:text-[#1A1A1A] hover:shadow-[3px_3px_0px_#8C2F3D] border border-transparent hover:border-[#1A1A1A]"
              >
                {item.mobileLabel ? (
                  <>
                    <span className="sm:hidden">{item.mobileLabel}</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </>
                ) : (
                  item.label
                )}
              </a>
            ))}
          </div>
        </nav>
      </header>

      {/* =====================================================================
          2. ADAPTIVE HERO: CLEAN NON-OVERLAPPING SIDE-BY-SIDE ON MOBILE & WEB
         ===================================================================== */}
      <section className="relative z-10 min-h-[calc(100dvh-56px)] max-w-6xl mx-auto px-4 sm:px-8 py-8 md:py-12 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* P5 Diagonal Speed-Slash Backdrop Shards */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 700"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-25 -z-10"
          preserveAspectRatio="none"
        >
          <polygon points="0,510 1200,110 1200,255 0,655" fill="#1A1A1A" />
          <polygon points="0,670 1200,270 1200,288 0,688" fill="#F0EDEB" />
          <polygon points="180,0 320,0 60,700 0,700" fill="#8C2F3D" fillOpacity="0.65" />
          <polygon points="1030,0 1120,0 860,700 810,700" fill="#F0EDEB" fillOpacity="0.16" />
        </svg>

        {/* Top Ransom-Note Tagline (P5 Calling Card Vibe) */}
        <div className="mb-6 md:mb-10 space-y-2.5 max-w-xs sm:max-w-2xl mx-auto">
          <div className="inline-flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest">
            <span className="px-2 py-0.5 bg-[#F0EDEB] text-[#1A1A1A] border border-[#1A1A1A] -rotate-2 shadow-[2px_2px_0px_#8C2F3D]">
              ramadhan
            </span>
            <span className="px-2 py-0.5 bg-[#8C2F3D] text-[#F0EDEB] border border-[#F0EDEB] rotate-1 shadow-[2px_2px_0px_#0D0507]">
              aulia
            </span>
            <span className="px-2 py-0.5 bg-[#1A1A1A] text-[#F0EDEB] border border-[#F0EDEB] -rotate-1 shadow-[2px_2px_0px_#8C2F3D]">
              malin
            </span>
          </div>
          <p className="text-lg sm:text-3xl leading-snug text-[#F0EDEB] drop-shadow-[2px_2px_0px_#0D0507]">
            <span className="font-extrabold lowercase">from raw coordinates </span>
            <span className="font-editorial italic text-xl sm:text-4xl text-[#F0EDEB] bg-[#8C2F3D] px-2 border border-[#F0EDEB] inline-block -rotate-1 shadow-[3px_3px_0px_#0D0507]">
              to final pixel.
            </span>
          </p>
        </div>

        {/* Non-Overlapping Side-by-Side Stage (Mobile & Desktop) */}
        <div className="relative w-full flex flex-row items-center justify-center gap-3.5 min-[390px]:gap-5 md:gap-10 lg:gap-16">
          {/* LEFT COLUMN: Display Title + Desktop Metadata Badges */}
          <div className="relative flex flex-col items-start md:items-start text-left shrink-0">
            <div className="relative inline-block">
              {/* Sharp Starburst Backing Strictly Behind "ramy." */}
              <svg
                aria-hidden="true"
                viewBox="0 0 220 220"
                className="pointer-events-none hidden md:block absolute -top-10 -left-10 w-36 h-36 opacity-50 -z-10"
              >
                <polygon
                  points="110,6 136,78 210,36 160,100 214,136 146,144 166,214 110,162 54,214 74,144 6,136 60,100 10,36 84,78"
                  fill="#8C2F3D"
                />
              </svg>
              <h1
                aria-label="ramy."
                className="select-none font-extrabold lowercase tracking-[-0.06em] leading-[0.88] text-[#F0EDEB] drop-shadow-[4px_4px_0px_#0D0507] md:drop-shadow-[7px_7px_0px_#0D0507] text-[clamp(2.6rem,12vw,4.2rem)] md:text-[clamp(5.2rem,10vw,9.4rem)]"
              >
                ramy.
              </h1>
            </div>

            {/* Desktop Metadata Tags Grouped Cleanly Beneath "ramy." */}
            <div className="hidden md:flex flex-wrap gap-2 mt-6 max-w-[340px] lg:max-w-[400px]">
              <div className="animate-float-a inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1A1A1A] border-2 border-[#F0EDEB] shadow-[4px_4px_0px_#8C2F3D] font-mono text-[10px] lg:text-[11px] font-bold text-[#F0EDEB] -rotate-1">
                <IconCompass className="w-3.5 h-3.5 text-[#F0EDEB]" />
                <span>-7.2819° S, 112.79° E</span>
              </div>

              <div className="animate-float-b inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#8C2F3D] border-2 border-[#F0EDEB] shadow-[4px_4px_0px_#0D0507] font-mono text-[10px] lg:text-[11px] font-bold text-[#F0EDEB] rotate-1">
                <IconLayers className="w-3.5 h-3.5" />
                <span>PS-InSAR // 117 SCENES</span>
              </div>

              <div className="animate-float-b inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F0EDEB] text-[#1A1A1A] border-2 border-[#1A1A1A] shadow-[4px_4px_0px_#8C2F3D] font-mono text-[10px] lg:text-[11px] font-bold rotate-1">
                <IconPen className="w-3.5 h-3.5 text-[#8C2F3D]" />
                <span>GSM // BRAND ARCHITECT</span>
              </div>

              <div className="animate-float-a inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1A1A1A] border-2 border-[#F0EDEB] shadow-[4px_4px_0px_#8C2F3D] font-mono text-[10px] lg:text-[11px] font-bold text-[#F0EDEB] -rotate-1">
                <IconStar className="w-3 h-3 text-[#F0EDEB]" />
                <span>ONE PIPELINE // ONE PERSON</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Centerpiece SVG Frame (Clear Separation from "ramy.") */}
          <div className="relative z-10 flex items-center justify-center shrink-0">
            <span
              aria-hidden="true"
              className="pointer-events-none hidden md:flex items-center justify-center w-9 h-9 bg-[#F0EDEB] text-[#8C2F3D] border-2 border-[#1A1A1A] shadow-[3px_3px_0px_#8C2F3D] absolute -top-4 -right-4 z-20 rotate-12"
            >
              <IconStar className="w-5 h-5" />
            </span>
            <HeroCenterpieceSvgSlot
              onTrigger={() => {
                const el = document.getElementById("selected-work");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            />
          </div>
        </div>

        {/* Mobile-Only Compact Metadata Strip (Cleanly Separated Below Hero Row) */}
        <div className="flex md:hidden flex-wrap items-center justify-center gap-2 mt-6">
          <span className="p5-blade inline-flex items-center gap-1 px-2.5 py-1 bg-[#1A1A1A] border border-[#F0EDEB] shadow-[2px_2px_0px_#8C2F3D] font-mono text-[9px] text-[#F0EDEB]">
            <span className="p5-unskew inline-flex items-center gap-1">
              <IconCompass className="w-3 h-3 text-[#F0EDEB]" />
              -7.2819° S, 112.79° E
            </span>
          </span>
          <span className="p5-blade inline-flex items-center gap-1 px-2.5 py-1 bg-[#F0EDEB] text-[#1A1A1A] border border-[#1A1A1A] shadow-[2px_2px_0px_#8C2F3D] font-mono text-[9px] font-bold">
            <span className="p5-unskew inline-flex items-center gap-1">
              <IconPen className="w-3 h-3 text-[#8C2F3D]" />
              GSM // BRAND ARCHITECT
            </span>
          </span>
        </div>

        {/* Bottom Sub-Copy & Primary P5 CTA */}
        <div className="mt-7 md:mt-11 max-w-xs sm:max-w-lg mx-auto space-y-4">
          <p className="text-xs sm:text-sm text-[#F0EDEB]/90 lowercase leading-relaxed px-2">
            the one who led the acquisition, processed the geodata, built the
            web platform, and designed the interface. all{" "}
            <strong className="text-[#F0EDEB] underline decoration-[#F0EDEB] decoration-2 underline-offset-2">
              one
            </strong>{" "}
            pipeline, all{" "}
            <strong className="text-[#F0EDEB] underline decoration-[#F0EDEB] decoration-2 underline-offset-2">
              one
            </strong>{" "}
            person.
          </p>

          <a
            href="#selected-work"
            className="p5-btn p5-blade inline-flex items-center gap-3 px-5 py-2.5 bg-[#F0EDEB] text-[#1A1A1A] border-2 border-[#1A1A1A] shadow-[5px_5px_0px_#8C2F3D] hover:bg-[#8C2F3D] hover:text-[#F0EDEB] hover:border-[#F0EDEB] hover:shadow-[5px_5px_0px_#0D0507] text-xs sm:text-sm font-extrabold lowercase"
          >
            <span className="p5-unskew inline-flex items-center gap-2.5">
              <IconStar className="w-3.5 h-3.5" />
              <span>explore my portfolio</span>
              <span className="inline-flex items-center justify-center w-5 h-5 bg-[#1A1A1A] text-[#F0EDEB]">
                <IconArrowRight className="w-3.5 h-3.5" />
              </span>
            </span>
          </a>
        </div>
      </section>

      {/* =====================================================================
          2.5 P5 DIAGONAL HALFTONE TICKER RIBBON
         ===================================================================== */}
      <div className="relative z-20 w-full overflow-hidden py-5 select-none pointer-events-none">
        <div className="w-[106%] -ml-[3%] -rotate-[1.8deg] bg-[#1A1A1A] border-y-[3px] border-[#F0EDEB] shadow-[0_6px_0px_#8C2F3D] py-2.5 overflow-hidden">
          <div className="animate-p5-marquee font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#F0EDEB]">
            {[0, 1].map((loop) => (
              <div key={loop} className="flex items-center gap-6 pr-6">
                <span>geomatics engineering</span>
                <IconStar className="w-3 h-3 text-[#F0EDEB]" />
                <span>ps-insar radar</span>
                <IconStar className="w-3 h-3 text-[#F0EDEB]" />
                <span>webgis architecture</span>
                <IconStar className="w-3 h-3 text-[#F0EDEB]" />
                <span>brand identity (gsm)</span>
                <IconStar className="w-3 h-3 text-[#F0EDEB]" />
                <span>ui/ux systems</span>
                <IconStar className="w-3 h-3 text-[#F0EDEB]" />
                <span>creative direction</span>
                <IconStar className="w-3 h-3 text-[#F0EDEB]" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* =====================================================================
          3. WHAT I DO (TILTED NEO-BRUTALIST TRAPEZOID SLAB + P5 CUTOUTS)
         ===================================================================== */}
      <section
        id="what-i-do"
        className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-22"
      >
        <div className="inline-flex items-center gap-1.5 mb-3 -rotate-2">
          <span className="px-2.5 py-0.5 bg-[#F0EDEB] text-[#1A1A1A] border-2 border-[#1A1A1A] text-2xl sm:text-3xl font-extrabold lowercase tracking-tight shadow-[4px_4px_0px_#8C2F3D]">
            what
          </span>
          <span className="px-2 py-0.5 bg-[#8C2F3D] text-[#F0EDEB] border-2 border-[#F0EDEB] text-2xl sm:text-3xl font-extrabold lowercase tracking-tight rotate-2 shadow-[4px_4px_0px_#0D0507]">
            i do.
          </span>
        </div>

        <div
          className="relative gsm-trapezoid p-7 sm:p-12 border-[3px] border-[#F0EDEB] shadow-[8px_8px_0px_#0D0507]"
          style={{
            background:
              "linear-gradient(105deg, #1A1A1A 0%, #3E1219 52%, #8C2F3D 100%)",
          }}
        >
          {/* Halftone Corner Stamp */}
          <div
            aria-hidden="true"
            className="p5-halftone pointer-events-none absolute top-0 right-0 w-44 h-44 opacity-50"
            style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            {[
              {
                num: "01",
                title: "build.",
                body: "i develop webgis platforms, from spatial databases to interactive dashboards. the full stack, gis-flavored.",
              },
              {
                num: "02",
                title: "analyze.",
                body: "satellite imagery, lidar processing, flood hazard mapping. i extract insight from raw data and make it visual.",
              },
              {
                num: "03",
                title: "design.",
                body: "ui/ux, visual identity, copywriting. if the product works but nobody wants to use it, that's where i come in.",
              },
            ].map((item) => (
              <div key={item.num} className="space-y-3">
                <div className="inline-flex items-center gap-1.5 p5-blade bg-[#F0EDEB] text-[#1A1A1A] px-2 py-0.5 font-mono text-[10px] font-bold shadow-[2px_2px_0px_#0D0507]">
                  <span className="p5-unskew inline-flex items-center gap-1">
                    <IconStar className="w-2.5 h-2.5 text-[#8C2F3D]" />
                    {item.num}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold lowercase italic text-[#F0EDEB] drop-shadow-[2px_2px_0px_#0D0507]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#F0EDEB]/90 leading-relaxed lowercase">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end mt-4">
          <a
            href="#selected-work"
            className="p5-btn p5-blade inline-flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] border-2 border-[#F0EDEB] text-xs font-bold lowercase text-[#F0EDEB] shadow-[4px_4px_0px_#8C2F3D] hover:bg-[#F0EDEB] hover:text-[#1A1A1A] transition-all"
          >
            <span className="p5-unskew inline-flex items-center gap-2">
              <span>see my works</span>
              <span className="inline-flex items-center justify-center w-4 h-4 bg-[#8C2F3D] text-[#F0EDEB]">
                <IconArrowRight className="w-3 h-3" />
              </span>
            </span>
          </a>
        </div>
      </section>

      {/* =====================================================================
          4. SELECTED WORKS — FLUID YIN & YANG SPLIT (P5 SELECT SCREEN)
         ===================================================================== */}
      <section
        id="selected-work"
        className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-20"
      >
        <div className="text-center mb-7 space-y-2.5">
          <div className="inline-flex items-center justify-center gap-1.5">
            <span className="px-3 py-0.5 bg-[#1A1A1A] text-[#F0EDEB] border-2 border-[#F0EDEB] text-2xl sm:text-4xl font-extrabold lowercase tracking-tight -rotate-2 shadow-[4px_4px_0px_#8C2F3D]">
              selected
            </span>
            <span className="px-3 py-0.5 bg-[#F0EDEB] text-[#1A1A1A] border-2 border-[#1A1A1A] text-2xl sm:text-4xl font-extrabold lowercase italic tracking-tight rotate-1 shadow-[4px_4px_0px_#8C2F3D]">
              works.
            </span>
          </div>
          <p className="font-mono text-[10px] sm:text-[11px] text-[#F0EDEB]/80 lowercase">
            tap either side to open cv history &amp; deliverables popup
          </p>
        </div>

        {/* Fluid Split Container */}
        <div className="relative flex flex-col md:flex-row w-full min-h-[430px] md:min-h-[360px] border-[3px] border-[#F0EDEB] shadow-[8px_8px_0px_#0D0507,13px_13px_0px_#8C2F3D] overflow-hidden">
          {/* CENTER YIN & YANG WATERMARK EMBLEM + P5 STARBURST */}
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
            className="fluid-yinyang pointer-events-none absolute left-1/2 top-1/2 z-20 w-24 h-24 sm:w-32 sm:h-32"
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full opacity-40">
                <polygon
                  points="60,2 74,40 116,28 84,60 116,92 74,80 60,118 46,80 4,92 36,60 4,28 46,40"
                  fill="#F0EDEB"
                />
              </svg>
              <svg viewBox="0 0 100 100" className="relative w-[78%] h-[78%] opacity-90 drop-shadow-[0_0_12px_rgba(13,5,7,0.85)]">
                <circle
                  cx="50"
                  cy="50"
                  r="48"
                  fill="#8C2F3D"
                  stroke="#F0EDEB"
                  strokeWidth="3"
                />
                <path
                  d="M50 2 A48 48 0 0 1 50 98 A24 24 0 0 1 50 50 A24 24 0 0 0 50 2 Z"
                  fill="#1A1A1A"
                />
                <circle cx="50" cy="26" r="7" fill="#8C2F3D" />
                <circle cx="50" cy="74" r="7" fill="#F0EDEB" />
              </svg>
            </div>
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
            className="fluid-brain-pane relative z-10 flex-1 basis-0 min-h-[235px] md:min-h-0 bg-[#1A1A1A] p5-halftone-subtle p-6 sm:p-10 flex flex-col justify-between items-start text-left border-b-[3px] md:border-b-0 md:border-r-[3px] border-[#F0EDEB] cursor-pointer group focus:outline-none overflow-hidden"
          >
            {/* Corner Slash Accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -left-8 w-28 h-28 bg-[#8C2F3D]/55 -rotate-12 group-hover:scale-125 transition-transform duration-300"
            />
            <div className="relative z-10 space-y-3 max-w-xs">
              <span className="p5-blade inline-flex items-center gap-1 px-2 py-0.5 bg-[#8C2F3D] border border-[#F0EDEB]/70 font-mono text-[10px] uppercase tracking-widest text-[#F0EDEB]">
                <span className="p5-unskew inline-flex items-center gap-1">
                  <IconStar className="w-2.5 h-2.5" />
                  01 // geomatics &amp; webgis
                </span>
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold italic lowercase leading-none text-[#F0EDEB] drop-shadow-[3px_3px_0px_#8C2F3D] group-hover:translate-x-1 transition-transform">
                left
                <br />
                brain
              </h3>
              <p className="text-xs sm:text-sm text-[#F0EDEB]/85 lowercase leading-relaxed pt-1">
                {PORTFOLIO_DATA.engineer.tagline}
              </p>
            </div>

            <div className="relative z-10 mt-8 p5-blade inline-flex items-center gap-2.5 px-4 py-2 bg-[#262626] border-2 border-[#F0EDEB] shadow-[4px_4px_0px_#8C2F3D] group-hover:bg-[#F0EDEB] group-hover:text-[#1A1A1A] group-hover:-translate-y-0.5 text-xs font-bold lowercase transition-all">
              <span className="p5-unskew inline-flex items-center gap-2">
                <span>{PORTFOLIO_DATA.engineer.ctaLabel}</span>
                <span className="inline-flex items-center justify-center w-4 h-4 bg-[#8C2F3D] text-[#F0EDEB]">
                  <IconArrowRight className="w-3 h-3" />
                </span>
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
            className="fluid-brain-pane relative z-10 flex-1 basis-0 min-h-[235px] md:min-h-0 bg-[#8C2F3D] p-6 sm:p-10 flex flex-col justify-between items-start md:items-end text-left md:text-right cursor-pointer group focus:outline-none overflow-hidden"
          >
            {/* Halftone Corner Overlay */}
            <div
              aria-hidden="true"
              className="p5-halftone pointer-events-none absolute top-0 right-0 w-40 h-40 opacity-45"
              style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}
            />
            <div className="relative z-10 space-y-3 max-w-xs">
              <span className="p5-blade inline-flex items-center gap-1 px-2 py-0.5 bg-[#1A1A1A] border border-[#F0EDEB] font-mono text-[10px] uppercase tracking-widest text-[#F0EDEB]">
                <span className="p5-unskew inline-flex items-center gap-1">
                  <IconStar className="w-2.5 h-2.5" />
                  02 // gsm, ip &amp; motion
                </span>
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold italic lowercase leading-none text-[#F0EDEB] drop-shadow-[3px_3px_0px_#1A1A1A] group-hover:-translate-x-1 transition-transform">
                right
                <br />
                brain
              </h3>
              <p className="text-xs sm:text-sm text-[#F0EDEB]/95 lowercase leading-relaxed pt-1">
                {PORTFOLIO_DATA.creative.tagline}
              </p>
            </div>

            <div className="relative z-10 mt-8 p5-blade inline-flex items-center gap-2.5 px-4 py-2 bg-[#1A1A1A] border-2 border-[#F0EDEB] shadow-[4px_4px_0px_#0D0507] group-hover:bg-[#F0EDEB] group-hover:text-[#1A1A1A] group-hover:-translate-y-0.5 text-xs font-bold lowercase transition-all">
              <span className="p5-unskew inline-flex items-center gap-2">
                <span>{PORTFOLIO_DATA.creative.ctaLabel}</span>
                <span className="inline-flex items-center justify-center w-4 h-4 bg-[#8C2F3D] text-[#F0EDEB]">
                  <IconArrowRight className="w-3 h-3" />
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. ABOUT SECTION (P5 CONFIDANT PROFILE SLAB)
         ===================================================================== */}
      <section
        id="about"
        className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-20"
      >
        <div className="relative max-w-3xl bg-[#1A1A1A] border-[3px] border-[#F0EDEB] p5-cut p-6 sm:p-10 shadow-[8px_8px_0px_#8C2F3D] space-y-5">
          <div className="p5-halftone pointer-events-none absolute top-0 left-0 right-0 h-3 opacity-60" />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="inline-block px-3 py-0.5 bg-[#F0EDEB] text-[#1A1A1A] text-2xl sm:text-4xl font-extrabold lowercase tracking-tight -rotate-2 shadow-[3px_3px_0px_#8C2F3D]">
              about.
            </h2>
            <span className="p5-blade font-mono text-[10px] sm:text-xs font-bold uppercase px-2.5 py-1 bg-[#8C2F3D] text-[#F0EDEB] border border-[#F0EDEB]">
              <span className="p5-unskew inline-flex items-center gap-1">
                <IconStar className="w-2.5 h-2.5" />
                its surabaya &apos;26
              </span>
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#F0EDEB]/90 leading-relaxed lowercase">
            geomatics engineering graduate from institut teknologi sepuluh
            nopember (its) with field &amp; spatial analytics experience at atr/bpn
            and bnpb — paired with multi-channel creative direction, graphic
            standard manuals (gsm), and original ip development. part engineer,
            part designer, part writer: i sit behind the data and make systems
            work, look good, and make sense to people.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => openBrainDrawer("engineer")}
              className="p5-btn p5-blade px-4 py-2 bg-[#F0EDEB] text-[#1A1A1A] border-2 border-[#1A1A1A] shadow-[4px_4px_0px_#8C2F3D] font-mono text-xs font-bold lowercase hover:bg-[#8C2F3D] hover:text-[#F0EDEB] hover:border-[#F0EDEB] cursor-pointer"
            >
              <span className="p5-unskew inline-block">open engineer cv ↗</span>
            </button>
            <button
              type="button"
              onClick={() => openBrainDrawer("creative")}
              className="p5-btn p5-blade px-4 py-2 bg-[#8C2F3D] border-2 border-[#F0EDEB] shadow-[4px_4px_0px_#0D0507] font-mono text-xs font-bold lowercase text-[#F0EDEB] hover:bg-[#F0EDEB] hover:text-[#1A1A1A] cursor-pointer"
            >
              <span className="p5-unskew inline-block">open creative cv ↗</span>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. CONTACT & STICKER-CUTOUT PERSONA FOOTER (CALLING CARD STYLE)
         ===================================================================== */}
      <footer
        id="contact"
        className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-0 overflow-hidden"
      >
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-10 border-t-[3px] border-[#F0EDEB]/35 pt-12">
          <div className="pb-12 space-y-5 w-full md:max-w-sm">
            <div className="space-y-2">
              <div className="inline-flex flex-wrap items-center gap-1.5">
                <h2 className="px-2.5 py-0.5 bg-[#F0EDEB] text-[#1A1A1A] text-2xl sm:text-4xl font-extrabold lowercase tracking-tight -rotate-2 shadow-[4px_4px_0px_#8C2F3D]">
                  feel
                </h2>
                <span className="px-2.5 py-0.5 bg-[#8C2F3D] text-[#F0EDEB] border-2 border-[#F0EDEB] text-2xl sm:text-4xl font-extrabold italic lowercase tracking-tight rotate-1 shadow-[4px_4px_0px_#0D0507]">
                  intrigued?
                </span>
              </div>
              <p className="text-sm sm:text-base font-mono font-bold lowercase text-[#F0EDEB]/90 pt-1">
                let&apos;s work together — send the calling card.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="mailto:ramyonwork@gmail.com"
                className="flex items-center gap-3 p-3 bg-[#1A1A1A] border-2 border-[#F0EDEB]/75 shadow-[4px_4px_0px_#8C2F3D] hover:bg-[#F0EDEB] hover:text-[#1A1A1A] hover:translate-x-2 hover:-skew-x-6 transition-all group"
              >
                <span className="p-1.5 bg-[#8C2F3D] text-[#F0EDEB] border border-[#F0EDEB]">
                  <IconMail className="w-4 h-4" />
                </span>
                <span className="text-xs sm:text-sm font-mono font-bold">
                  ramyonwork@gmail.com
                </span>
              </a>

              <a
                href="https://linkedin.com/in/ramymalin"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 bg-[#1A1A1A] border-2 border-[#F0EDEB]/75 shadow-[4px_4px_0px_#8C2F3D] hover:bg-[#F0EDEB] hover:text-[#1A1A1A] hover:translate-x-2 hover:-skew-x-6 transition-all group"
              >
                <span className="p-1.5 bg-[#8C2F3D] text-[#F0EDEB] border border-[#F0EDEB]">
                  <LinkedinIcon className="w-4 h-4" />
                </span>
                <span className="text-xs sm:text-sm font-bold">
                  Ramadhan Aulia Malin
                </span>
              </a>

              <a
                href="https://instagram.com/ramymalin"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 bg-[#1A1A1A] border-2 border-[#F0EDEB]/75 shadow-[4px_4px_0px_#8C2F3D] hover:bg-[#F0EDEB] hover:text-[#1A1A1A] hover:translate-x-2 hover:-skew-x-6 transition-all group"
              >
                <span className="p-1.5 bg-[#8C2F3D] text-[#F0EDEB] border border-[#F0EDEB]">
                  <InstagramIcon className="w-4 h-4" />
                </span>
                <span className="text-xs sm:text-sm font-mono font-bold">
                  @ramymalin
                </span>
              </a>
            </div>
          </div>

          {/* Persona Cutout with Dynamic Starburst Backing */}
          <div className="relative self-center md:self-end flex items-end justify-center">
            <svg
              aria-hidden="true"
              viewBox="0 0 260 260"
              className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 w-[260px] sm:w-[300px] opacity-85"
            >
              <polygon
                points="130,6 154,84 236,36 184,108 254,148 176,162 198,244 130,190 62,244 84,162 6,148 76,108 24,36 106,84"
                fill="#8C2F3D"
                stroke="#F0EDEB"
                strokeWidth="3"
              />
            </svg>
            <div className="relative z-10">
              <PersonaCutoutSvgSlot />
            </div>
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
