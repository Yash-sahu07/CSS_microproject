# 📂 File Structure & Components Reference

## 🎯 Quick Navigation

### Root Documentation Files
- **README.md** - Complete project documentation
- **DEVELOPMENT_GUIDE.md** - Quick setup instructions
- **IMPLEMENTATION_SUMMARY.md** - What was built
- **TROUBLESHOOTING.md** - Common issues & solutions
- **FILE_REFERENCE.md** - This file

---

## Frontend Structure

### `/frontend/src/pages/` - Page Components

| File | Purpose | Features |
|------|---------|----------|
| **Home.jsx** | Dashboard | Hero, Stats, Featured Projects/Prompts, CTA |
| **Projects.jsx** | Collaboration Hub | Project list, create form, search, filter by tech |
| **Prompts.jsx** | Prompt Hub | Prompt list, add form, categories, search |
| **Login.jsx** | Authentication | Email/password form, error handling, navigation |
| **Signup.jsx** | Registration | Form with validation, password confirmation |
| **Profile.jsx** | User Profile | User info, saved prompts, joined projects |

### `/frontend/src/components/` - Reusable Components

| File | Purpose | Props |
|------|---------|-------|
| **Navbar.jsx** | Navigation Bar | `isAuthenticated`, `handleLogout` |
| **ProjectCard.jsx** | Project Display | `project` |
| **PromptCard.jsx** | Prompt Display | `prompt`, `onPromptAdded` |
| **ProjectForm.jsx** | Create Project | `onProjectAdded` |
| **PromptForm.jsx** | Create Prompt | `onPromptAdded` |
| **SearchBar.jsx** | Search Input | `value`, `onChange`, `placeholder` |
| **CommentBox.jsx** | Comments | `promptId` |

### `/frontend/src/styles/` - CSS Modules

| File | Covers |
|------|--------|
| **Global.css** | CSS variables, buttons, typography, utilities |
| **Navbar.css** | Navigation styling, mobile menu |
| **Home.css** | Hero, stats, featured sections |
| **Projects.css** | Projects page layout |
| **Prompts.css** | Prompts page layout |
| **ProjectCard.css** | Card styling & animations |
| **PromptCard.css** | Prompt card styling |
| **Form.css** | Form elements, validation states |
| **Auth.css** | Login/signup page styling |
| **SearchBar.css** | Search bar styling |
| **Profile.css** | Profile page styling |

### `/frontend/src/api/`

| File | Purpose |
|------|---------|
| **api.js** | Axios setup, JWT interceptor, endpoints |

### Frontend Root Files

| File | Purpose |
|------|---------|
| **App.jsx** | Main app component, routing |
| **main.jsx** | React entry point |
| **index.css** | Global CSS imports |
| **index.html** | HTML template |
| **package.json** | Dependencies, scripts |
| **vite.config.js** | Build configuration, proxy settings |

---

## Backend Structure

### `/backend/`

| File | Purpose |
|------|---------|
| **app.py** | Main Flask application |
| **requirements.txt** | Python dependencies |
| **.env** | Environment variables |

### `/backend/config/`

| File | Purpose |
|------|---------|
| **db.py** | Database initialization & config |

### `/backend/routes/`

| File | Purpose | Endpoints |
|------|---------|-----------|
| **projects.py** | Project API routes | GET, POST, PUT, DELETE /projects |
| **prompts.py** | Prompt API routes | GET, POST, PUT, DELETE /prompts |

### `/backend/models/`

| File | Purpose | Fields |
|------|---------|--------|
| **project_model.py** | Project data model | id, name, description, timestamps |
| **prompt_model.py** | Prompt data model | id, title, content, project_id, timestamps |

---

## Component API Reference

### ProjectCard.jsx
```jsx
<ProjectCard project={projectObj} />
// projectObj: { id, name, description, created_at }
```

### PromptCard.jsx
```jsx
<PromptCard 
  prompt={promptObj} 
  onPromptAdded={callback}
/>
// promptObj: { id, title, content, created_at, upvotes }
```

### ProjectForm.jsx
```jsx
<ProjectForm onProjectAdded={callback} />
// Callback fires after successful creation
```

### PromptForm.jsx
```jsx
<PromptForm onPromptAdded={callback} />
// Callback fires after successful creation
```

### SearchBar.jsx
```jsx
<SearchBar 
  value={searchTerm}
  onChange={handleSearch}
  placeholder="Search..."
/>
```

---

## API Endpoints Reference

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration

### Projects (Collaboration Hub)
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get specific project
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Prompts (Prompt Hub)
- `GET /api/prompts` - Get all prompts
- `GET /api/prompts/:id` - Get specific prompt
- `POST /api/prompts` - Create new prompt
- `PUT /api/prompts/:id` - Update prompt (upvote)
- `DELETE /api/prompts/:id` - Delete prompt

---

## State Management

### Home.jsx State
```javascript
const [prompts, setPrompts] = useState([])
const [projects, setProjects] = useState([])
const [loading, setLoading] = useState(true)
```

### Projects.jsx State
```javascript
const [projects, setProjects] = useState([])
const [filteredProjects, setFilteredProjects] = useState([])
const [showForm, setShowForm] = useState(false)
const [searchTerm, setSearchTerm] = useState("")
const [selectedTech, setSelectedTech] = useState("all")
```

### Prompts.jsx State
```javascript
const [prompts, setPrompts] = useState([])
const [filteredPrompts, setFilteredPrompts] = useState([])
const [showForm, setShowForm] = useState(false)
const [searchTerm, setSearchTerm] = useState("")
const [selectedCategory, setSelectedCategory] = useState("all")
```

### Login.jsx State
```javascript
const [formData, setFormData] = useState({ email: "", password: "" })
const [loading, setLoading] = useState(false)
const [error, setError] = useState("")
```

### Signup.jsx State
```javascript
const [formData, setFormData] = useState({
  name: "",
  email: "",
  password: "",
  confirmPassword: ""
})
const [loading, setLoading] = useState(false)
const [error, setError] = useState("")
```

---

## CSS Variables (Global)

```css
/* Colors */
--primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%)
--secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%)
--dark-gradient: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)
--primary-color: #667eea
--secondary-color: #764ba2
--accent-color: #f5576c

/* Backgrounds & Text */
--bg-primary: #f8f9fa
--bg-secondary: #ffffff
--text-primary: #1a1a2e
--text-secondary: #6c757d
--border-color: #e9ecef

/* Shadows */
--shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.08)
--shadow-md: 0 8px 24px rgba(0, 0, 0, 0.12)
--shadow-lg: 0 16px 48px rgba(0, 0, 0, 0.16)

/* Transitions */
--transition-all: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)
```

---

## URL Routes

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | Home.jsx | Dashboard |
| `/projects` | Projects.jsx | Collaboration Hub |
| `/prompts` | Prompts.jsx | Prompt Hub |
| `/profile` | Profile.jsx | User Profile |
| `/login` | Login.jsx | Login |
| `/signup` | Signup.jsx | Sign Up |

---

## Directory Tree

```
devconnect-ai/
├── README.md
├── DEVELOPMENT_GUIDE.md
├── IMPLEMENTATION_SUMMARY.md
├── TROUBLESHOOTING.md
├── FILE_REFERENCE.md
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── .env
│   ├── config/
│   │   └── db.py
│   ├── routes/
│   │   ├── projects.py
│   │   └── prompts.py
│   └── models/
│       ├── project_model.py
│       └── prompt_model.py
│
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    ├── README.md
    ├── src/
    │   ├── App.jsx
    │   ├── main.jsx
    │   ├── index.css
    │   ├── api/
    │   │   └── api.js
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Projects.jsx
    │   │   ├── Prompts.jsx
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   └── Profile.jsx
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── ProjectCard.jsx
    │   │   ├── PromptCard.jsx
    │   │   ├── ProjectForm.jsx
    │   │   ├── PromptForm.jsx
    │   │   ├── SearchBar.jsx
    │   │   └── CommentBox.jsx
    │   └── styles/
    │       ├── Global.css
    │       ├── Navbar.css
    │       ├── Home.css
    │       ├── Projects.css
    │       ├── Prompts.css
    │       ├── ProjectCard.css
    │       ├── PromptCard.css
    │       ├── Form.css
    │       ├── Auth.css
    │       ├── SearchBar.css
    │       └── Profile.css
    └── public/
```

---

## Quick Reference Commands

### Frontend
```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview build
npm run preview

# Lint code
npm run lint
```

### Backend
```bash
# Create virtual environment
python -m venv venv
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run server
python app.py

# Freeze dependencies
pip freeze > requirements.txt
```

---

## Browser DevTools Tips

### React DevTools Inspection
1. Install React DevTools extension
2. Open DevTools (F12)
3. Go to "Components" tab
4. Inspect component state and props
5. Track renders and hookchanges

### Network Tab Analysis
1. Open Network tab
2. Look for failed requests (red)
3. Check API response format
4. Verify headers include auth token
5. Check response times

### Storage Tab
1. Check localStorage for auth token
2. Verify JWT token structure
3. Check session storage if used

### Console Tab
1. Check for JavaScript errors
2. View console.log output
3. Test commands directly
4. Check network requests

---

## Common Code Patterns

### Fetching Data
```javascript
useEffect(() => {
  API.get("/endpoint")
    .then(res => setState(res.data))
    .catch(err => setError(err.message))
    .finally(() => setLoading(false))
}, [])
```

### Form Submission
```javascript
const handleSubmit = async (e) => {
  e.preventDefault()
  try {
    await API.post("/endpoint", formData)
    // Success
  } catch (err) {
    setError(err.response?.data?.message)
  }
}
```

### Navigation
```javascript
import { useNavigate } from "react-router-dom"
const navigate = useNavigate()
navigate("/path")
```

---

## Performance Tips

1. **Code Splitting** - Routes automatically split
2. **Lazy Loading** - Use React.lazy for components
3. **Memoization** - Use useMemo for expensive operations
4. **Key Props** - Always use unique keys in lists
5. **CSS Optimization** - Combine CSS files at build time
6. **Image Optimization** - Use optimized images
7. **Bundle Analysis** - Check bundle size

---

## Maintenance Notes

- CSS variables defined once, used everywhere
- Components are stateless where possible
- Props passed down for flexibility
- Error handling in all API calls
- Loading states for better UX
- Responsive design first approach
- Accessibility considered throughout

---

**This file serves as a complete reference for the project structure and components!**

