# FleetLink - Logistics Vehicle Booking System

A full-stack MERN application for managing and booking logistics vehicles for B2B clients. Built with Node.js, Express, MongoDB, React, and TypeScript.

## 🚀 Features

### Backend

- **Vehicle Management**: Add vehicles with capacity and specifications
- **Availability Search**: Real-time availability checking with conflict detection
- **Smart Booking**: Prevent overlapping bookings with time-based validation
- **RESTful APIs**: Well-structured API endpoints with proper error handling
- **Data Validation**: Comprehensive input validation using Joi
- **Unit Testing**: Extensive test coverage with Jest and Supertest

### Frontend

- **Modern UI**: Clean, responsive React interface with TypeScript
- **Vehicle Search**: Real-time search with filtering capabilities
- **Instant Booking**: One-click booking with immediate feedback
- **Form Validation**: Client-side validation with react-hook-form
- **Toast Notifications**: User-friendly success/error messages
- **Responsive Design**: Mobile-first design approach

## 🛠 Technology Stack

### Backend

- **Runtime**: Node.js 20+
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Language**: TypeScript
- **Validation**: Joi
- **Testing**: Jest, Supertest, MongoDB Memory Server
- **Security**: Helmet, CORS
- **Logging**: Morgan

### Frontend

- **Framework**: React 18+
- **Language**: TypeScript
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Form Handling**: React Hook Form
- **Notifications**: React Hot Toast
- **Styling**: Tailwind-inspired CSS

### DevOps

- **Containerization**: Docker & Docker Compose
- **Development**: Hot reload for both frontend and backend
- **Environment**: Multi-stage Docker builds

## 📋 Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose (for containerized setup)
- MongoDB (if running locally)

## 🚀 Quick Start

### Option 1: Docker (Recommended)

- Start your desktop's docker
- Run the command (docker-compose up --build)
- now you can visit the vite app running on localhost:5173 and server at localhost:8080
- To Run the Test Cases just run the command (npm run test)

### Option 2

- Open Folder api add a file name .env and write environment variables, below is the example
  PORT=8080
  MONGO_URI=mongodb://127.0.0.1:27017/fleetlink
  NODE_ENV=development
  JWT_SECRET=your-jwt-secret-here
- Same For web Open web folder create a .env file and write environment variables, below is the exaple of web .env
  VITE_API_BASE=http://localhost:8080
- Now just open the root terminal of our project and run the following command - npm run install:all - npm run dev
- Now you can see the vite app running at localhost:5173 and server at localhost:8080
- For testing run the command (npm run test)
