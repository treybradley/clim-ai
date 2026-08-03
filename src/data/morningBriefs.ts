import type { LucideIcon } from "lucide-react";
import { BarChart3, Building2, Leaf, Truck, Zap } from "lucide-react";
import type { DemoLocation } from "@/data/demoWeather";

export type BriefProductId = "yield" | "alpha" | "route" | "grid" | "field";

export type BriefRecommendation = {
  title: string;
  detail: string;
  confidence: string;
  impact: string;
  drivers: string;
  tone: "green" | "blue" | "amber";
};

export type BriefVertical = {
  id: BriefProductId;
  product: string;
  industry: string;
  client: string;
  accent: string;
  icon: LucideIcon;
  defaultLocation: DemoLocation;
  decisionFocus: string;
  stats: { label: string; value: string; hint: string }[];
  shiftCue: string;
  whyDetail: string;
  recommendations: BriefRecommendation[];
};

export const morningBriefIds: BriefProductId[] = [
  "yield",
  "alpha",
  "route",
  "grid",
  "field",
];

export const morningBriefs: Record<BriefProductId, BriefVertical> = {
  yield: {
    id: "yield",
    product: "Yield",
    industry: "Agriculture",
    client: "Heartland Grain Co-op",
    accent: "#16806a",
    icon: Leaf,
    defaultLocation: "Des Moines, IA",
    decisionFocus: "Decide irrigation timing before Thursday’s system arrives.",
    stats: [
      { label: "Soil moisture", value: "62%", hint: "root zone · NW fields" },
      { label: "GDD pace", value: "+4%", hint: "ahead of 10-yr mean" },
    ],
    shiftCue: "Rain window opens in 36h",
    whyDetail:
      "Clim Core weighed forecast timing, soil moisture, and your irrigation schedule to protect today’s water budget without risking stress.",
    recommendations: [
      {
        title: "Delay irrigation until Thursday morning.",
        detail:
          "Rain arrives within 36 hours. Preserve the current soil profile and avoid unnecessary water usage.",
        confidence: "94%",
        impact: "18% water savings",
        drivers: "Rain timing · soil moisture",
        tone: "green",
      },
      {
        title: "Hold fungicide spray until Friday midday.",
        detail:
          "Leaf wetness stays elevated through Thursday night. A Friday window cuts wash-off risk and rework.",
        confidence: "91%",
        impact: "1 skipped re-spray",
        drivers: "Leaf wetness · wind",
        tone: "blue",
      },
    ],
  },
  alpha: {
    id: "alpha",
    product: "Alpha",
    industry: "Financial markets",
    client: "Meridian Commodities Desk",
    accent: "#3568a9",
    icon: BarChart3,
    defaultLocation: "Chicago, IL",
    decisionFocus: "Size weather-driven corn and nat-gas exposure before the open.",
    stats: [
      { label: "Signal conf.", value: "89%", hint: "Midwest drought stress" },
      { label: "Price bias", value: "+1.4%", hint: "corn front-month" },
    ],
    shiftCue: "Heat anomaly peaks Tue–Wed",
    whyDetail:
      "Clim Core linked regional heat and soil anomalies to commodity betas so the desk can act before the tape prices the weather in.",
    recommendations: [
      {
        title: "Add long corn bias into Tuesday’s open.",
        detail:
          "Persistent Midwest heat and sub-normal soil moisture support a short-term upside bias in front-month corn.",
        confidence: "89%",
        impact: "Weather alpha window",
        drivers: "Heat · soil anomaly",
        tone: "blue",
      },
      {
        title: "Trim short nat-gas into the weekend.",
        detail:
          "Cooling demand softens Friday–Sunday. Reduce short exposure before the weekend weather update.",
        confidence: "86%",
        impact: "Peak risk cut",
        drivers: "Cooling degree days",
        tone: "amber",
      },
    ],
  },
  route: {
    id: "route",
    product: "Route",
    industry: "Logistics",
    client: "Midland Freight",
    accent: "#5d6b82",
    icon: Truck,
    defaultLocation: "Chicago, IL",
    decisionFocus: "Protect Midwest ETAs before the storm closes I-55.",
    stats: [
      { label: "Corridor risk", value: "High", hint: "I-55 · STL–CHI" },
      { label: "ETA at risk", value: "14", hint: "loads in 48h" },
    ],
    shiftCue: "Storm closes corridor in 11h",
    whyDetail:
      "Clim Core fused severe alerts, corridor wind, and load ETAs to flag reroutes before drivers hit the closed segment.",
    recommendations: [
      {
        title: "Reroute Midwest deliveries through Nashville.",
        detail:
          "A fast-moving storm system is likely to close the current corridor and add 9 hours to delivery windows.",
        confidence: "91%",
        impact: "9h delay avoided",
        drivers: "Storm track · wind",
        tone: "blue",
      },
      {
        title: "Stage overnight freight before 6 PM pickup.",
        detail:
          "Crosswinds spike after dusk on the alternate. Earlier staging keeps trailers moving tonight.",
        confidence: "88%",
        impact: "6 loads protected",
        drivers: "Crosswind · timing",
        tone: "amber",
      },
    ],
  },
  grid: {
    id: "grid",
    product: "Grid",
    industry: "Energy",
    client: "Prairie Power Co-op",
    accent: "#b17624",
    icon: Zap,
    defaultLocation: "Austin, TX",
    decisionFocus: "Cover tomorrow’s 2–6 PM peak before demand spikes.",
    stats: [
      { label: "Peak load", value: "+8%", hint: "vs seasonal baseline" },
      { label: "Heat index", value: "108°", hint: "2–6 PM window" },
    ],
    shiftCue: "Demand spike starts in 18h",
    whyDetail:
      "Clim Core combined heat index, load history, and generation availability to prioritize capacity before the afternoon peak.",
    recommendations: [
      {
        title: "Increase generation capacity by 8% tomorrow.",
        detail:
          "High temperatures will push demand above the seasonal baseline from 2–6 PM.",
        confidence: "88%",
        impact: "Peak risk reduced",
        drivers: "Heat index · load",
        tone: "amber",
      },
      {
        title: "Defer non-critical line work until Wednesday.",
        detail:
          "Crew heat stress and peak load overlap tomorrow. Slide maintenance into the cooler midweek window.",
        confidence: "90%",
        impact: "Outage risk cut",
        drivers: "Heat · crew safety",
        tone: "green",
      },
    ],
  },
  field: {
    id: "field",
    product: "Field",
    industry: "Construction",
    client: "Summit Civil",
    accent: "#8c5b42",
    icon: Building2,
    defaultLocation: "Denver, CO",
    decisionFocus: "Lock the concrete pour into the next safe work window.",
    stats: [
      { label: "Safe windows", value: "02", hint: "next 72 hours" },
      { label: "Wind aloft", value: "28", hint: "mph gust risk Fri" },
    ],
    shiftCue: "Best pour window: Fri 6–10 AM",
    whyDetail:
      "Clim Core scored pour temperature, wind, and rain probability against your crew calendar to pick the highest-confidence work window.",
    recommendations: [
      {
        title: "Move the pour window to Friday morning.",
        detail:
          "Temperatures and wind settle Friday 6–10 AM. Today’s window fails the finish-quality threshold.",
        confidence: "93%",
        impact: "2 safe windows used",
        drivers: "Temp · wind · rain",
        tone: "green",
      },
      {
        title: "Hold crane picks after 1 PM today.",
        detail:
          "Gusts climb above site limits this afternoon. Keep steel and formwork on the ground until Friday.",
        confidence: "92%",
        impact: "Crew downtime avoided",
        drivers: "Gust risk · timing",
        tone: "amber",
      },
    ],
  },
};
