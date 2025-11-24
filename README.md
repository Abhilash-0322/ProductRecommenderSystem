# AI Product Recommendation System

A modern React-based product recommendation system powered by Groq AI. This application provides intelligent product suggestions based on user preferences using natural language processing.

## Features

- **AI-Powered Recommendations**: Uses Groq's LLaMA 3.1 model for intelligent product matching
- **Natural Language Search**: Simply describe what you're looking for (e.g., "I want a phone under $500")
- **Beautiful UI**: Professional design using Tailwind CSS with responsive layout
- **Real-time Filtering**: Instant visual feedback with AI-recommended products highlighted
- **20+ Products**: Pre-loaded catalog with smartphones, laptops, headphones, and more

## Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- A Groq API key ([Get one here](https://console.groq.com))

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd product-recommendation
   ```

2. **Create a .env file and add your Groq API key**
   ```bash
   echo 'VITE_GROQ_API_KEY="your_api_key_here"' > .env
   ```
   
   Or manually create a `.env` file in the project root with:
   ```
   VITE_GROQ_API_KEY="your_api_key_here"
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - The app will open at `http://localhost:5173`

### Getting Your Groq API Key

1. Visit [console.groq.com](https://console.groq.com)
2. Sign up or log in to your account
3. Navigate to the **API Keys** section
4. Click **Create API Key**
5. Copy the generated key
6. Add it to your `.env` file as shown above

## How to Use

1. **Configure your API key** in the `.env` file (see installation steps above)
2. **Start the development server** with `npm run dev`
3. **Type your search query** in natural language:
   - "Budget phone under $300"
   - "Best headphones for music"
   - "Laptop for students under $800"
   - "Smartwatch with fitness tracking"
3. **Click "Get Recommendations"** or press Enter
4. **View AI-recommended products** highlighted with a blue border and "AI Recommended" badge
5. **Browse all products** with recommended ones shown first

## Project Structure

```
product-recommendation/
├── src/
│   ├── components/
│   │   ├── ErrorMessage.jsx      # Error display component
│   │   ├── LoadingSpinner.jsx    # Loading state indicator
│   │   ├── ProductCard.jsx       # Individual product card
│   │   ├── ProductList.jsx       # Product grid layout
│   │   └── SearchBar.jsx         # Search input component
│   ├── data/
│   │   └── products.js           # Product catalog data
│   ├── services/
│   │   └── groqService.js        # Groq API integration
│   ├── App.jsx                   # Main application component
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Tailwind CSS imports
├── public/                       # Static assets
├── index.html                    # HTML template
├── package.json                  # Dependencies
├── postcss.config.js             # PostCSS configuration
├── vite.config.js                # Vite configuration
└── README.md                     # This file
```

## Technology Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **AI Engine**: Groq (LLaMA 3.1)
- **State Management**: React Hooks (useState)
- **API Communication**: Fetch API

## Component Architecture

### Core Components

1. **App.jsx** - Main application logic and state management
2. **SearchBar** - User input and search submission
3. **ProductList** - Grid display of products
4. **ProductCard** - Individual product presentation
5. **LoadingSpinner** - Loading state feedback
6. **ErrorMessage** - Error display with dismissal

### Data Flow

```
User Input → SearchBar → App (State Management)
                          ↓
                    Groq API Service
                          ↓
                    Product Filtering
                          ↓
                ProductList → ProductCard
```

## Configuration

### Tailwind CSS

The project uses Tailwind CSS v4 with PostCSS configuration.

### Groq API Settings

- **Model**: llama-3.1-8b-instant
- **Temperature**: 0.1
- **Max Tokens**: 100
- **Response Format**: JSON array of product IDs

## Key Features Implementation

### AI Recommendation Logic

1. User enters natural language query
2. Query is sent to Groq with product catalog
3. AI analyzes and returns matching product IDs
4. Frontend filters and highlights recommended products
5. Recommended products are displayed first in the list

### Error Handling

- Invalid API key validation
- Network error handling
- Empty results feedback
- Graceful fallback to full product list

### UX Enhancements

- Loading spinners during API calls
- Error messages with dismiss option
- Quick search examples
- Visual highlighting of recommended products
- Responsive design for all screen sizes

## Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory, ready for deployment.

## Deployment

This project can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

**Environment Variable**: Store your Groq API key securely using environment variables in production.

## Security Notes

- API keys should be stored in `.env` file (never commit to version control)
- The `.env` file is included in `.gitignore`
- For production, use environment variables on your hosting platform
- The app communicates directly with Groq API

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers supported

## Troubleshooting

### API Key Issues
- Ensure you're using a valid Groq API key
- Check your API key hasn't expired
- Verify you have remaining API credits

### Build Issues
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf node_modules/.vite`

### CSS Not Loading
- Ensure Tailwind is properly configured
- Check that `postcss.config.js` exists
- Verify `@import "tailwindcss";` is in `index.css`
