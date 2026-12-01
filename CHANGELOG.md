# 📜 Changelog

All notable changes to Weather are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html). How versions are cut is described in [docs/releases.md](./docs/releases.md).

## [Unreleased]

## [1.1.1] - 2026-12-01

### Removed

- ⚡ The **Effects** setting and its `weather-effects` cookie: every device gets the moving sky, the animated weather icons and the blurred glass. Reduced motion in the system still stills the sky and the icons, and reduced transparency or more contrast swap the blur for a solid tint.

## [1.1.0] - 2026-12-01

### Changed

- 📱 The city search uses 16 px text on touch screens, so iOS no longer zooms into it, and the cross of a saved city and the city chips reach a finger's size.
- 🏷️ Page translators leave OpenWeatherMap and Meteocons as they are (`translate="no"`), and the search shows an ellipsis in its placeholder.
- 👆 A tap acts at once: `touch-action: manipulation` drops the double-tap zoom delay, and the press light marks a tap instead of the grey flash.
- 📰 Headings break into even lines and paragraphs keep their last word company (`text-wrap: balance` and `pretty`), and the copy uses typographic apostrophes (’) in every language.
- ⚙️ The language in settings is one capsule with its flag that opens the list of languages, as in the DevOps platform, instead of a grid of ten.
- 📍 A saved or popular city opened by its name lights its chip once the forecast finds it, not only one opened by coordinates.
- 📈 The hourly temperature line is whole: its pieces reached only a little past each hour and left gaps between them.
- 🫧 The chosen saved or popular city keeps its glass, tinted and rimmed in the accent with its name in a deeper accent that keeps 4.5:1 over the sky, instead of turning into a flat muddy chip in the light theme.
- 🖱️ Buttons, options and chips that light up under a mouse take a soft tint of the accent instead of grey.
- 📅 Today in the daily forecast sits on the same soft accent band as the current hour, with its name in the accent.
- 🌬️ The wind card shows how strong the wind is on the scale the detail tiles use, cut at a fresh and a strong breeze, and its compass arrow is in the accent.
- 🫁 Each pollutant is tinted in the colour of the band its own amount falls in on OpenWeather's air quality index, with a dot of that colour by its name.
- ☀️ The sun path draws the part of the day gone by from warm orange to gold at noon with a faint glow of daylight under it, and the length of the day sits on a soft golden pill.
- 🎯 Everything chosen wears one look, a soft fill and a fine edge of the accent with its words in the accent: segmented controls, the language, the open city among the saved and popular ones and the highlighted search result; the search field's rim takes the accent while you type.
- 🌡️ The hourly forecast draws the temperature as one line through every hour, each hour a dot in the colour of its temperature on the scale of the daily ranges.
- 🎚️ The six detail tiles share one scale cut into the stretches their words name (dry, comfortable and humid; low, normal and high pressure; poor, hazy and clear air; light, moderate and heavy rain; clear to overcast), with the value's stretch lit and a dot that slides to the value, like the scale of air quality.
- 🚦 CI skips the build, the browser tests and the image when only the docs change, cancels older runs of `development`, installs quicker, and the browser tests start the build of the build job instead of building it twice more; the hourly monitor checks out only its check and skips the weekly Lighthouse run, and a release build of the image starts from the layers CI already built.
- ⬆️ Every package on its latest version: Next.js 16.4.6, which closes a known advisory in 16.4.0, React 19.3.1, Vite 8.4, Vitest 5.1, jsdom 31, jest-dom 8, Node types 26, Playwright 1.65, axe 4.14, Sass 1.108, oxlint 1.96 and oxfmt 0.81 (the code is formatted again with it).
- 🔢 The temperature and the detail figures count from the old city's value to the new one; the first page shows them at once.
- 💡 Each card is lit in its subject's tone (the sun amber, wind teal, air green, rain blue, pressure violet), with its icon on a disc of that tone; under a mouse the rim takes the tone and the glass lights up where the pointer is, and a press on a button sends a ring of light, as in Finance.
- 🌊 Motion is calm: the spring curve is gone, so cards, presses and the sun ease into place without overshooting.
- 🕐 The current hour of the hourly forecast wears the chosen look: a soft fill and a fine edge of the accent.
- 🔎 On phones the city search opens its list across the whole bar instead of the narrow field, so messages and city names fit.
- 🧱 An unknown breakpoint name now stops the style build instead of silently dropping its rules.
- 🔗 Finance shares the common files too: `make shared`, `make shared-sync` and the weekly check cover all four apps, and the live check also reads a health check with a query, such as `/healthz?db=1`.

## [1.0.0] - 2026-10-15

The first release.

### Added

- 🌤️ Current weather with today's high and low, the apparent temperature and the city's own clock.
- 🕒 The next 24 hours in three-hour steps and up to seven days with temperature bars on one shared scale, built from the free 5-day forecast when the API key has no daily plan.
- 📊 A compact dashboard on one grid without empty corners: the current weather with the apparent temperature, the week beside it, the sun's path, wind and air quality in one row, and six even tiles for humidity, dew point, pressure, visibility, precipitation and cloud cover, each with a word that rates the number and a bar on its scale.
- 🔎 City search with suggestions in any language, recent searches, full keyboard control and **Use my location**.
- ⭐ Up to 12 saved places, named in the language of the page, never saved twice, kept in the browser and in sync between tabs.
- 🌌 A sky behind the cards that follows the weather, the time of day and the theme.
- ⚙️ Light, dark and automatic themes, metric and imperial units, and full or reduced effects (reduced by default outside Apple devices), all rendered by the server without a flash.
- 🌍 Ten languages under their own addresses: English, Ukrainian, Czech, German, Spanish, French, Italian, Dutch, Polish and Portuguese, with French no-break spaces and an error page in the language of the address even when the layout fails.
- ♿ WCAG 2.2 AA support: landmarks, a skip link, live regions, a real combobox, reflow down to 320 px, and support for reduced motion, reduced transparency, more contrast and forced colours.
- 🏙️ Links to ten popular capitals on the home page, named in the language of the page.
- 🔎 Stable titles, canonical and `hreflang` links, a share card per language, a sitemap with the popular cities, robots rules and JSON-LD for every forecast.
- 📱 An installable web app with PNG and maskable icons, a browser bar that follows the theme and a notice when the connection drops.
- 🖨️ A printed forecast in dark text on white in any theme, without the controls.
- 📴 A page of its own in every language when a page cannot load offline, which reloads itself once the connection is back.
- 🛡️ A nonce-based Content Security Policy, a server-only API key, validated input and a rate-limited search endpoint.
- 🧪 Unit tests, end-to-end tests against a mock OpenWeatherMap API in Chrome and Safari's WebKit, visual tests, axe checks and a Lighthouse budget in CI.
- 📜 Server logs for a rejected key, a full quota or an unreachable OpenWeatherMap, never with the key, one calm line for a key without the daily forecast and every failed request with the reference the error screen shows; a setting that cannot be saved falls back to the saved one.
- ▲ Vercel deployments with the server functions in Frankfurt, close to the visitors in Europe.
- 🐳 Docker images for development, staging and production: a multi-stage Dockerfile, a Compose overlay per environment, a non-root standalone server without Linux capabilities and with resource limits, environment files passed to the build as secrets and a `/healthz` endpoint for health checks; every release also publishes the production image to GitHub Packages for amd64 and arm64 with provenance and an SBOM.
- 📡 A `security.txt` for private reports and a monitor that checks the live site every hour and its Lighthouse scores every week.
- 🪝 Git hooks and CI checks for formatting, one-line comments, em and en dashes, Conventional Commits and pull request titles.
- 🛠️ A Makefile with a coloured, grouped `make help`: setup that creates `.env` from `.env.example`, the dev server, checks, end-to-end tests, every Docker environment and a sync of the files the three apps share.

[Unreleased]: https://github.com/sacrificed666/weather/compare/v1.1.1...HEAD
[1.1.1]: https://github.com/sacrificed666/weather/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/sacrificed666/weather/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/sacrificed666/weather/releases/tag/v1.0.0
