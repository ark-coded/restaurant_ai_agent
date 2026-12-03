# Restaurant AI Agent - Frontend + FastAPI Backend

This is a complete restaurant AI management system with a FastAPI backend and React frontend that can be deployed to Vercel.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd restaurant
pip install -r requirements.txt
```

### 2. Set Up Environment Variables

Create a `.env` file in the restaurant directory:

```env
GROQ_API_KEY=your_groq_api_key
```

### 3. Run the FastAPI Backend

```bash
cd fastapi_backend
uvicorn main:app --reload --port 8000
```

### 4. Run the Frontend

```bash
cd ../frontend
npm install
npm run dev
```

### 5. Access the Application

Open your browser and go to:
- Frontend: http://localhost:3000
- Health Check: http://localhost:8000/health

## 📱 Features

- **AI-powered restaurant assistant** that takes natural language orders
- **Vegetarian menu** with detailed descriptions and stock management
- **Real-time order tracking** with itemized summary
- **Responsive design** with glass-morphism UI elements
- **Error handling** with retry mechanisms for all steps

## 🌐 Deployment to Vercel

This project is configured for deployment on Vercel with:

1. **Frontend**: React app built with Vite (served from `/frontend`)
2. **Backend**: FastAPI app (Python) running on port 8000
3. **Environment**: Uses `GROQ_API_KEY` from Vercel environment variables

### Deployment Steps:

1. Push your code to a Git repository (GitHub, GitLab, etc.)
2. Import the repository to Vercel
3. Set the environment variable `GROQ_API_KEY` in Vercel settings
4. Vercel will automatically:
   - Install frontend dependencies
   - Build the React app
   - Run the Python backend
   - Configure routes properly

## 🧪 Testing

To run the automated tests:

```bash
cd restaurant
python test_agent.py
```

## 📂 Project Structure

```
restaurant/
├── fastapi_backend/     # FastAPI backend
│   └── main.py          # Main application
├── frontend/            # React frontend
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       └── components/
│           ├── ui/
│           │   ├── GlassPanel.jsx
│           │   ├── ChatBubble.jsx
│           │   ├── BtnPrimary.jsx
│           │   ├── BtnSecondary.jsx
│           │   ├── InputField.jsx
│           │   ├── MenuGrid.jsx
│           │   ├── OrderSummary.jsx
│           │   └── EmptyState.jsx
│       └── index.html
├── vercel.json          # Vercel configuration
└── README.md
```

## 🛠️ Customization

- **Menu**: Modify `menu.json` to add/remove items, categories, or prices
- **Colors**: Customize in `tailwind.config.js`
- **Routes**: Adjust in `vercel.json` for different deployment needs
- **API Endpoints**: All API routes are under `/api/` in FastAPI

## 📞 Support

For questions or support, please contact the project maintainer.