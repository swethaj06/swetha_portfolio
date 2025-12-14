# Quick Start Guide - Swetha J Portfolio

## 🚀 Getting Started (3 Easy Steps)

### Step 1: Navigate to Project
```bash
cd d:\my_portfolio\swetha_portfolio
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

Your portfolio will open at: **http://localhost:3000**

---

## 📸 Adding Your Profile Picture

1. Add your image to the `src` folder (e.g., `profile.jpg`)
2. Open `src/components/Hero.jsx`
3. Replace the image placeholder section (around line 44-51) with:
   ```jsx
   <img 
     src="/src/profile.jpg" 
     alt="Swetha J"
     className="profile-image"
   />
   ```
4. Add this CSS to `src/components/Hero.css`:
   ```css
   .profile-image {
     width: 100%;
     height: 100%;
     border-radius: 50%;
     object-fit: cover;
   }
   ```

---

## 🔗 Adding Project Links

Open `src/components/Projects.jsx` and update the `link` property for each project:

```javascript
{
  title: 'Foran Optical',
  // ... other properties
  link: 'https://github.com/yourusername/foran-optical', // Update this
}
```

---

## 🌐 Adding Social Media Links

Open `src/components/Contact.jsx` and update the contact info (around line 80):

```javascript
const contactInfo = [
  {
    icon: '📧',
    title: 'Email',
    value: 'swethaj723@gmail.com',
    link: 'mailto:swethaj723@gmail.com'
  },
  {
    icon: '💼',
    title: 'LinkedIn',
    value: 'Connect with me',
    link: 'https://linkedin.com/in/your-profile' // Update this
  },
  {
    icon: '💻',
    title: 'GitHub',
    value: 'View my work',
    link: 'https://github.com/your-username' // Update this
  }
];
```

---

## 📧 Setting Up Contact Form

See [EMAILJS_SETUP.md](EMAILJS_SETUP.md) for detailed instructions.

**Quick version:**
1. Create account at [emailjs.com](https://www.emailjs.com/)
2. Get Service ID, Template ID, and Public Key
3. Update in `src/components/Contact.jsx`
4. Uncomment the EmailJS code

---

## 🎨 Customizing Colors

All gradient colors are defined in the CSS files. Main colors:

- **Primary Purple**: `#667eea` to `#764ba2`
- **Pink**: `#f093fb` to `#f5576c`
- **Blue**: `#4facfe` to `#00f2fe`

Search for these hex codes in CSS files to change theme colors.

---

## 🏗️ Building for Production

When ready to deploy:

```bash
npm run build
```

This creates optimized files in the `dist` folder.

---

## 🚀 Deployment Options

### Vercel (Recommended - Easiest)
1. Install Vercel CLI: `npm install -g vercel`
2. Run: `vercel`
3. Follow prompts

### Netlify
1. Run: `npm run build`
2. Drag `dist` folder to [netlify.com/drop](https://app.netlify.com/drop)

### GitHub Pages
1. Install: `npm install --save-dev gh-pages`
2. Add to `package.json`:
   ```json
   "homepage": "https://yourusername.github.io/portfolio",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run: `npm run deploy`

---

## 📱 Current Sections

1. **Home** - Your introduction and education
2. **Skills** - Technical skills with animated progress bars
3. **Experience** - QBI Solutions internship details
4. **Projects** - Foran Optical & TB Website
5. **Contact** - Contact form with EmailJS

---

## 🔧 Common Tasks

### Update Your Name
Search for "Swetha J" in all files and replace with your name.

### Update Education
Edit `src/components/Hero.jsx` - Education section (around line 56)

### Update Skills
Edit `src/components/Skills.jsx` - skillCategories array (around line 6)

### Update Experience
Edit `src/components/Experience.jsx` - experienceData object (around line 6)

### Update Projects
Edit `src/components/Projects.jsx` - projects array (around line 6)

---

## 📞 Need Help?

- Check the main [README.md](README.md) for detailed documentation
- For EmailJS setup, see [EMAILJS_SETUP.md](EMAILJS_SETUP.md)
- Check browser console for errors (F12)

---

## ✅ Checklist Before Going Live

- [ ] Add your profile picture
- [ ] Update all project links
- [ ] Add social media links
- [ ] Set up EmailJS for contact form
- [ ] Test contact form
- [ ] Update email address if different
- [ ] Test on mobile devices
- [ ] Check all sections for accuracy
- [ ] Build and test production version
- [ ] Deploy to hosting platform

---

**Your portfolio is running at: http://localhost:3000** 🎉

Enjoy your new portfolio! 🚀
