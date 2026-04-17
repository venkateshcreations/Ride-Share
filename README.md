# RideShare+

A modern ridesharing platform built with Next.js, React, and Tailwind CSS that connects travelers to share rides, split costs, and travel smarter across California and beyond.

## Features

### Core Functionality
- **Ride Search** - Find available rides by origin, destination, date, and number of seats
- **Offer a Ride** - Drivers can list their available seats for other travelers
- **User Authentication** - Login and registration system
- **Booking Management** - Track and manage your rides
- **Real-time Chat** - In-app messaging between drivers and passengers

### User Experience
- **Dark/Light Mode** - Theme switching with system preference detection
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Interactive UI** - Smooth animations and transitions
- **SOS Emergency Button** - Quick access to emergency assistance

### Pages
| Route | Description |
|-------|-------------|
| `/` | Landing page with hero, features, how it works, testimonials |
| `/search` | Search and filter available rides |
| `/offer` | Post a new ride offer |
| `/dashboard` | User dashboard with rides and bookings |
| `/chat` | Messaging interface |
| `/saved` | Saved/favorited rides |
| `/settings` | User preferences and account settings |
| `/login` | Authentication page |
| `/about`, `/blog`, `/careers`, `/contact` | Informational pages |
| `/safety`, `/terms`, `/privacy`, `/cookies` | Legal and safety information |

## Tech Stack

- **Framework**: Next.js 16
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4 with custom theme
- **Icons**: Lucide React
- **Language**: TypeScript

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd rideshare-plus

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── page.tsx        # Landing page
│   ├── search/         # Ride search
│   ├── offer/          # Offer a ride
│   ├── dashboard/     # User dashboard
│   └── ...            # Other routes
├── components/
│   ├── landing/       # Landing page components
│   ├── layout/        # Navbar, Footer, etc.
│   ├── search/        # Search-related components
│   ├── ui/            # Reusable UI components
│   └── offer/         # Offer form components
└── lib/
    ├── data/          # Static data (rides, drivers)
    ├── AuthContext.tsx
    ├── BookingContext.tsx
    ├── PlacesContext.tsx
    └── ThemeContext.tsx
```

## Design System

### Color Palette (Dark Mode Default)
- Primary: `#6366F1` (Indigo)
- Secondary: `#10B981` (Emerald)
- Accent: `#F59E0B` (Amber)
- Background: `#0a0a0f`
- Surface: `#13131f`

### UI Components
- Button, Input, Card, Badge, Avatar
- Modal, Toast, Notifications
- Chat Widget, SOS Button
- Ride Card, Fare Calculator, Trip Calendar

## Data Model

### Driver
- id, name, avatar, rating, ridesCount, verified, vehicle, licensePlate

### Ride
- id, driver, from, to, date, time, duration, price, seats, vehicle, status, amenities

### Supported Cities
San Francisco, Los Angeles, San Jose, San Diego, Oakland, Berkeley, Sacramento, Palo Alto, Mountain View, Fresno, Las Vegas, Phoenix, Seattle, Portland, Denver

## License

MIT