# Booking System - Airbnb Clone

A modern, full-featured Airbnb-style booking system built with Next.js 14, React, TypeScript, and Tailwind CSS.

## Features

### Authentication
- Email/password login with NextAuth.js
- Role-based access control (Guest, Host, Admin)
- Protected routes with middleware
- Demo accounts for easy testing

### Guest Features
- Browse properties with search and filters
- View property details with photo gallery
- Select dates and guests
- Book properties with payment method selection
- Manage bookings (view, cancel)
- Dashboard with booking statistics

### Host Features
- List properties with images, amenities, pricing
- Manage property availability
- View bookings and earnings
- Dashboard with property and earnings statistics

### Admin Features
- User management
- Property oversight
- System statistics and reports

### Payment (Demo)
- Mock payment flow with multiple options:
  - GCash
  - PayPal
  - Maya
  - Credit Card
  - Over the Counter

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Authentication**: NextAuth.js
- **Date Picker**: react-day-picker
- **Icons**: Lucide React

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/             # Auth routes (login, register)
│   ├── admin/              # Admin dashboard
│   ├── booking/            # Booking flow
│   ├── guest/              # Guest dashboard
│   ├── host/               # Host dashboard
│   ├── properties/         # Property listing & details
│   └── api/auth/           # NextAuth API route
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── auth/               # Auth components
│   ├── booking/            # Booking components
│   ├── host/               # Host-specific components
│   ├── layout/             # Layout components (navbar, footer)
│   ├── payment/            # Payment components
│   └── property/           # Property components
├── lib/
│   ├── data/               # Mock data layer
│   │   ├── types.ts        # TypeScript types
│   │   └── mock-db.ts      # Mock database
│   ├── auth.ts             # NextAuth configuration
│   └── utils.ts            # Utility functions
├── hooks/                  # Custom React hooks
├── types/                  # Global type definitions
└── middleware.ts           # Route protection
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd booking-system
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (optional for demo):
Create a `.env.local` file:
```env
NEXTAUTH_SECRET=your-secret-key-here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Demo Accounts

Use these accounts to test different roles:

| Email | Password | Role |
|-------|----------|------|
| admin@bookingsystem.com | admin | Admin |
| maria@example.com | password | Host |
| john@example.com | password | Host |
| anna@example.com | password | Guest |
| carlos@example.com | password | Guest |

You can also click the demo account buttons on the login page.

## Available Pages

### Public
- `/` - Homepage with featured properties
- `/properties` - Property listing
- `/properties/[id]` - Property detail page
- `/login` - Sign in
- `/register` - Sign up

### Guest (requires login)
- `/guest/dashboard` - Guest dashboard
- `/guest/bookings` - My bookings

### Host (requires host role)
- `/host/dashboard` - Host dashboard
- `/host/properties` - My properties
- `/host/properties/new` - Add new property
- `/host/bookings` - Bookings for host properties

### Admin (requires admin role)
- `/admin/dashboard` - Admin dashboard
- `/admin/users` - User management
- `/admin/properties` - All properties

### Booking Flow
- `/booking/confirm` - Confirm booking with payment
- `/booking/success` - Booking confirmation

## Data Architecture

The project uses a mock data layer designed for easy migration to a real database:

- **Users**: Stored in `src/lib/data/mock-db.ts`
- **Properties**: With availability calendar and amenities
- **Bookings**: With status tracking and payment info

To migrate to a real database:
1. Install Prisma or your preferred ORM
2. Copy the TypeScript interfaces to your schema
3. Replace mock functions with database queries
4. Keep the same component interfaces

## Building for Production

```bash
npm run build
```

The build output will be in the `.next` folder.

## Future Enhancements

- Real database integration (Prisma + PostgreSQL/MySQL)
- Google Maps integration
- Reviews and ratings system
- Wishlist functionality
- Real-time messaging
- Email notifications
- Admin analytics dashboard

## License

MIT
