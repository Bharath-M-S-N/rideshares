# **App Name**: GreenPool RideShare

## Core Features:

- User Authentication: Enable user sign-up and authentication using phone number (OTP) or email via Firebase Authentication.
- Driver Registration & Verification: Collect driver details, including license and vehicle documents, and manage verification status in Firestore.
- Passenger Registration: Collect passenger details, including name, contact info and city.
- Ride Booking: Allow users to select pickup and drop locations, choose a time window, and book shared rides.
- Ride Pooling & Driver Assignment: Create and manage shared ride pools in Firestore, assign verified drivers, and display ride status.
- Cost Calculation: Calculate total fare based on distance and time, applying a 30-70 cost sharing model and displaying the fare breakup to users.
- AI Ride Matching: Employ AI to match similar routes and optimize ride grouping, using a 'tool' to incorporate traffic data when it decides it makes sense to do so.
- Sustainability Metrics: Calculate estimated vehicles reduced and fuel saved for each shared ride, generating a Green Credit score for users.
- User and Admin Dashboards: Present various metrics for both users and admin.

## Style Guidelines:

- Primary color: Forest green (#3D84A8), reflecting sustainability and nature.
- Background color: Light, desaturated green (#E0F4F1), providing a calm backdrop.
- Accent color: Muted Yellow (#A8973D), used sparingly for calls to action and important information.
- Font pairing: 'Space Grotesk' for headlines, a proportional sans-serif with a computerized feel; and 'Inter' for body text, a grotesque-style sans-serif with a modern look.
- Use simple, clean icons representing vehicles, locations, and sustainability metrics.
- Design a clean, intuitive layout optimized for easy ride booking and information display.
- Incorporate subtle animations and transitions to enhance user experience during ride booking and status updates.