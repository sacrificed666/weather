import type { Metadata } from "next";
import { Suspense, type ComponentProps } from "react";

import { getForecast } from "@/features/forecast/model/getForecast";
import ForecastSkeleton from "@/features/forecast/ui/ForecastSkeleton/ForecastSkeleton";
import {
  forecastSearch,
  isDefaultLocation,
  locationKey,
  parseLocation,
  type LocationQuery,
} from "@/features/places/model/location";
import { placeKey, type Place } from "@/features/places/model/place";
import PopularPlaces from "@/features/places/ui/PopularPlaces/PopularPlaces";
import SavedPlaces from "@/features/places/ui/SavedPlaces/SavedPlaces";
import { alternates, describeForecast, documentTitle, homeTitle, social } from "@/features/seo/model/seo";
import { getLocalization } from "@/features/settings/model/server";
import type { Locale } from "@/shared/i18n/locales";
import Forecast from "@/widgets/Forecast/Forecast";

const hidden = { index: false, follow: true } as const;

// Title, description and links for the place in the address
export const generateMetadata = async ({ searchParams }: PageProps<"/[locale]">): Promise<Metadata> => {
  const query = parseLocation(await searchParams);
  const { locale, t, format } = await getLocalization();
  const result = query ? await getForecast(query, locale) : null;
  if (!query || !result) return { title: documentTitle(t("error.notFound.title"), t), robots: hidden };
  if (!result.ok) {
    const title = result.failure === "not-found" ? t("error.notFound.title") : t("error.unavailable.title");
    return { title: documentTitle(title, t), robots: hidden };
  }

  const page = describeForecast(result.forecast, t, format);
  const links = alternates(locale, forecastSearch(query, result.forecast.place));
  const home = isDefaultLocation(query);
  return {
    title: home ? { absolute: homeTitle(t) } : documentTitle(page.title, t),
    description: page.description,
    alternates: links,
    ...social(locale, t, { ...page, title: home ? homeTitle(t) : page.title, url: links.canonical }),
  };
};

type Position = Pick<Place, "latitude" | "longitude">;

// Where the place of the address lies: its coordinates, or the city its name finds
const findPosition = async (query: LocationQuery | null, locale: Locale): Promise<Position | null> => {
  if (query?.kind !== "city") return query;
  const result = await getForecast(query, locale);
  return result.ok ? result.forecast.place : null;
};

// The saved places, the chip of the place in the address lit once it is found
const Saved = async ({ query, locale }: { query: LocationQuery | null; locale: Locale }) => (
  <SavedPlaces position={await findPosition(query, locale)} />
);

// The popular cities, the one in the address lit once it is found
const Popular = async ({
  query,
  ...props
}: Omit<ComponentProps<typeof PopularPlaces>, "current"> & { query: LocationQuery | null }) => {
  const position = await findPosition(query, props.locale);
  return <PopularPlaces {...props} current={position ? placeKey(position) : null} />;
};

// Saved places, the forecast of the address or of Lviv, popular cities
const Page = async ({ searchParams }: PageProps<"/[locale]">) => {
  const query = parseLocation(await searchParams);
  const { locale, t } = await getLocalization();
  return (
    <>
      <Suspense key={`saved-${locationKey(query)}`} fallback={<SavedPlaces position={null} />}>
        <Saved query={query} locale={locale} />
      </Suspense>
      <Suspense key={locationKey(query)} fallback={<ForecastSkeleton label={t("loading.forecast")} />}>
        <Forecast query={query} />
      </Suspense>
      <Suspense key={`popular-${locationKey(query)}`} fallback={<PopularPlaces locale={locale} t={t} current={null} />}>
        <Popular query={query} locale={locale} t={t} />
      </Suspense>
    </>
  );
};

export default Page;
