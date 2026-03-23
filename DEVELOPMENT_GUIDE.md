# 🚀 DevConnect AI - Quick Start Guide

## Prerequisites
- Node.js 16+ 
- Python 3.8+
- Git

## ⚡ Quick Setup (5 minutes)

### Terminal 1: Backend Setup
```bash
# Navigate to backend
cd backend

# Create and activate virtual environment
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux

# Install dependencies
pip install -r requirements.txt

# Run Flask server
python app.py
```
✅ Backend running at `http://localhost:5000`

### Terminal 2: Frontend Setup
```bash
# Navigate to frontend
cd frontend

# Install Node dependencies
npm install

# Start development server
npm run dev
```
✅ Frontend running at `http://localhost:5173`

## 🎯 Test the Application

1. Open `http://localhost:5173` in your browser
2. Click "Sign Up" to create an account
3. Create your first project or prompt
4. Explore the Collaboration Hub and Prompt Hub

## 📁 Key Files to Modify

### Backend
- `backend/app.py` - Main application
- `backend/routes/*.py` - API endpoints
- `backend/models/*.py` - Data models
- `backend/.env` - Configuration

### Frontend
- `frontend/src/pages/*.jsx` - Page components
- `frontend/src/components/*.jsx` - Reusable components
- `frontend/src/api/api.js` - API configuration
- `frontend/src/styles/*.css` - Global styles

## 🔧 Common Issues & Solutions

### CORS Error
**Problem**: "Access to XMLHttpRequest blocked by CORS policy"

**Solution**: 
- Ensure Flask has `flask-cors` installed
- Check backend is running on port 5000
- Verify `FLASK_DEBUG=True` in .env

### Port Already in Use
**Problem**: "Port 5000/5173 already in use"

**Solution**:
```bash
# Find process using port
netstat -ano | findstr :5000  # Windows
lsof -i :5000  # Mac/Linux

# Kill process
taskkill /PID <PID> /F  # Windows
kill -9 <PID>  # Mac/Linux
```

### Module Not Found
**Problem**: "ModuleNotFoundError: No module named..."

**Solution**:
```bash
# Reinstall dependencies
pip install -r requirements.txt
npm install
```

## 📊 Project Structure Quick Reference

```
Backend API Routes:
  GET    /api/projects          → Get all projects
  POST   /api/projects          → Create project
  GET    /api/prompts           → Get all prompts
  POST   /api/prompts           → Create prompt
  PUT    /api/prompts/<id>      → Update prompt (upvote)

Frontend Pages:
  /                 → Home (Dashboard)
  /projects         → Collaboration Hub
  /prompts          → Prompt Hub
  /profile          → User Profile
  /login            → Login
  /signup           → Sign Up
```

## 🎨 Styling Guidelines

- **Colors**: Use CSS variables from `Global.css`
- **Spacing**: Use rem units (base: 16px)
- **Breakpoints**: 
  - Desktop: 1200px+
  - Tablet: 768px-1199px
  - Mobile: <768px

## 🔐 Authentication Flow

```
1. User signup → POST /auth/signup
2. Received JWT token
3. Stored in localStorage
4. Auto-attached to API headers
5. Can make authenticated requests
6. Token validated on backend
```

## 📝 Development Tips

### Hot Reload
- Frontend: Changes auto-reload (Vite)
- Backend: Use `FLASK_DEBUG=True` for auto-reload

### Browser DevTools
- React DevTools extension recommended
- Network tab to debug API calls
- Console for error messages

### Database
- Currently using SQLite (dev)
- Can switch to PostgreSQL/MongoDB for production
- Models in `backend/models/`

## 🚀 Next Steps

1. Implement user authentication fully
2. Add database persistence
3. Connect backend models to routes
4. Add real-time notifications
5. Deploy to production

## 📚 Resources

- [React Documentation](https://react.dev)
- [Flask Documentation](https://flask.palletsprojects.com)
- [Vite Documentation](https://vitejs.dev)
- [Axios Documentation](https://axios-http.com)

## 💡 Pro Tips

1. **Use React DevTools** browser extension for debugging
2. **Check Network tab** when API calls fail
3. **Use `console.log()`** for quick debugging
4. **Restart servers** after changing .env files
5. **Test APIs** with Postman before frontend integration

---

**Happy Coding! 🎉**

For issues, check the main README.md or create a GitHub issue.
