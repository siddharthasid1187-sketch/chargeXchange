# ChargeXchange Frontend

This is the frontend user interface for the **ChargeXchange** system. It provides a complete web platform for Electric Vehicle setup, charge booking, wallet connection, and analytics, specifically catering to two distinct roles:
1. **EV Users** - People looking to charge their electric vehicles.
2. **Charger Owners** - Individuals who operate and lease out their EV charging stations.

The original design implementation is maintained and adapted from the [Figma design file](https://www.figma.com/design/m8RDMDqs7PPpiJTK68H3eK/ChargeXchange-System). 

## Features
* **Role-based Authentication** - Separate registration flows for EV Users and Owners. Connects directly to the backend API (`http://localhost:8000`).
* **Wallet Connection** - Optional native integration with MetaMask extensions for blockchain wallet extraction.
* **Booking & Payments** - Seamless interface for booking spots and confirming payments.
* **Real-time Theming** - Interactive dashboards loaded with dark/light themes, animations, and intuitive responsive patterns.

## Technologies Used
* **Vite & React** - Lightning fast UI development environment and framework.
* **TypeScript** - Strongly typed components.
* **Tailwind CSS & Radix UI** - Utility-first styling with accessible Headless UI primitives.
* **Lucide React** - Crisp and beautiful SVG icon sets. 

## Setup Instructions

### 1. Install Dependencies
Run the following inside the `frontend` directory:
```bash
npm install
```

### 2. Start the Application
To run the server in development mode, execute:
```bash
npm run dev
```
Navigate to your local development URL (e.g. `http://localhost:5173/`). Ensure the backend Node.js application is simultaneously running to support Authentication features.

## Build Instructions
To compile the frontend project into production-ready static files:
```bash
npm run build
```