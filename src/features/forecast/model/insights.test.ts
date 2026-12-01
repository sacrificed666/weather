import { describe, expect, it } from "vitest";

import {
  cloudLevel,
  compassPoint,
  daylightProgress,
  dewPointLevel,
  humidityLevel,
  pollutantLevel,
  pressureLevel,
  progress,
  TEMPERATURE_SCALE,
  TEMPERATURE_STOPS,
  temperatureColor,
  visibilityLevel,
  WIND_SCALE,
  ZONES,
  zoneAt,
} from "./insights";

describe("insights", () => {
  it.each([
    [0, "n"],
    [22, "n"],
    [23, "ne"],
    [180, "s"],
    [235, "sw"],
    [350, "n"],
    [-90, "w"],
    [720, "n"],
  ] as const)("names %i° as %s", (degrees, point) => {
    expect(compassPoint(degrees)).toBe(point);
  });

  it("classifies humidity, dew point, pressure, visibility and cloud cover", () => {
    expect([20, 50, 78].map(humidityLevel)).toEqual(["low", "normal", "high"]);
    expect([-5, 9, 15, 21].map(dewPointLevel)).toEqual(["comfortable", "comfortable", "sticky", "muggy"]);
    expect([990, 1013, 1030].map(pressureLevel)).toEqual(["low", "normal", "high"]);
    expect([10_000, 5000, 800].map(visibilityLevel)).toEqual(["clear", "hazy", "poor"]);
    expect([5, 40, 75, 100].map(cloudLevel)).toEqual(["clear", "partly", "mostly", "overcast"]);
  });

  it("measures progress within a range", () => {
    expect(progress(5, 0, 10)).toBe(0.5);
    expect(progress(-5, 0, 10)).toBe(0);
    expect(progress(15, 0, 10)).toBe(1);
    expect(progress(3, 3, 3)).toBe(0.5);
  });

  it("tracks the sun only between sunrise and sunset", () => {
    expect(daylightProgress(150, 100, 200)).toBe(0.5);
    expect(daylightProgress(50, 100, 200)).toBeNull();
    expect(daylightProgress(250, 100, 200)).toBeNull();
  });

  it("spans the temperature colours over the scale", () => {
    expect(TEMPERATURE_STOPS[0].celsius).toBe(TEMPERATURE_SCALE.min);
    expect(TEMPERATURE_STOPS.at(-1)?.celsius).toBe(TEMPERATURE_SCALE.max);
  });
});

describe("temperatureColor", () => {
  it("takes the colour of a stop, mixes between stops and holds the ends", () => {
    expect(temperatureColor(-10)).toBe("#5aa7ff");
    expect(temperatureColor(-30)).toBe("#5aa7ff");
    expect(temperatureColor(50)).toBe("#ff7a45");
    expect(temperatureColor(10)).toBe("rgb(124 213 152)");
  });
});

describe("pollutantLevel", () => {
  it("gives each pollutant the index of its own band", () => {
    expect(pollutantLevel("fineParticles", 8)).toBe(1);
    expect(pollutantLevel("fineParticles", 10)).toBe(2);
    expect(pollutantLevel("coarseParticles", 60)).toBe(3);
    expect(pollutantLevel("ozone", 150)).toBe(4);
    expect(pollutantLevel("nitrogenDioxide", 240)).toBe(5);
  });
});

// The stretch of the wind scale a speed in meters a second falls in
const windZone = (speed: number) => zoneAt(ZONES.wind, progress(speed, WIND_SCALE.min, WIND_SCALE.max));

describe("wind zones", () => {
  it("turns fresh past a moderate breeze and strong past a fresh one", () => {
    expect(windZone(3)).toBe(0);
    expect(windZone(7)).toBe(1);
    expect(windZone(14)).toBe(2);
    expect(windZone(40)).toBe(2);
  });
});
