import { useId } from "react";

import Card from "@/shared/ui/Card/Card";
import Icon from "@/shared/ui/Icon/Icon";
import WeatherIcon from "@/shared/ui/WeatherIcon/WeatherIcon";

import { conditionIcon } from "../../model/conditions";
import { temperatureColor } from "../../model/insights";
import type { Condition } from "../../model/types";
import type { ForecastViewProps } from "../props";

import styles from "./HourlyForecast.module.scss";

const VISIBLE_CHANCE = 0.1;

// The share of the curve's strip kept clear above and below the line
const CURVE_PAD = 0.18;

// A temperature's height in the curve's strip, 0 at the top and 1 at the bottom
const curveY = (celsius: number, low: number, high: number) =>
  high === low ? 0.5 : CURVE_PAD + (1 - (celsius - low) / (high - low)) * (1 - 2 * CURVE_PAD);

interface HourCurveProps {
  before: number | null;
  here: number;
  after: number | null;
  low: number;
  high: number;
}

// One hour's piece of the temperature line, from halfway before to halfway after
const HourCurve = ({ before, here, after, low, high }: HourCurveProps) => {
  const id = useId();
  const left = before === null ? here : (before + here) / 2;
  const right = after === null ? here : (here + after) / 2;
  // A temperature's height in percent of the strip
  const y = (celsius: number) => (curveY(celsius, low, high) * 100).toFixed(1);
  return (
    <span aria-hidden="true" className={styles.curve}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={styles.line}>
        <defs>
          <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={temperatureColor(left)} />
            <stop offset="0.5" stopColor={temperatureColor(here)} />
            <stop offset="1" stopColor={temperatureColor(right)} />
          </linearGradient>
        </defs>
        <path
          d={`M${before === null ? 50 : 0},${y(left)} L50,${y(here)} L${after === null ? 50 : 100},${y(right)}`}
          stroke={`url(#${id})`}
        />
      </svg>
      <span className={styles.dot} style={{ top: `${y(here)}%`, background: temperatureColor(here) }} />
    </span>
  );
};

interface Hour {
  key: number;
  label: string;
  condition: Condition;
  temperature: number;
  precipitationChance: number | null;
}

// Now and the next hours with icons, temperatures and chances of rain
const HourlyForecast = ({ forecast, t, format, animated, className }: ForecastViewProps) => {
  const { current, hourly, timezoneOffset } = forecast;
  const hours: Hour[] = [
    {
      key: current.time,
      label: t("hourly.now"),
      condition: current.condition,
      temperature: current.temperature,
      precipitationChance: null,
    },
    ...hourly.map((hour): Hour => ({
      key: hour.time,
      label: format.time(hour.time, timezoneOffset),
      condition: hour.condition,
      temperature: hour.temperature,
      precipitationChance: hour.precipitationChance,
    })),
  ];

  const temperatures = hours.map((hour) => hour.temperature);
  const low = Math.min(...temperatures);
  const high = Math.max(...temperatures);

  return (
    <Card className={className} title={t("hourly.title")} icon="clock">
      <ol className={styles.hours} aria-label={t("hourly.title")} tabIndex={0}>
        {hours.map((hour, index) => (
          <li key={hour.key} className={styles.hour}>
            <span className={styles.time}>{hour.label}</span>
            <WeatherIcon
              name={conditionIcon(hour.condition)}
              size={48}
              label={format.sentence(hour.condition.description)}
              animated={animated}
            />
            <span className={styles.temperature}>{format.temperature(hour.temperature)}</span>
            <HourCurve
              before={temperatures[index - 1] ?? null}
              here={hour.temperature}
              after={temperatures[index + 1] ?? null}
              low={low}
              high={high}
            />
            <span className={styles.chance}>
              {hour.precipitationChance !== null && hour.precipitationChance >= VISIBLE_CHANCE && (
                <>
                  <Icon name="droplet" size={11} />
                  <span className="visually-hidden">
                    {t("hourly.precipitation", { value: format.percent(hour.precipitationChance) })}
                  </span>
                  <span aria-hidden="true">{format.percent(hour.precipitationChance)}</span>
                </>
              )}
            </span>
          </li>
        ))}
      </ol>
    </Card>
  );
};

export default HourlyForecast;
