# SevaSetu Frontend

A modern, responsive Angular application designed to assist with seva (service) activities. This application provides tools for quiz report generation and (future) prasadam courier sticker generation.

## 🚀 Features

### Current Features
- **Modern UI/UX Design**: Clean, professional interface with smooth animations
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Quiz Report Generation**: 
  - Form with required fields (Quiz Date, Quiz Code, Quiz Name, Total Marks)
  - Optional admin exclusion field
  - Integrated API call to backend service
  - Automatic ZIP file download of generated reports

### Upcoming Features
- **Prasadam Courier Bulk Sticker Generation**: Coming soon!

## 🛠️ Technology Stack

- **Framework**: Angular 20
- **Styling**: SCSS with custom design system
- **Forms**: Reactive Forms with validation
- **HTTP Client**: Angular HttpClient for API communication
- **Icons**: Custom SVG icons
- **Fonts**: Inter font family for modern typography

## 📋 Prerequisites

Before running this application, make sure you have the following installed:
- Node.js (v18 or higher)
- npm (v8 or higher)
- Angular CLI (v20 or higher)

## 🚀 Getting Started

### Installation

1. **Navigate to the project directory**
   ```bash
   cd "d:\My Projects\SevaSetu-Frontend"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   ng serve
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200/`

### Backend Setup

For full functionality, ensure the quiz report generation backend is running:
- Backend API should be available at `http://localhost:8081/api/quiz-reports/generate`
- This endpoint should accept POST requests and return ZIP files

## 🏗️ Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── home/              # Home page with service cards
│   │   └── quiz-form/         # Quiz report generation form
│   ├── shared/
│   │   └── navbar/            # Navigation component
│   ├── app.config.ts          # App configuration
│   ├── app.routes.ts          # Routing configuration
│   └── app.*                  # Main app component
├── assets/
│   └── logo.svg               # Application logo
├── styles.scss                # Global styles
└── index.html                 # Main HTML file
```

## 🎨 Design Features

### Color Scheme
- **Primary Blue**: #2563eb (SevaSetu brand color)
- **Deep Blue**: #1e3a8a (for headings)
- **Light Background**: Gradient from #f8fafc to #e2e8f0
- **White**: Clean card backgrounds with subtle shadows

### Typography
- **Font Family**: Inter (Google Fonts)
- **Greeting**: 2.5rem, deep blue, medium weight
- **Subtitle**: 1.5rem, blue, medium weight
- **Body Text**: Clean, readable sizing with proper line heights

### Components
- **Navbar**: Fixed position with white background and subtle shadow
- **Service Cards**: Hover effects, gradient buttons, modern shadows
- **Form**: Clean inputs with validation, loading states, error handling

## 🔧 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run unit tests
- `npm run lint` - Run linting

## 🌐 API Integration

The application integrates with a backend service for quiz report generation:

**Endpoint**: `POST http://localhost:8081/api/quiz-reports/generate`

**Request Body**:
```json
{
  "quizDate": "2025-11-26",
  "quizCode": "Q001",
  "quizName": "Sample Quiz",
  "totalMarks": "100",
  "ignoreAdmin": "admin@example.com" // optional
}
```

**Response**: ZIP file download containing the generated report

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full-width layouts with optimal spacing
- **Tablet**: Adapted grid layouts and touch-friendly controls
- **Mobile**: Single-column layouts with optimized typography

## 🚀 Future Enhancements

1. **Prasadam Courier Module**: Bulk sticker generation functionality
2. **User Authentication**: Login/signup system
3. **Report History**: View and download previous reports
4. **Dashboard**: Analytics and usage statistics
5. **Theme Customization**: Dark mode and custom color schemes

## 🤝 Contributing

This is a specialized application for seva activities. For contributions or suggestions, please ensure they align with the spiritual and service-oriented nature of the platform.

## 📄 License

This project is created for seva purposes and spiritual service activities.

## 🙏 Acknowledgments

- Built with devotion for facilitating seva activities
- Inspired by the principles of selfless service (seva)
- "Hare Krishna" - may this application serve the community well

---

**Note**: Ensure your backend service is running at `http://localhost:8081` for full functionality of the quiz report generation feature.