import type { ReactNode } from "react";

import CountText from "@/shared/ui/CountText/CountText";

import type { Zone } from "../../model/insights";
import ZoneScale from "../ZoneScale/ZoneScale";

import styles from "./Metric.module.scss";

interface MetricProps {
  value: string;
  unit?: string;
  // Where the value sits on its scale, from 0 to 1, and the scale's stretches
  at: number;
  zones: readonly Zone[];
  children: ReactNode;
}

// A large value with its unit, the word for its stretch and the scale it sits on
const Metric = ({ value, unit, at, zones, children }: MetricProps) => (
  <>
    <p className={styles.value}>
      <CountText value={value} />
      {unit && <span className={styles.unit}> {unit}</span>}
    </p>
    <p className={styles.note}>{children}</p>
    <ZoneScale className={styles.scale} at={at} zones={zones} />
  </>
);

export default Metric;
