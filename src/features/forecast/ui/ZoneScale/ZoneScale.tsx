import { cx } from "@/shared/lib/cx";

import { type Zone, zoneAt } from "../../model/insights";

import styles from "./ZoneScale.module.scss";

interface ZoneScaleProps {
  // Where the value sits on the scale, from 0 to 1
  at: number;
  zones: readonly Zone[];
  className?: string;
}

// A scale cut into coloured stretches, the value's stretch lit and a dot on it
const ZoneScale = ({ at, zones, className }: ZoneScaleProps) => {
  const here = zoneAt(zones, at);
  return (
    <span className={cx(styles.scale, className)} aria-hidden="true">
      {zones.map((zone, index) => (
        <span
          key={zone.until}
          className={cx(styles.zone, index === here && styles.here)}
          data-tone={zone.tone}
          style={{ flexGrow: zone.until - (zones[index - 1]?.until ?? 0) }}
        />
      ))}
      <span
        className={styles.marker}
        data-tone={zones[here]?.tone}
        style={{ insetInlineStart: `${(Math.min(Math.max(at, 0), 1) * 100).toFixed(1)}%` }}
      />
    </span>
  );
};

export default ZoneScale;
