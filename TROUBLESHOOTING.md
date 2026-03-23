# 🔧 Troubleshooting Guide

## Frontend Issues

### Issue: "Cannot find module 'react-router-dom'"
**Symptoms:** Import errors in App.jsx or any page component
**Solution:**
```bash
cd frontend
npm install react-router-dom
```

### Issue: "API calls return 404 or CORS error"
**Symptoms:** Network tab shows failed requests to /api/...
**Solution:**
1. Ensure backend is running on port 5000
2. Check vite.config.js has proxy configuration
3. Verify API base URL in api/api.js
```js
const API = axios.create({
  baseURL: "http://127.0.0.1:5000/api"
});
```

### Issue: "Blank page or white screen"
**Symptoms:** Open localhost:5173 but see nothing
**Solution:**
1. Check browser console for errors
2. Restart Vite dev server: `npm run dev`
3. Clear browser cache: Ctrl+Shift+Delete
4. Check index.html file exists

### Issue: "Styles not loading"
**Symptoms:** Page looks unstyled, no colors/spacing
**Solution:**
1. Check index.css imports all styles
2. Verify CSS files exist in src/styles/
3. Clear browser cache
4. Check browser console for CSS errors

### Issue: "Components not rendering"
**Symptoms:** Page shows but components are missing
**Solution:**
1. Check component imports are correct
2. Verify file paths: `../components/ComponentName`
3. Check component exports: `export default ComponentName`

---

## Backend Issues

### Issue: "ModuleNotFoundError: No module named 'flask'"
**Symptoms:** python app.py shows import errors
**Solution:**
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

### Issue: "Port 5000 already in use"
**Symptoms:** "Address already in use" error
**Solution:**
```bash
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -i :5000
kill -9 <PID>
```

### Issue: "CORS error: No 'Access-Control-Allow-Origin' header"
**Symptoms:** Options request fails in Network tab
**Solution:**
Ensure backend has CORS enabled:
```python
from flask_cors import CORS
CORS(app)
```

### Issue: "JWT token invalid"
**Symptoms:** 401 Unauthorized responses
**Solution:**
1. Check JWT_SECRET in .env
2. Verify token is being sent: `Authorization: Bearer <token>`
3. Check token hasn't expired
4. Verify backend is validating correctly

---

## Common Errors

### ReactRouter Error: "useNavigate must be used within a Router"
**Cause:** Component not wrapped in BrowserRouter
**Solution:**
Ensure App.jsx has:
```jsx
<BrowserRouter>
  <Routes>
    {/* routes */}
  </Routes>
</BrowserRouter>
```

### CSS Variable not working: "undefined variable"
**Cause:** CSS variable not defined in Global.css
**Solution:**
Check Global.css has this at the top:
```css
:root {
  --primary-color: #667eea;
  --text-primary: #1a1a2e;
  /* ... etc */
}
```

### Form not submitting
**Cause:** Invalid form state or validation
**Solution:**
1. Check form field names match state
2. Verify onChange handlers update state
3. Check preventDefault() is called
4. Verify submit button type="submit"

### Image not loading
**Cause:** Incorrect path or missing file
**Solution:**
1. Place images in public/ folder
2. Reference as: `<img src="/image.png" />`
3. Check file extension is correct
4. Verify file exists

---

## Performance Issues

### Issue: Page loads slowly
**Symptoms:** Takes >3 seconds to load
**Solution:**
1. Check Network tab for large files
2. Optimize images
3. Enable gzip compression
4. Reduce bundle size with code splitting

### Issue: App freezes when rendering large lists
**Symptoms:** Scrolling is laggy with many items
**Solution:**
1. Implement pagination
2. Use virtualization library
3. Optimize re-renders with useMemo
4. Reduce items displayed at once

---

## State Management Issues

### Issue: State not updating
**Symptoms:** Changed state doesn't reflect in UI
**Solution:**
1. Check setState is called correctly
2. Verify component re-renders
3. Check for asyncronous issues
4. Use React DevTools to inspect state

### Issue: Lost state on page refresh
**Symptoms:** User data disappears when refreshing
**Solution:**
Store important data in:
- localStorage
- sessionStorage
- Backend database

---

## Deployment Issues

### Issue: "Cannot find module on production"
**Symptoms:** Works locally but fails when deployed
**Solution:**
1. Check all imports use relative paths
2. Verify file casing (case-sensitive on Linux)
3. Run: `npm run build` to test build locally
4. Check build output in dist/

### Issue: "API calls fail in production"
**Symptoms:** Localhost works but production doesn't
**Solution:**
1. Update API base URL for production
2. Ensure backend is deployed
3. Check CORS is enabled on production backend
4. Verify SSL/HTTPS settings

---

## Database Issues

### Issue: "SQLite database locked"
**Symptoms:** Database errors in Flask
**Solution:**
1. Close any other connections
2. Restart Flask server
3. Switch to PostgreSQL for production

### Issue: "Foreign key constraint fails"
**Symptoms:** Cannot insert/update records
**Solution:**
1. Ensure referenced record exists
2. Check column types match
3. Verify foreign key is set correctly

---

## Authentication Issues

### Issue: "Cannot login"
**Symptoms:** Login button doesn't work
**Solution:**
1. Check API endpoint is correct
2. Verify credentials in request
3. Check backend is running
4. Review browser console for errors

### Issue: "Token expires immediately"
**Symptoms:** Logged out right after login
**Solution:**
1. Check JWT expiration time
2. Verify token storage in localStorage
3. Check token is being sent with requests
4. Review JWT_SECRET matches frontend

---

## Browser Compatibility

### Issue: Modern features not working
**Symptoms:** Some features don't work in older browsers
**Solution:**
1. Use Polyfills for old browsers
2. Check CSS Grid/Flexbox support
3. Test in target browsers
4. Use fallback styles

---

## Memory Issues

### Issue: "Out of memory" or app crashes
**Symptoms:** App becomes unresponsive
**Solution:**
1. Check for memory leaks
2. Remove unnecessary event listeners
3. Unsubscribe from observables
4. Clear intervals/timeouts

---

## Debugging Tips

### Best Practices
1. **Use console.log()** for quick debugging
2. **React DevTools** - Install browser extension
3. **Network Tab** - Check API requests/responses
4. **Sources Tab** - Set breakpoints
5. **Application Tab** - Check localStorage/sessionStorage

### Debug Commands
```javascript
// In browser console:
console.log(state);  // Log state
console.table(data); // Display as table
console.trace();     // Show stack trace
```

---

## Getting Help

1. **Check error message closely** - Often tells you exactly what's wrong
2. **Read the logs** - Browser console and terminal output
3. **Google the error** - Chances are someone had it before
4. **Check documentation** - React, Flask, Vite docs
5. **Use Browser DevTools** - Most powerful debugging tool

---

## Quick Fixes Checklist

- [ ] Clear browser cache (Ctrl+Shift+Delete)
- [ ] Restart development servers
- [ ] Reinstall dependencies
- [ ] Check file paths are correct  
- [ ] Verify all files are saved
- [ ] Check port numbers
- [ ] Review terminal output for errors
- [ ] Use React DevTools
- [ ] Check Network tab in browser
- [ ] Try in incognito/private mode

---

## Still Stuck?

1. Review the code comments
2. Check IMPLEMENTATION_SUMMARY.md
3. Review DEVELOPMENT_GUIDE.md
4. Check README.md
5. Create detailed GitHub issue
6. Share code and error messages
7. Check if similar issue exists online

**Remember: Most errors are simple - read error messages carefully!** ✨

