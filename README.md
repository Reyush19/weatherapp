# Atmos Weather

Atmos is a responsive weather dashboard that displays current conditions for selected cities.

## Features

- View current temperature, conditions, and weather details for Kathmandu, Pokhara, Butwal, Biratnagar, and Bhaktapur.
- Switch between Celsius and Fahrenheit.
- Toggle light and dark themes.
- Navigate between the weather dashboard and the About page using the shared navigation bar.
- Weather data is provided by the OpenWeatherMap current weather API.

## Getting started

### Requirements

- Node.js and npm
- A valid OpenWeatherMap API key

### Install and run

```sh
npm install
```

Create a `.env.local` file in the project root and add your API key:

```env
VITE_OPENWEATHER_API_KEY=your_openweathermap_api_key
```

Then start the development server:

```sh
npm run dev
```

`.env.local` is ignored by Git. Do not commit your API key. If the key is not configured, the dashboard displays an error instead of requesting weather data.

Vite prints the local development URL in the terminal.

## Available scripts

```sh
npm run dev      # Start the development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Navigation

The navigation bar is available on both pages:

- **Home** (`/`) — current weather dashboard.
- **About** (`/about`) — what Atmos offers, the weather details it displays, and its theme and unit options.
- **Contact** (`/contact`) — prepare a message in your default email app. The recipient is the `contact@example.com` placeholder; replace it in `src/contact.jsx` before publishing.
