import React, { useState, memo } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  Line,
  Graticule,
} from "react-simple-maps";
import { ArrowUpRight, Ship, PackageCheck, MapPin, Building2 } from "lucide-react";

const GEO_URL =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// Default Initial State: India Manufacturing HQ & FMCG Base
const INDIA_HQ = {
  name: "India",
  shortName: "India (HQ)",
  isOrigin: true,
  coordinates: [78.4867, 17.385],
  region: "Domestic Base & Global HQ",
  hub: "Kammagudem, Hyderabad (Est. 1987)",
  keyProducts: "50+ SKUs (Biscuits, Cookies, Wafers, Rusk, Papad)",
  note: "Manufacturing 100+ tons daily at Hyderabad plant. Supplying 50,000+ retail outlets across 6 Southern Indian states (AP, TS, TN, KA, MH, KL) and exporting globally to 20+ countries.",
};

const EXPORT_MARKETS = [
  {
    name: "United Arab Emirates",
    shortName: "UAE",
    coordinates: [54.3773, 24.4539],
    labelOffset: { x: 8, y: -5, anchor: "start" },
    region: "Middle East",
    hub: "Jebel Ali Port / Dubai",
    keyProducts: "Marie Delite, Osmania Cookies, Wafers",
    note: "High-volume container shipments supplying hypermarket and retail chains across Dubai, Abu Dhabi, and Sharjah.",
  },
  {
    name: "Saudi Arabia",
    shortName: "Saudi Arabia",
    coordinates: [45.0792, 23.8859],
    labelOffset: { x: -8, y: 14, anchor: "end" },
    region: "Middle East",
    hub: "Jeddah Islamic Port",
    keyProducts: "Osmania Cookies, Cream Touch, Rusk",
    note: "Wholesale distribution across major supermarket chains, retail grocers, and regional FMCG super-stockists.",
  },
  {
    name: "Kuwait",
    shortName: "Kuwait",
    coordinates: [47.4818, 29.3117],
    labelOffset: { x: -7, y: -7, anchor: "end" },
    region: "Middle East",
    hub: "Shuwaikh Port",
    keyProducts: "Cream Touch, Energy Glucose",
    note: "Popular consumer demand for flavored cream biscuits, glucose packs, and traditional tea-time biscuits.",
  },
  {
    name: "Oman",
    shortName: "Oman",
    coordinates: [55.9754, 21.4735],
    labelOffset: { x: 8, y: 13, anchor: "start" },
    region: "Middle East",
    hub: "Port Sultan Qaboos / Muscat",
    keyProducts: "Marie Delite, Saltino Crackers",
    note: "Long-standing FMCG distribution partners supplying tea-time Marie and crispy Saltino crackers nationwide.",
  },
  {
    name: "Qatar",
    shortName: "Qatar",
    coordinates: [51.531, 25.2854],
    labelOffset: { x: 0, y: -8, anchor: "middle" },
    region: "Middle East",
    hub: "Hamad Port / Doha",
    keyProducts: "Chocobullets, Fruit Rusk",
    note: "Moisture-sealed export packaging preserving crisp freshness across Doha supermarkets and local grocers.",
  },
  {
    name: "United States",
    shortName: "United States",
    coordinates: [-95.7129, 37.0902],
    labelOffset: { x: 0, y: 14, anchor: "middle" },
    region: "North America",
    hub: "New York / Los Angeles Hubs",
    keyProducts: "Hyderabadi Osmania, Fruit Rusk",
    note: "Supplying South Asian ethnic grocery chains and specialty Indian diaspora food distributors across key states.",
  },
  {
    name: "Canada",
    shortName: "Canada",
    coordinates: [-106.3468, 56.1304],
    labelOffset: { x: 0, y: -10, anchor: "middle" },
    region: "North America",
    hub: "Toronto / Vancouver Hubs",
    keyProducts: "Osmania Cookies, Marie Delite",
    note: "Container imports serving international food distributors, supermarket aisles, and ethnic specialty retailers.",
  },
  {
    name: "United Kingdom",
    shortName: "United Kingdom",
    coordinates: [-3.436, 55.3781],
    labelOffset: { x: 0, y: -10, anchor: "middle" },
    region: "Europe",
    hub: "London / Midlands Hub",
    keyProducts: "Tea Rusk, Spiced Osmania",
    note: "Specialty tea-time biscuit packs and double-baked fruit rusks distributed across UK retail networks.",
  },
  {
    name: "Singapore",
    shortName: "Singapore",
    coordinates: [103.8198, 1.3521],
    labelOffset: { x: 8, y: 10, anchor: "start" },
    region: "Southeast Asia",
    hub: "Port of Singapore",
    keyProducts: "Chocowafer Rolls, Saltino",
    note: "Direct maritime container deliveries for ASEAN retail markets, convenience store chains, and food outlets.",
  },
  {
    name: "Malaysia",
    shortName: "Malaysia",
    coordinates: [101.9758, 4.2105],
    labelOffset: { x: 8, y: -6, anchor: "start" },
    region: "Southeast Asia",
    hub: "Port Klang / Kuala Lumpur",
    keyProducts: "Chocolate Wafers, Coconut Bites",
    note: "High retail demand for chocolate-filled wafer rolls, savory Saltino, and tropical coconut biscuits.",
  },
  {
    name: "Australia",
    shortName: "Australia",
    coordinates: [133.7751, -25.2744],
    labelOffset: { x: 0, y: 15, anchor: "middle" },
    region: "Oceania",
    hub: "Sydney & Melbourne Hubs",
    keyProducts: "Osmania Cookies, Biryani Papad",
    note: "Direct wholesale supply across Sydney, Melbourne, and Brisbane international food distributors.",
  },
  {
    name: "South Africa",
    shortName: "South Africa",
    coordinates: [22.9375, -30.5595],
    labelOffset: { x: 0, y: 15, anchor: "middle" },
    region: "Southern Africa",
    hub: "Durban Port / Johannesburg",
    keyProducts: "Glucose Biscuits, Marie Delite",
    note: "Established FMCG distribution partnerships supplying major supermarket chains across Southern Africa.",
  },
  {
    name: "Kenya",
    shortName: "Kenya",
    coordinates: [37.9062, -0.0236],
    labelOffset: { x: -8, y: 4, anchor: "end" },
    region: "East Africa",
    hub: "Mombasa Port / Nairobi",
    keyProducts: "Energy Glucose, Tea Biscuits",
    note: "Bulk container exports of fortified energy glucose biscuits and value family biscuit packs.",
  },
  {
    name: "Sri Lanka",
    shortName: "Sri Lanka",
    coordinates: [80.7718, 7.8731],
    labelOffset: { x: 8, y: 9, anchor: "start" },
    region: "South Asia",
    hub: "Colombo Port",
    keyProducts: "Biryani Papad, Snack Assortments",
    note: "Cross-border maritime trade for ROSE authentic spiced papads, biscuits, and seasonal gift packs.",
  },
];

const EXPORT_COUNTRY_MAP = {
  "India": { type: "origin" },
  "United States of America": { type: "red" },
  "United States": { type: "red" },
  "Canada": { type: "gold" },
  "United Kingdom": { type: "red" },
  "Saudi Arabia": { type: "red" },
  "United Arab Emirates": { type: "gold" },
  "Kuwait": { type: "red" },
  "Qatar": { type: "gold" },
  "Oman": { type: "gold" },
  "Australia": { type: "gold" },
  "Singapore": { type: "gold" },
  "Malaysia": { type: "red" },
  "South Africa": { type: "gold" },
  "Kenya": { type: "red" },
  "Sri Lanka": { type: "gold" },
};

// Detailed, crisp vector geography rendering with sharp country borders
const MemoizedGeographies = memo(function MemoizedGeographies({ onSelectIndia }) {
  return (
    <Geographies geography={GEO_URL}>
      {({ geographies }) =>
        geographies.map((geo) => {
          const isIndia =
            geo.properties.name === "India" || geo.id === "356";
          const exportConfig = EXPORT_COUNTRY_MAP[geo.properties.name];
          const isExportCountry = Boolean(exportConfig);

          let defaultFill = "#F5F0E8";
          let defaultStroke = "#9E8E7C"; // Distinct country border
          let strokeWidth = 0.8;

          if (isIndia) {
            defaultFill = "#F50108";
            defaultStroke = "#A30005";
            strokeWidth = 1.6;
          } else if (isExportCountry) {
            if (exportConfig.type === "red") {
              defaultFill = "#FEECEE";
              defaultStroke = "#F50108";
              strokeWidth = 1.3;
            } else {
              defaultFill = "#FBF4E6";
              defaultStroke = "#C49132";
              strokeWidth = 1.3;
            }
          }

          return (
            <Geography
              key={geo.rsmKey}
              geography={geo}
              onClick={() => isIndia && onSelectIndia()}
              onMouseEnter={() => isIndia && onSelectIndia()}
              style={{
                default: {
                  fill: defaultFill,
                  stroke: defaultStroke,
                  strokeWidth: strokeWidth,
                  outline: "none",
                  cursor: isIndia ? "pointer" : "default",
                },
                hover: {
                  fill: isIndia 
                    ? "#D50006" 
                    : isExportCountry 
                    ? (exportConfig.type === "red" ? "#FCD2D4" : "#F4E3BF")
                    : "#E6DEC6",
                  stroke: isExportCountry ? (exportConfig.type === "red" ? "#C70006" : "#A8761E") : "#6B5A4B",
                  strokeWidth: 1.4,
                  outline: "none",
                },
                pressed: { outline: "none" },
              }}
            />
          );
        })
      }
    </Geographies>
  );
});

// Clean rotating globe icon in Rose Red & Gold
function SophisticatedRotatingGlobe() {
  return (
    <div className="relative w-9 h-9 shrink-0 flex items-center justify-center">
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full text-maroon-600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="globeSphereGrad" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FAF2E3" />
          </radialGradient>
          <clipPath id="globeSphereClip">
            <circle cx="50" cy="50" r="44" />
          </clipPath>
        </defs>

        {/* Sphere Base */}
        <circle cx="50" cy="50" r="44" fill="url(#globeSphereGrad)" stroke="currentColor" strokeWidth="2" strokeOpacity="0.85" />

        {/* Latitude Lines */}
        <ellipse cx="50" cy="50" rx="44" ry="16" stroke="#D9A441" strokeWidth="1" strokeOpacity="0.5" />
        <line x1="6" y1="50" x2="94" y2="50" stroke="#D9A441" strokeWidth="1" strokeOpacity="0.6" />

        {/* Left-to-Right Rotating Longitude Meridians */}
        <g clipPath="url(#globeSphereClip)">
          <g className="animate-globe-spin-lr">
            <path
              d="M-50,6 C-25,25 -25,75 -50,94 M0,6 C25,25 25,75 0,94 M50,6 C75,25 75,75 50,94 M100,6 C125,25 125,75 100,94 M150,6 C175,25 175,75 150,94"
              stroke="#F50108"
              strokeWidth="1.6"
              strokeOpacity="0.75"
              fill="none"
            />
          </g>
        </g>

        {/* Outer Ring */}
        <circle cx="50" cy="50" r="44" stroke="#F50108" strokeWidth="2" strokeOpacity="0.9" />
      </svg>
    </div>
  );
}

export default function WorldDistributionMap() {
  // First visit defaults to India (HQ & Domestic Manufacturing)
  const [active, setActive] = useState(INDIA_HQ);

  const isIndiaActive = active.name === "India";

  return (
    <div
      className="rounded-3xl border-2 border-gold-500/40 bg-white p-4 sm:p-6 text-espresso-950 shadow-xl relative overflow-hidden"
    >
      {/* TOP HEADER BAR */}
      <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-espresso-900/10">
        <div className="flex items-center gap-3">
          <SophisticatedRotatingGlobe />
          <div>
            <h3 className="font-serif font-bold text-lg sm:text-xl text-espresso-950 tracking-tight leading-tight">
              Export Corridors &amp; Domestic Reach
            </h3>
            <p className="text-xs text-espresso-600 font-sans">
              Baking 100+ tons daily in Hyderabad, serving 50,000+ retail stores &amp; exporting to 20+ countries.
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="hidden sm:flex items-center gap-4 text-[11px] font-bold">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-maroon-600 border border-maroon-900"></span>
            <span className="text-espresso-800">Hyderabad HQ</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rosePink-300 border border-maroon-600"></span>
            <span className="text-espresso-800">Export Partner (Tier 1)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-gold-200 border border-gold-600"></span>
            <span className="text-espresso-800">Export Partner (Tier 2)</span>
          </div>
        </div>
      </div>

      {/* 75% MAP / 25% COUNTRY DETAILS PROPORTIONAL GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* 75% COLUMN: EXPANSIVE BIGGER WORLD MAP ON CLEAN WHITE BACKGROUND */}
        <div className="lg:col-span-9 rounded-2xl border-2 border-espresso-950/20 overflow-hidden relative shadow-inner flex items-center justify-center min-h-[440px] sm:min-h-[500px] lg:min-h-[540px] bg-[#FAF8F5]">
          <ComposableMap
            projectionConfig={{ scale: 182, center: [20, 16] }}
            className="w-full h-full"
            style={{ width: "100%", height: "100%" }}
          >
            {/* Latitude & Longitude Coordinate Graticule Grid Lines */}
            <Graticule stroke="rgba(160, 140, 120, 0.22)" strokeWidth={0.6} />

            {/* Real World TopoJSON Map with Distinct Country Outlines */}
            <MemoizedGeographies 
              onSelectIndia={() => setActive(INDIA_HQ)}
            />

            {/* Clean Route Lines from India (Alternating Rose Red and Warm Gold) */}
            {EXPORT_MARKETS.map((m, idx) => {
              const isActive = active.name === m.name;
              const isAlternateRed = idx % 2 === 0;
              const lineColor = isActive ? "#F50108" : isAlternateRed ? "#F50108" : "#C49132";

              return (
                <Line
                  key={`line-${m.name}`}
                  from={INDIA_HQ.coordinates}
                  to={m.coordinates}
                  stroke={lineColor}
                  strokeWidth={isActive ? 2.6 : 1.3}
                  strokeDasharray={isActive ? "none" : "4,3"}
                  strokeOpacity={isActive ? 1 : 0.75}
                  strokeLinecap="round"
                />
              );
            })}

            {/* India Origin Pin (Clickable) in Signature Rose Red */}
            <Marker 
              coordinates={INDIA_HQ.coordinates}
              onClick={() => setActive(INDIA_HQ)}
              onMouseEnter={() => setActive(INDIA_HQ)}
              style={{ cursor: "pointer" }}
            >
              <circle 
                r={isIndiaActive ? 8.5 : 6} 
                fill="#F50108" 
                stroke="#FFFFFF" 
                strokeWidth={2.5} 
                className="drop-shadow-md"
              />
              <circle 
                r={isIndiaActive ? 4.5 : 2.5} 
                fill="#FAF2E3" 
              />
              <text
                textAnchor="middle"
                y={-12}
                className={`font-sans select-none pointer-events-none drop-shadow-[0_1px_3px_rgba(255,255,255,1)] transition-all ${
                  isIndiaActive 
                    ? "fill-maroon-600 font-black text-[12.5px] sm:text-[14px]" 
                    : "fill-maroon-900 font-bold text-[11px] sm:text-[12px]"
                }`}
              >
                India (HQ)
              </text>
            </Marker>

            {/* Export Destination Pins (Alternating Red and Gold) */}
            {EXPORT_MARKETS.map((m, idx) => {
              const isActive = active.name === m.name;
              const offset = m.labelOffset || { x: 0, y: -8, anchor: "middle" };
              const isAlternateRed = idx % 2 === 0;
              const pinColor = isActive ? "#F50108" : isAlternateRed ? "#F50108" : "#C49132";
              const labelColor = isActive ? "fill-maroon-600 font-black" : isAlternateRed ? "fill-maroon-950 font-bold" : "fill-espresso-950 font-bold";

              return (
                <Marker
                  key={m.name}
                  coordinates={m.coordinates}
                  onMouseEnter={() => setActive(m)}
                  onClick={() => setActive(m)}
                  style={{ cursor: "pointer" }}
                >
                  {/* Pin Dot */}
                  <circle
                    r={isActive ? 7.5 : 5}
                    fill={pinColor}
                    stroke="#FFFFFF"
                    strokeWidth={2}
                    className="drop-shadow-sm"
                  />

                  {/* Big, Clear Country Name on Map with White Halo for Readability */}
                  <text
                    x={offset.x}
                    y={offset.y}
                    textAnchor={offset.anchor}
                    className={`font-sans select-none pointer-events-none drop-shadow-[0_1px_3px_rgba(255,255,255,0.98)] transition-all duration-150 ${labelColor} text-[11px] sm:text-[12.5px]`}
                  >
                    {m.shortName || m.name}
                  </text>
                </Marker>
              );
            })}
          </ComposableMap>
        </div>

        {/* 25% COLUMN: DEDICATED COUNTRY / ORIGIN DETAILS PANEL (3 of 12 cols = 25%) */}
        <div className="lg:col-span-3 flex flex-col justify-between rounded-2xl bg-cream-50 text-espresso-950 p-5 border-2 border-gold-500/50 shadow-sm min-h-[440px] sm:min-h-[500px] lg:min-h-[540px] overflow-hidden">
          
          {/* Top: Region & Big Bold Title */}
          <div>
            <div className="flex items-center justify-between gap-1 mb-1.5">
              <span className="text-[11px] font-sans font-extrabold uppercase tracking-wider text-gold-600">
                {active.region}
              </span>
              <span className="text-[10px] font-sans font-semibold uppercase tracking-wider text-espresso-400">
                {active.isOrigin ? "Global Origin" : "Partner Market"}
              </span>
            </div>

            {/* Big, Prominent Country Name */}
            <h4 className="text-2xl sm:text-3xl font-serif font-black text-espresso-950 leading-tight">
              {active.name}
            </h4>

            <div className="h-px bg-espresso-900/15 my-3" />

            {/* Key SKUs / Range */}
            <div className="mb-3.5">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-espresso-500 flex items-center gap-1.5 mb-1">
                <PackageCheck className="w-3.5 h-3.5 text-gold-600" />
                {active.isOrigin ? "Manufacturing Portfolio" : "Key Product SKUs"}
              </div>
              <p className="text-xs sm:text-[13px] font-bold text-maroon-600 font-sans leading-snug">
                {active.keyProducts}
              </p>
            </div>

            {/* Market / Domestic Overview */}
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-espresso-500 flex items-center gap-1.5 mb-1">
                <MapPin className="w-3.5 h-3.5 text-gold-600" />
                {active.isOrigin ? "Domestic Reach & Exports" : "Distribution Overview"}
              </div>
              <p className="text-xs sm:text-[12.5px] text-espresso-700 leading-relaxed font-sans">
                {active.note}
              </p>
            </div>
          </div>

          {/* Bottom: Transit Route / Facility Link */}
          <div className="pt-3 border-t border-espresso-900/10 bg-cream-100/70 -mx-5 -mb-5 p-4 rounded-b-2xl flex items-center justify-between text-xs sm:text-[13px] text-espresso-950 font-bold font-sans">
            <div className="flex items-center gap-2 truncate">
              {active.isOrigin ? (
                <Building2 className="w-4 h-4 text-gold-600 shrink-0" />
              ) : (
                <Ship className="w-4 h-4 text-gold-600 shrink-0" />
              )}
              <span className="truncate">
                {active.isOrigin ? active.hub : `Via ${active.hub.split('/')[0]}`}
              </span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-gold-600 shrink-0" />
          </div>

        </div>

      </div>
    </div>
  );
}
