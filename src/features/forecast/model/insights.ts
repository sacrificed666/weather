import { clamp } from "@/shared/lib/guards";

import type { AirQualityIndex } from "./types";

const COMPASS_POINTS = ["n", "ne", "e", "se", "s", "sw", "w", "nw"] as const;

export type CompassPoint = (typeof COMPASS_POINTS)[number];

// One of eight compass points for a wind direction
export const compassPoint = (degrees: number): CompassPoint =>
  COMPASS_POINTS[Math.round((((degrees % 360) + 360) % 360) / 45) % COMPASS_POINTS.length] ?? "n";

export type PressureLevel = "low" | "normal" | "high";

export const PRESSURE_SCALE = { min: 960, max: 1060 } as const;

// The band of normal air pressure, in hectopascals
const PRESSURE_NORMAL = { from: 1006, to: 1020 } as const;

// Low, normal or high air pressure
export const pressureLevel = (hectopascals: number): PressureLevel => {
  if (hectopascals < PRESSURE_NORMAL.from) return "low";
  if (hectopascals > PRESSURE_NORMAL.to) return "high";
  return "normal";
};

export type HumidityLevel = "low" | "normal" | "high";

// The band of comfortable relative humidity, in percent
const HUMIDITY_NORMAL = { from: 30, to: 70 } as const;

// Low, normal or high relative humidity
export const humidityLevel = (percent: number): HumidityLevel => {
  if (percent < HUMIDITY_NORMAL.from) return "low";
  if (percent > HUMIDITY_NORMAL.to) return "high";
  return "normal";
};

export type DewPointLevel = "comfortable" | "sticky" | "muggy";

export const DEW_POINT_SCALE = { min: -10, max: 25 } as const;

// Where the air turns sticky and muggy, in degrees Celsius
const DEW_POINT_FEEL = { sticky: 13, muggy: 18 } as const;

// How the moisture in the air feels, from the dew point in Celsius
export const dewPointLevel = (celsius: number): DewPointLevel => {
  if (celsius >= DEW_POINT_FEEL.muggy) return "muggy";
  if (celsius >= DEW_POINT_FEEL.sticky) return "sticky";
  return "comfortable";
};

export const VISIBILITY_SCALE = { min: 0, max: 10_000 } as const;

export type VisibilityLevel = "clear" | "hazy" | "poor";

// Below this many meters the air is poor to see through
const VISIBILITY_HAZE = 4000;

// Clear, hazy or poor visibility
export const visibilityLevel = (meters: number): VisibilityLevel => {
  if (meters >= VISIBILITY_SCALE.max) return "clear";
  if (meters >= VISIBILITY_HAZE) return "hazy";
  return "poor";
};

export type CloudLevel = "clear" | "partly" | "mostly" | "overcast";

// Where the sky turns partly, mostly cloudy and overcast, in percent
const CLOUD_COVER = { partly: 20, mostly: 60, overcast: 90 } as const;

// Clear, partly, mostly cloudy or overcast
export const cloudLevel = (percent: number): CloudLevel => {
  if (percent < CLOUD_COVER.partly) return "clear";
  if (percent < CLOUD_COVER.mostly) return "partly";
  if (percent < CLOUD_COVER.overcast) return "mostly";
  return "overcast";
};

export const PRECIPITATION_SCALE = { min: 0, max: 8 } as const;

// Where rain turns moderate and heavy, in millimetres an hour
const PRECIPITATION_RATE = { moderate: 2.5, heavy: 7.6 } as const;

export const WIND_SCALE = { min: 0, max: 20 } as const;

// Where wind turns fresh and strong, in meters a second (Beaufort 4 and 6)
const WIND_FORCE = { fresh: 5.5, strong: 10.8 } as const;

// The bands of OpenWeather's air quality index for each pollutant, in µg/m³
export const POLLUTANT_BANDS = {
  fineParticles: [10, 25, 50, 75],
  coarseParticles: [20, 50, 100, 200],
  ozone: [60, 100, 140, 180],
  nitrogenDioxide: [40, 70, 150, 200],
} as const satisfies Record<string, readonly number[]>;

// The index each band below the last one stands for
const AIR_INDEXES = [1, 2, 3, 4] as const satisfies readonly AirQualityIndex[];

// The index from 1 to 5 one pollutant's concentration earns on its own
export const pollutantLevel = (pollutant: keyof typeof POLLUTANT_BANDS, value: number): AirQualityIndex => {
  const band = POLLUTANT_BANDS[pollutant].findIndex((until) => value < until);
  return band === -1 ? 5 : (AIR_INDEXES[band] ?? 5);
};

// Where a value sits between two ends, from 0 to 1
export const progress = (value: number, min: number, max: number) =>
  max === min ? 0.5 : clamp((value - min) / (max - min), 0, 1);

// How far the sun is through the day, or null at night
export const daylightProgress = (now: number, sunrise: number, sunset: number) =>
  now < sunrise || now > sunset ? null : progress(now, sunrise, sunset);

export const TEMPERATURE_SCALE = { min: -10, max: 35 } as const;

export const TEMPERATURE_STOPS = [
  { celsius: -10, color: "#5aa7ff" },
  { celsius: 5, color: "#5ed3c4" },
  { celsius: 15, color: "#9ad66b" },
  { celsius: 25, color: "#ffc145" },
  { celsius: 35, color: "#ff7a45" },
] as const;

// A temperature's colour on the scale of the daily ranges, mixed between its stops
export const temperatureColor = (celsius: number): string => {
  const stops = TEMPERATURE_STOPS;
  const last = stops.length - 1;
  const index = stops.findIndex((stop) => celsius <= stop.celsius);
  if (index <= 0) return (index === 0 ? stops[0] : stops[last])?.color ?? "#ffffff";
  const low = stops[index - 1];
  const high = stops[index];
  if (!low || !high) return "#ffffff";
  const share = (celsius - low.celsius) / (high.celsius - low.celsius);
  // One colour channel of the two stops, mixed by the share
  const channel = (from: string, to: string, at: number) =>
    Math.round(
      Number.parseInt(from.slice(at, at + 2), 16) * (1 - share) + Number.parseInt(to.slice(at, at + 2), 16) * share,
    );
  return `rgb(${[1, 3, 5].map((at) => String(channel(low.color, high.color, at))).join(" ")})`;
};

// The colour of a stretch of a scale
export type ZoneTone = "green" | "amber" | "red" | "blue" | "sky" | "violet" | "sun" | "grey";

// A stretch of a scale up to a point between 0 and 1, and its colour
export interface Zone {
  until: number;
  tone: ZoneTone;
}

// The stretches of each detail's scale, cut where its words change
export const ZONES = {
  humidity: [
    { until: HUMIDITY_NORMAL.from / 100, tone: "amber" },
    { until: HUMIDITY_NORMAL.to / 100, tone: "green" },
    { until: 1, tone: "blue" },
  ],
  dewPoint: [
    { until: progress(DEW_POINT_FEEL.sticky, DEW_POINT_SCALE.min, DEW_POINT_SCALE.max), tone: "green" },
    { until: progress(DEW_POINT_FEEL.muggy, DEW_POINT_SCALE.min, DEW_POINT_SCALE.max), tone: "amber" },
    { until: 1, tone: "red" },
  ],
  pressure: [
    { until: progress(PRESSURE_NORMAL.from, PRESSURE_SCALE.min, PRESSURE_SCALE.max), tone: "blue" },
    { until: progress(PRESSURE_NORMAL.to, PRESSURE_SCALE.min, PRESSURE_SCALE.max), tone: "green" },
    { until: 1, tone: "amber" },
  ],
  visibility: [
    { until: progress(VISIBILITY_HAZE, VISIBILITY_SCALE.min, VISIBILITY_SCALE.max), tone: "red" },
    { until: 0.94, tone: "amber" },
    { until: 1, tone: "green" },
  ],
  precipitation: [
    { until: progress(PRECIPITATION_RATE.moderate, PRECIPITATION_SCALE.min, PRECIPITATION_SCALE.max), tone: "sky" },
    { until: progress(PRECIPITATION_RATE.heavy, PRECIPITATION_SCALE.min, PRECIPITATION_SCALE.max), tone: "blue" },
    { until: 1, tone: "violet" },
  ],
  wind: [
    { until: progress(WIND_FORCE.fresh, WIND_SCALE.min, WIND_SCALE.max), tone: "green" },
    { until: progress(WIND_FORCE.strong, WIND_SCALE.min, WIND_SCALE.max), tone: "amber" },
    { until: 1, tone: "red" },
  ],
  clouds: [
    { until: CLOUD_COVER.partly / 100, tone: "sun" },
    { until: CLOUD_COVER.mostly / 100, tone: "sky" },
    { until: CLOUD_COVER.overcast / 100, tone: "blue" },
    { until: 1, tone: "grey" },
  ],
} as const satisfies Record<string, readonly Zone[]>;

// The stretch a point between 0 and 1 falls in
export const zoneAt = (zones: readonly Zone[], at: number): number => {
  const index = zones.findIndex((zone) => at < zone.until);
  return index === -1 ? zones.length - 1 : index;
};
