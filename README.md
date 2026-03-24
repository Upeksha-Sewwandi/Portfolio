# Personal Portfolio Website 🚀

A fully responsive personal portfolio website built with **HTML**, **Tailwind CSS**, and **JavaScript**. Modern dark theme with smooth animations and interactive features.

## 📋 Project Overview

This portfolio website showcases your work with a professional, modern design. It features sections for your introduction, skills, projects, services, and contact information.

## ✨ Features

### General Features
- ✅ Dark theme with professional color scheme
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Smooth scrolling navigation
- ✅ Subtle animations and transitions
- ✅ Modern UI/UX design

### Sections Included

1. **Navbar** - Fixed navigation with active link highlighting
2. **Hero Section** - Full-screen welcome with typing effect and CTA buttons
3. **About Section** - Bio, education, and interests with image
4. **Skills Section** - 6 skill cards with animated progress bars
5. **Projects Section** - 3 project cards with tech stack and links
6. **Services Section** - 3 service cards with descriptions
7. **Contact Section** - Contact form with validation and social links
8. **Footer** - Professional footer with links and copyright

### Technical Features
- 📱 Mobile menu toggle
- 🔍 Active section highlighting on scroll
- ✨ Fade-in animations on scroll
- 🎨 Gradient text and hover effects
- 📝 Form validation with error messages
- ⌨️ Keyboard navigation support
- ♿ Accessibility optimizations

## 📁 File Structure

```
Portfolio/
├── index.html       # Main HTML file with all sections
├── styles.css       # Custom CSS animations and styling
├── script.js        # JavaScript for interactivity
└── README.md        # This file
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or dependencies required (uses CDN)

### How to Use

1. **Download or Clone** the portfolio files
2. **Open `index.html`** in your web browser
3. **Customize** the content with your information:
   - Edit the heading and descriptions
   - Update project details
   - Change social media links
   - Modify color scheme if desired

## 🎨 Customization Guide

### Update Your Information

Edit the following sections in `index.html`:

#### Hero Section
```html
<h1 class="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight">
    <span id="typing-effect" class="text-gradient">Hi, I'm [Your Name]</span>
</h1>

<p class="text-xl sm:text-2xl text-gray-300 mb-8 leading-relaxed">
    Your description here...
</p>
```

#### About Section
- Update the profile image URL
- Edit bio and education details
- Modify interests list

#### Skills Section
- Update skill names and proficiency percentages
- Change the width percentage in the progress bars
- Modify colors using Tailwind color classes

#### Projects Section
- Edit project titles and descriptions
- Update tech stack tags
- Change project image URLs
- Update Live Demo and GitHub links

#### Contact Section
- Update email, phone, and location
- Modify social media profile links

### Color Customization

The portfolio uses Tailwind CSS colors. To change the color scheme:

1. **Primary Color**: Change `blue-` classes from 400-700 range
2. **Secondary Colors**: Modify `purple-`, `pink-`, `cyan-` classes
3. **Background**: Adjust `gray-900`, `gray-800` values

## 🔧 Features Explained

### Mobile Menu
The navbar automatically shows a hamburger menu on mobile devices. Click to toggle the menu.

### Smooth Scrolling
- Click any nav link to smoothly scroll to that section
- Use arrow keys for keyboard navigation
- Active section automatically highlights

### Form Validation
The contact form validates:
- Name (minimum 3 characters)
- Email (valid format)
- Message (minimum 10 characters)

Errors display inline with helpful messages.

### Animations
- Hero section: Gradient text with typing effect
- Cards: Fade-in animations on scroll with staggered delays
- Buttons: Hover scale and glow effects
- Progress bars: Animated fill effect

## 💻 Customizing Colors

### Color Palette
```
Background: #f2f4f3 (Light) / #1f2937 (Dark)
Primary Accent: #3b82f6 (Blue)
Secondary Colors: 
  - Purple: #a78bfa
  - Pink: #f472b6
  - Cyan: #06b6d4
```

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔗 External Resources

- **Font Awesome**: [https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/](Font icons)
- **Tailwind CSS**: [https://cdn.tailwindcss.com](Utility CSS framework)

## 🎯 Tips for Best Results

1. **Replace Placeholder Images**: Update all `via.placeholder.com` URLs with real images
2. **Update Contact Links**: Change email, phone, and social media URLs
3. **Add Real Projects**: Replace example projects with your actual work
4. **Customize Copy**: Update all text to reflect your personal brand
5. **Add CV/Resume**: Create a `Resume.pdf` in an `assets` folder

## 🚀 Deployment

This portfolio can be deployed to:
- **GitHub Pages** (free)
- **Netlify** (free)
- **Vercel** (free)
- **Any web hosting provider**

Simply upload the three files to your hosting platform.

## ⚡ Performance Tips

- Optimize images to reduce file size
- Use WebP format for faster loading
- Minimize CSS and JavaScript if needed
- Consider lazy loading for images
- Test on real devices before deployment

## 🎨 CSS Variables (Can be customized)

Add these to `styles.css` for easy theming:

```css
:root {
    --primary-color: #3b82f6;
    --secondary-color: #a78bfa;
    --bg-dark: #111827;
    --bg-light: #1f2937;
    --text-primary: #f2f4f3;
    --text-secondary: #9ca3af;
}
```

## 🐛 Troubleshooting

### Styling not loading?
- Ensure `styles.css` is in the same directory as `index.html`
- Check browser console for CSS errors

### JavaScript not working?
- Verify `script.js` is in the same directory
- Check browser console for JavaScript errors
- Clear browser cache and reload

### Images not showing?
- Check image URLs are correct
- Ensure images are accessible from the web

### Forms not submitting?
- Check browser console for JavaScript errors
- Verify all form fields are properly named

## 📖 Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- IE 11: ⚠️ Limited support (use polyfills)

## 📄 License

This portfolio template is free to use and modify for personal projects.

## 🤝 Contributing

Feel free to customize and improve this template for your needs!

## 📞 Need Help?

Common modifications:
- To change animation speed: Adjust `duration-` classes in HTML or `animation` times in CSS
- To add more projects: Copy a project card and modify the content
- To change fonts: Add Google Fonts link to `<head>` and update Tailwind config
- To add more sections: Create new `<section>` and update navbar links

---

**Happy Coding! 🎉**

Build amazing things with this portfolio template!
