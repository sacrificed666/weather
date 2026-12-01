import { type ReactNode, useId } from "react";

import { cx } from "@/shared/lib/cx";

import Icon from "../Icon/Icon";
import type { IconName } from "../Icon/icons";

import styles from "./Card.module.scss";

interface CardProps {
  title: string;
  icon: IconName;
  children: ReactNode;
  compact?: boolean;
  className?: string;
}

// The tone of each card's subject, which lights its corner, rim and mark
const TONE: Partial<Record<IconName, string>> = {
  sunrise: "sun",
  wind: "wind",
  leaf: "air",
  droplet: "rain",
  umbrella: "rain",
  gauge: "pressure",
  eye: "sky",
  cloud: "sky",
  thermometer: "warm",
  calendar: "calendar",
};

// A glass card lit in its subject's tone; compact for the small detail tiles
const Card = ({ title, icon, children, compact = false, className }: CardProps) => {
  const headingId = useId();
  return (
    <section
      className={cx(styles.card, compact && styles.compact, className)}
      data-tone={TONE[icon]}
      aria-labelledby={headingId}
    >
      <h2 className={styles.title} id={headingId}>
        <span aria-hidden className={styles.mark}>
          <Icon name={icon} size={compact ? 12 : 13} />
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
};

export default Card;
