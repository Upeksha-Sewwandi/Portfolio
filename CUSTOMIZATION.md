# 🎨 CUSTOMIZATION GUIDE

This guide shows you exactly where and how to customize every part of your portfolio.

## 🎯 Priority 1: Personal Information (MUST CHANGE)

### Your Name
**File**: `index.html`
**Find**: Line ~200 in Hero section
```html
<span id="typing-effect" class="text-gradient">Hi, I'm a Software Engineering Student</span>
```
**Change to**: 
```html
<span id="typing-effect" class="text-gradient">Hi, I'm [YOUR NAME]</span>
```

### Your Title/Role
**Find**: In the subtitle section
```html
A passionate developer specializing in AI & Machine Learning, Web Development, and Mobile Applications
```
**Change to**: Your actual specialties

### Your Bio (About Section)
**Find**: About section
```html
I'm a passionate Software Engineering student with a keen interest in artificial intelligence, web development, and mobile applications.
```
**Update**: Your bio here

### Your Education
**Find**: About section
```html
<p class="text-blue-400 font-semibold">Bachelor's in Software Engineering</p>
<p class="text-gray-400">University Name • Expected Graduation: 2026</p>
```
**Change**: Your actual education

### Contact Information
**Find**: Contact section near the bottom
```html
<a href="mailto:alex@example.com">alex@example.com</a>
<a href="tel:+1234567890">+1 (234) 567-890</a>
<p class="text-white font-semibold">San Francisco, CA, USA</p>
```
**Update**: Your actual contact details

### Social Media Links
**Find**: Multiple places (footer, contact section)
```html
<a href="https://github.com" target="_blank">GitHub</a>
<a href="https://linkedin.com" target="_blank">LinkedIn</a>
<a href="https://twitter.com" target="_blank">Twitter</a>
```
**Change**: Your actual profile URLs

---

## 🎨 Priority 2: Profile & Images (SHOULD CHANGE)

### Profile Picture
**Find**: About section image
```html
<img src="https://via.placeholder.com/400x500/1e293b/64748b?text=Profile+Image" alt="Profile">
```
**Options**:
1. Use an online image URL:
   ```html
   <img src="https://example.com/your-photo.jpg" alt="Profile">
   ```
2. Use a local image (create `assets/images/` folder):
   ```html
   <img src="assets/images/profile.jpg" alt="Profile">
   ```

### Project Images
**Find**: Each project card (3 total)
```html
<img src="https://via.placeholder.com/400x300/0369a1/0ea5e9?text=AI+Chatbot" alt="AI Chatbot">
```
**Replace with your project screenshots**

---

## 🚀 Priority 3: Projects (GOOD TO CHANGE)

### Edit Project 1
**Find**: First project card
```html
<h3 class="text-xl font-bold mb-2">AI Chatbot Application</h3>
<p class="text-gray-400 mb-4">
    An intelligent chatbot powered by AI...
</p>
```
**Update**: Your project title and description

**Tech Stack**:
```html
<span class="px-3 py-1 bg-blue-900 text-blue-200 rounded-full text-sm">Python</span>
<span class="px-3 py-1 bg-purple-900 text-purple-200 rounded-full text-sm">TensorFlow</span>
```
**Modify**: Technologies used

**Links**:
```html
<a href="#">Live Demo</a>
<a href="#">GitHub</a>
```
**Change**: Your live demo and GitHub links

### Edit Projects 2 & 3
Repeat the same process for other projects. Copy and modify the entire project card div.

---

## 🛠️ Priority 4: Skills (OPTIONAL)

### Edit Skills
**Find**: Skills section
Each skill has:
```html
<h3 class="text-xl font-bold">HTML</h3>
<span class="text-blue-400 font-semibold text-sm ml-auto">90%</span>
<div class="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full skill-bar" style="width: 90%"></div>
```

**To change**:
1. Update skill name
2. Update percentage number in two places (text and width style)
3. Update colors if desired

---

## 🎨 Priority 5: Colors (ADVANCED)

### Change Primary Color Theme
Replace all instances of:
- `blue-` classes with your preferred color
- `blue-400` → `purple-400`
- `blue-600` → `purple-600`
- `blue-900` → `purple-900`

Available Tailwind colors:
- red, orange, yellow, green, cyan, blue, indigo, purple, pink

### Change Background Color
Find and replace:
- `bg-gray-900` → `bg-blue-900` (but use dark colors)
- `bg-gray-800` → `bg-blue-800`

### Custom Color Setup
In `styles.css`, add at the top:
```css
:root {
    --primary: #3b82f6;      /* Blue */
    --secondary: #a78bfa;    /* Purple */
    --accent: #f472b6;       /* Pink */
}
```

---

## ✍️ Priority 6: Services (OPTIONAL)

### Edit Service Cards
**Find**: Services section
```html
<h3 class="text-2xl font-bold mb-4">Web Development</h3>
<p class="text-gray-400 mb-6">
    Building modern, responsive, and performant websites...
</p>
```

**Modify**:
- Service title
- Service description
- Icon (change `fa-code` to other Font Awesome icons)

---

## 📝 Detailed Customization Examples

### Example 1: Update a Project
**Before**:
```html
<h3 class="text-xl font-bold mb-2">AI Chatbot Application</h3>
<p class="text-gray-400 mb-4">
    An intelligent chatbot powered by AI...
</p>
<span class="px-3 py-1 bg-blue-900 text-blue-200 rounded-full text-sm">Python</span>
```

**After**:
```html
<h3 class="text-xl font-bold mb-2">Social Media Dashboard</h3>
<p class="text-gray-400 mb-4">
    A comprehensive analytics dashboard for social media management...
</p>
<span class="px-3 py-1 bg-blue-900 text-blue-200 rounded-full text-sm">React</span>
```

### Example 2: Change a Skill
**Before**:
```html
<h3 class="text-xl font-bold">HTML</h3>
<span class="text-blue-400 font-semibold text-sm ml-auto">90%</span>
<div style="width: 90%"></div>
```

**After**:
```html
<h3 class="text-xl font-bold">Python</h3>
<span class="text-blue-400 font-semibold text-sm ml-auto">85%</span>
<div style="width: 85%"></div>
```

### Example 3: Change Color Scheme
**Find** all instances in Contact section:
```html
<div class="w-16 h-16 bg-blue-500 rounded-lg"></div>
```

**Change to**:
```html
<div class="w-16 h-16 bg-purple-500 rounded-lg"></div>
```

---

## 🔍 Search & Replace (Recommended Method)

Use Ctrl+H in most editors for Find & Replace:

1. **Find**: `alex@example.com`
   **Replace**: `yourname@email.com`
   **Click**: Replace All

2. **Find**: `AI Chatbot Application`
   **Replace**: `Your Project Name`
   **Click**: Replace All

This is faster than manual editing!

---

## 📦 Complete Tag Reference

### Styling Classes
- **Text Size**: `text-sm`, `text-lg`, `text-2xl`, `text-5xl`
- **Colors**: `text-blue-400`, `bg-gray-900`, `border-blue-400`
- **Spacing**: `mb-4`, `px-6`, `py-3` (Tailwind spacing)
- **Effects**: `hover:`, `transition-`, `transform`, `scale-105`

### Icon Classes
Find icons at: https://fontawesome.com/icons
- `<i class="fas fa-github"></i>` → GitHub icon
- `<i class="fas fa-linkedin"></i>` → LinkedIn icon
- `<i class="fas fa-envelope"></i>` → Email icon
- `<i class="fas fa-code"></i>` → Code icon

---

## 🚨 Common Mistakes to Avoid

1. ❌ **Don't change `class` attributes** - they control styling
2. ❌ **Don't remove the `id` attributes** - they're used for navigation
3. ❌ **Don't delete entire sections** - it breaks the layout
4. ✅ **DO edit content inside tags** - that's safe
5. ✅ **DO change src, href, alt attributes** - that's expected

---

## 🎯 Quick Checklist

Before you're done:
- [ ] Updated your name everywhere
- [ ] Changed contact email
- [ ] Updated social media links
- [ ] Changed projects to your actual work
- [ ] Updated skills to match your abilities
- [ ] Replaced profile image
- [ ] Changed service descriptions
- [ ] Updated education info
- [ ] Verified all links work
- [ ] Tested on mobile

---

## 📚 File Syntax Reference

### HTML Tags
```html
<!-- Headings -->
<h1>Large Heading</h1>
<h2>Medium Heading</h2>

<!-- Links -->
<a href="https://example.com">Click Here</a>

<!-- Images -->
<img src="image.jpg" alt="Description">

<!-- Text -->
<p>Paragraph text</p>
<span>Inline text</span>
```

### Tailwind Classes
```html
<!-- Sizing -->
<div class="w-12 h-12">Box</div>  <!-- 48x48px -->

<!-- Colors -->
<div class="bg-blue-600 text-white">Colored Box</div>

<!-- Spacing -->
<div class="mb-4 px-6 py-3">Spaced Box</div>

<!-- Hover Effects -->
<a class="hover:text-blue-400 transition-colors">Link</a>
```

---

## ✨ Final Tips

1. **Save frequently** - Ctrl+S
2. **Refresh browser** - F5 or Ctrl+R
3. **Use browser DevTools** - F12 to inspect elements
4. **Keep backups** - Copy files before major changes
5. **Test thoroughly** - Try all links and forms

---

**Ready to customize? Start with Priority 1, then work your way down! 🚀**
