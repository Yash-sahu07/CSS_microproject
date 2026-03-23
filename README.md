# DevConnect AI - Modern Collaborative Development Platform

A full-stack web application where developers can collaborate on projects and share AI prompts to code faster together.

## 🎯 Project Overview

**DevConnect AI** combines two powerful concepts:

1. **Collaboration Hub** - Post projects, find teammates, and build together
2. **Prompt Hub** - Discover and share AI prompts for coding

### Key Features

✨ **Collaboration Hub**
- Post project ideas with tech stack requirements
- Browse active projects and join teams
- Filter projects by technology
- Developer profiles and connections

✨ **Prompt Hub**
- Share useful AI coding prompts
- Browse and search prompts by category
- Upvote and save favorite prompts
- Copy prompts with one click
- Category-based filtering

✨ **User Management**
- Secure authentication with JWT
- User profiles with skills
- Save favorite prompts
- Track joined projects

## 📁 Project Structure

```
devconnect-ai/
├── backend/                 # Flask REST API
│   ├── app.py              # Main application file
│   ├── config/
│   │   └── db.py           # Database configuration
│   ├── routes/
│   │   ├── projects.py     # Project endpoints
│   │   └── prompts.py      # Prompt endpoints
│   ├── models/
│   │   ├── project_model.py # Project data model
│   │   └── prompt_model.py  # Prompt data model
│   ├── .env                # Environment variables
│   └── requirements.txt     # Python dependencies
│
└── frontend/               # React + Vite Application
    ├── src/
    │   ├── api/
    │   │   └── api.js      # Axios API client
    │   ├── pages/
    │   │   ├── Home.jsx    # Dashboard/Heroes
    │   │   ├── Projects.jsx # Collaboration Hub
    │   │   ├── Prompts.jsx # Prompt Hub
    │   │   ├── Login.jsx   # Authentication
    │   │   ├── Signup.jsx  # Registration
    │   │   └── Profile.jsx # User profile
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── ProjectCard.jsx
    │   │   ├── PromptCard.jsx
    │   │   ├── ProjectForm.jsx
    │   │   ├── PromptForm.jsx
    │   │   └── SearchBar.jsx
    │   ├── styles/
    │   │   ├── Global.css
    │   │   ├── Navbar.css
    │   │   ├── Home.css
    │   │   ├── Projects.css
    │   │   ├── Prompts.css
    │   │   ├── ProjectCard.css
    │   │   ├── PromptCard.css
    │   │   ├── Form.css
    │   │   ├── Auth.css
    │   │   ├── Profile.css
    │   │   └── SearchBar.css
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    └── vite.config.js
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 16+ and **npm**
- **Python** 3.8+
- **Git**

### Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/devconnect-ai.git
cd devconnect-ai
```

#### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env  # Update with your settings

# Run the server
python app.py
```

Backend will run on `http://localhost:5000`

#### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file (if needed)
echo "VITE_API_URL=http://localhost:5000/api" > .env

# Run development server
npm run dev
```

Frontend will run on `http://localhost:5173`

## 🎨 Modern Design Features

- **Gradient-based UI** with purple and pink themes
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Smooth Animations** - Slide-up transitions and hover effects
- **Dark Mode Ready** - CSS variables for easy theming
- **Accessibility** - WCAG compliant color contrasts
- **Card-based Layout** - Clean, modern card design pattern

## 🛠 Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool & dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Modern styling with variables & gradients

### Backend
- **Flask** - Web framework
- **Flask-SQLAlchemy** - ORM
- **Flask-CORS** - CORS handling
- **Flask-Bcrypt** - Password hashing
- **PyJWT** - JWT authentication
- **MongoDB** (optional) - NoSQL database

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for secure authentication:

- Tokens stored in `localStorage`
- Auto-attached to API headers via Axios interceptor
- Token-based access control for protected endpoints

## 📡 API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get specific project
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Prompts
- `GET /api/prompts` - Get all prompts
- `GET /api/prompts/:id` - Get specific prompt
- `POST /api/prompts` - Create new prompt
- `PUT /api/prompts/:id` - Update prompt
- `DELETE /api/prompts/:id` - Delete prompt

## 🎯 React Concepts Covered

✅ **React Hooks**
- `useState` - State management
- `useEffect` - Side effects & data fetching
- `useNavigate` - Programmatic navigation

✅ **Form Handling**
- Controlled components
- Form validation
- Error handling

✅ **List Rendering**
- Dynamic lists with `.map()`
- Key prop for efficient rendering
- Filtered/sorted lists

✅ **Routing**
- Multi-page SPA with React Router
- Route parameters
- Navigation links

✅ **HTTP Requests**
- Axios for API calls
- Error handling
- Loading states

✅ **CSS Styling**
- CSS modules approach
- Global CSS variables
- Responsive design

## 📝 Features Breakdown

### Home Page
- Hero section with CTA buttons
- Statistics
- Featured projects showcase
- Popular prompts preview
- Call-to-action section

### Projects Page (Collaboration Hub)
- Browse all projects
- Post new project with form
- Filter by tech stack
- Search functionality
- Project cards with details

### Prompts Page (Prompt Hub)
- Browse all prompts
- Add new prompt with form
- Category filtering
- Search functionality
- Upvote and save prompts
- Copy prompt to clipboard

### Authentication
- Modern login form
- Sign-up with validation
- Password confirmation
- Error messages

### Profile
- User profile display
- Skills display
- Saved prompts section
- Joined projects section

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
```
FLASK_ENV=development
FLASK_DEBUG=True
DATABASE_URL=sqlite:///devconnect.db
JWT_SECRET=your_secret_key_here
```

**Frontend (.env)**
```
VITE_API_URL=http://localhost:5000/api
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px

## 🎨 Color Scheme

- **Primary**: #667eea (Purple)
- **Secondary**: #764ba2 (Deep Purple)
- **Accent**: #f5576c (Red/Pink)
- **Background**: #f8f9fa (Light Gray)
- **Text**: #1a1a2e (Dark)

## 🚀 Deployment

### Frontend (Vercel)
```bash
npm run build
# Deploy the `dist` folder to Vercel
```

### Backend (Heroku)
```bash
# Add Procfile for Heroku
echo "web: gunicorn app:app" > Procfile

# Deploy to Heroku
git push heroku main
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Created as a full-stack web development project demonstrating modern web technologies and best practices.

## 🙏 Acknowledgments

- React Documentation
- Flask Documentation
- Vite Documentation
- Community contributors

## 📞 Support

For support, email support@devconnect.ai or open an issue in the repository.

---

**Happy Coding! 🎉** Build amazing projects together with DevConnect AI.
