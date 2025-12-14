# Swetha J - Portfolio Website

A modern, professional single-page portfolio website built with React, featuring dark theme, smooth animations, and responsive design.

## 🚀 Features

- **Single Page Application** - Smooth scrolling navigation with React Router
- **Dark Theme** - Professional dark mode design with gradient accents
- **Smooth Animations** - Beautiful animations using Framer Motion
- **Responsive Design** - Fully responsive across all devices
- **Contact Form** - EmailJS integration for direct messaging
- **Modern UI** - Clean and attractive interface with glassmorphism effects

## 📁 Project Structure

```
swetha_portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation component
│   │   ├── Navbar.css
│   │   ├── Hero.jsx             # Hero/About section
│   │   ├── Hero.css
│   │   ├── Skills.jsx           # Technical skills section
│   │   ├── Skills.css
│   │   ├── Experience.jsx       # Work experience section
│   │   ├── Experience.css
│   │   ├── Projects.jsx         # Projects showcase
│   │   ├── Projects.css
│   │   ├── Contact.jsx          # Contact form
│   │   └── Contact.css
│   ├── App.jsx                  # Main app component
│   ├── App.css                  # Global styles
│   └── main.jsx                 # Entry point
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── vite.config.js              # Vite configuration
└── README.md                    # This file
```

## 🛠️ Technologies Used

### Frontend
- React JS
- React Router DOM
- Framer Motion (Animations)
- HTML5 & CSS3

### Backend/Services
- EmailJS (Contact form)

### Build Tool
- Vite

## 📦 Installation & Setup

1. **Navigate to the project directory:**
   ```bash
   cd swetha_portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up EmailJS (for contact form):**
   - Create a free account at [EmailJS](https://www.emailjs.com/)
   - Create an email service
   - Create an email template
   - Get your Service ID, Template ID, and Public Key
   - Update the credentials in `src/components/Contact.jsx`:
     ```javascript
     const serviceId = 'YOUR_SERVICE_ID';
     const templateId = 'YOUR_TEMPLATE_ID';
     const publicKey = 'YOUR_PUBLIC_KEY';
     ```
   - Uncomment the emailjs.send() code block

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

## 🚀 Build for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` folder.

## 📝 Customization Guide

### Update Personal Information

1. **Hero Section** - Edit `src/components/Hero.jsx`:
   - Update name, title, description
   - Update education details
   - Add your profile image

2. **Skills Section** - Edit `src/components/Skills.jsx`:
   - Update skill categories and levels
   - Add/remove technologies

3. **Experience Section** - Edit `src/components/Experience.jsx`:
   - Update company name and role
   - Update project details
   - Update achievements

4. **Projects Section** - Edit `src/components/Projects.jsx`:
   - Update project information
   - Add project links
   - Update technologies used

5. **Contact Section** - Edit `src/components/Contact.jsx`:
   - Update email address
   - Update social media links

### Change Theme Colors

Edit the gradient colors in CSS files:
- Primary gradient: `#667eea` to `#764ba2`
- Secondary gradient: `#f093fb` to `#f5576c`
- Accent gradient: `#4facfe` to `#00f2fe`

## 📱 Sections

1. **Home/Hero** - Introduction and education
2. **Skills** - Technical expertise across multiple domains
3. **Experience** - Internship and work experience
4. **Projects** - Portfolio of completed projects
5. **Contact** - Get in touch form and social links

## 🎨 Design Features

- Glassmorphism effects
- Gradient text and buttons
- Smooth scroll animations
- Hover effects and transitions
- Particle background animations
- Responsive grid layouts
- Custom scrollbar styling

## 📧 Contact Form Setup

The contact form uses EmailJS to send emails directly to your inbox:

1. Sign up at [emailjs.com](https://www.emailjs.com/)
2. Add an email service (Gmail, Outlook, etc.)
3. Create an email template
4. Copy your credentials
5. Update `src/components/Contact.jsx`
6. Test the form

## 🌐 Deployment

You can deploy this portfolio to:

- **Vercel**: `npm install -g vercel` then `vercel`
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Use `gh-pages` package
- **Firebase Hosting**: Use Firebase CLI

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Swetha J**
- Email: swethaj723@gmail.com
- College: Kongu Engineering College
- Course: BTech in Artificial Intelligence and Machine Learning

---

Made with ❤️ using React and Framer Motion