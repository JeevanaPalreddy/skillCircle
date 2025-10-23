# Skill Circle - Service Marketplace

**Share skills build future**

A modern service marketplace platform built with React that connects skilled professionals with customers who need their services.

## Features

- **User Authentication**: Secure login and registration system
- **Service Listings**: Browse and search for services by category and price
- **Booking System**: Easy service booking with date/time selection
- **User Dashboards**: Separate dashboards for customers and service providers
- **Responsive Design**: Mobile-first design that works on all devices
- **Custom CSS**: Beautiful cream and orange theme without external dependencies

## Tech Stack

- **Frontend**: React 18 with React Router
- **State Management**: React Context API
- **Styling**: Custom CSS with cream and orange theme
- **HTTP Client**: Axios for API communication
- **Authentication**: JWT token-based authentication

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) to view the application

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.js       # Navigation component
│   ├── ServiceCard.js  # Service display card
│   ├── LoginForm.js    # Login form component
│   └── ...
├── pages/              # Main application pages
│   ├── HomePage.js     # Landing page
│   ├── LoginPage.js    # Authentication pages
│   └── ...
├── context/            # React Context for state management
├── services/           # API integration
├── utils/              # Utility functions
└── hooks/              # Custom React hooks
```

## Color Theme

The application uses a beautiful cream and orange color scheme:
- **Primary Orange**: #ea580c
- **Dark Orange**: #c2410c  
- **Cream Background**: #fef7ed
- **Text Color**: #7c2d12

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.