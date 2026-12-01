import styles from "./WeatherIcon.module.scss";

interface WeatherIconProps {
  name: string;
  size: number;
  label?: string;
  loading?: "eager" | "lazy";
  priority?: boolean;
  className?: string;
}

// The animated or the still version of a weather icon
const iconPath = (name: string, animated: boolean) => `/icons/${animated ? "weather" : "weather-static"}/${name}.svg`;

// An animated weather icon, still for less motion
const WeatherIcon = ({ name, size, label, loading = "lazy", priority = false, className }: WeatherIconProps) => {
  // The animated icon itself
  const image = (
    <img
      className={className}
      src={iconPath(name, true)}
      width={size}
      height={size}
      alt={label ?? ""}
      loading={priority ? "eager" : loading}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      draggable={false}
    />
  );
  return (
    <picture className={styles.picture}>
      <source srcSet={iconPath(name, false)} media="(prefers-reduced-motion: reduce)" />
      {image}
    </picture>
  );
};

export default WeatherIcon;
