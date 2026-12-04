# Atmos Weather

Atmos is a responsive weather dashboard for checking current conditions in
selected cities. It is built with React and Vite and gets weather data from the
OpenWeatherMap Current Weather API.

## Features

- View current weather for Kathmandu, Pokhara, Butwal, Biratnagar, and Bhaktapur.
- See the current temperature, condition, feels-like temperature, humidity,
  wind speed, pressure, and visibility.
- Switch between Celsius and Fahrenheit.
- Switch between light and dark themes.
- Change the dashboard's visual atmosphere to match the current weather.
- Use the Home, About, and Contact pages.
- Keep the selected temperature unit and color theme in browser local storage.

## Requirements

- Node.js and npm
- An OpenWeatherMap account and API key

## Setup

Run these commands from the project directory, which is the folder containing
`package.json`:

```sh
npm install
```

Create a file named `.env.local` in that same directory. Add your own
OpenWeatherMap API key:

```env
VITE_OPENWEATHER_API_KEY=your_openweathermap_api_key
```

Replace `your_openweathermap_api_key` with the key from your OpenWeatherMap
account. Do not include angle brackets or extra spaces. Keep the variable name
exactly as shown.

Start the development server:

```sh
npm run dev
```

Open the local address printed in the terminal. If you change `.env.local` while
the server is running, stop the server with `Ctrl+C` and run `npm run dev`
again so Vite reloads the environment variable.

## API key safety

- Never put your real API key in this README, source code, screenshots, or a
  public GitHub commit.
- `.env.local` is excluded from Git. Keep it on your own computer.
- `.env.example` is a safe template; it should not contain a real key.
- Variables beginning with `VITE_` are included in browser-side code. This
  means visitors can inspect the key when the app is deployed. Do not treat a
  Vite environment variable as a private secret. For a public production app,
  route API requests through a server instead of exposing a private key in the
  browser.

## Troubleshooting

### “Weather API key is missing”

Check that `.env.local` is in the project directory beside `package.json` and
contains this exact variable name:

```env
VITE_OPENWEATHER_API_KEY=your_openweathermap_api_key
```

Save the file, restart the development server, and refresh the page.

### “Invalid API key” (401)

The request reached OpenWeatherMap, but the key it received was not accepted.

1. Copy the key from the **API keys** section of your OpenWeatherMap account.
2. Replace the value in `.env.local`; do not share the key publicly.
3. Restart the Vite development server.
4. If the key was just created, allow time for it to activate. OpenWeatherMap
   says activation can take up to two hours.

If the API key test works but the app still reports 401, make sure the tested key
is the same one saved in `.env.local`, then restart the server again.

### Other request errors

The dashboard displays the error message returned by OpenWeatherMap when
available. Check your internet connection and confirm that the selected city
name and API key are valid.

## Pages

| Route | Description |
| --- | --- |
| `/` | Weather dashboard with city selection, conditions, units, and theme controls. |
| `/about` | Overview of Atmos and its weather features. |
| `/contact` | Contact form that prepares an email in your default email app. |

The Contact page currently uses `contact@example.com` as a placeholder
recipient. Replace it with a real address in `src/contact.jsx` before
publishing. The form opens an email app; it does not send messages to a server.
Unknown routes redirect to the Home page.

## Weather data and display

The dashboard requests current conditions from OpenWeatherMap's
`/data/2.5/weather` endpoint. It sends the selected city and unit system with
each request. The visual weather theme is derived from the returned conditions;
the interface does not provide a multi-day forecast.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server. |
| `npm run build` | Create the production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint. |

## Project structure

```text
src/
  App.jsx                 Routes for Home, About, and Contact
  home.jsx                Weather dashboard and API request
  about.jsx               About page
  contact.jsx             Email-preparation form
  navbar.jsx              Shared navigation
  WeatherAtmosphere.jsx   Weather-themed visual background
  weatherTheme.js         Weather condition and intensity mapping
  App.css                 App and page styles
  index.css               Global styles
```
