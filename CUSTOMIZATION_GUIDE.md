# Customization Examples

This file shows practical examples of how to customize your portfolio.

---

## 1️⃣ Personalizing Your Information

### Edit HTML Template

File: `portfolio/templates/portfolio/index.html`

#### Change Your Name

```html
<!-- Find this line (around line 105): -->
<h1 class="hero-title">Hi, I'm Your Name</h1>

<!-- Change to: -->
<h1 class="hero-title">Hi, I'm John Doe</h1>
```

#### Change Your Bio

```html
<!-- Find this line (around line 106): -->
<p class="hero-subtitle">
  Full Stack Developer | Passionate about creating beautiful web experiences
</p>

<!-- Change to: -->
<p class="hero-subtitle">
  Senior Frontend Developer | React & JavaScript Specialist
</p>
```

#### Update Contact Email

```html
<!-- Find this line (around line 450): -->
<a href="mailto:your.email@example.com">your.email@example.com</a>

<!-- Change to: -->
<a href="mailto:john@example.com">john@example.com</a>
```

#### Update Phone Number

```html
<!-- Find this line (around line 456): -->
<a href="tel:+1234567890">+1 (234) 567-890</a>

<!-- Change to: -->
<a href="tel:+1987654321">+1 (987) 654-321</a>
```

#### Update Location

```html
<!-- Find this line (around line 462): -->
<p>Your City, Your Country</p>

<!-- Change to: -->
<p>New York, United States</p>
```

---

## 2️⃣ Updating Profile Image

### Option A: Use External URL

```html
<!-- Find this line (around line 103): -->
<img
  src="https://via.placeholder.com/200"
  alt="Profile Picture"
  class="profile-image"
/>

<!-- Change to (use any image URL): -->
<img
  src="https://your-image-url.com/profile.jpg"
  alt="Profile Picture"
  class="profile-image"
/>
```

### Option B: Upload Your Own Image

1. Save your image in: `portfolio/static/images/profile.jpg`
2. Update the path:

```html
<img
  src="{% static 'images/profile.jpg' %}"
  alt="Profile Picture"
  class="profile-image"
/>
```

---

## 3️⃣ Updating Social Media Links

### Edit Social Links in HTML

File: `portfolio/templates/portfolio/index.html` (around line 475)

```html
<!-- Current LinkedIn link: -->
<a
  href="https://linkedin.com"
  target="_blank"
  class="social-link"
  title="LinkedIn"
>
  <i class="fab fa-linkedin"></i>
</a>

<!-- Change to: -->
<a
  href="https://linkedin.com/in/yourprofile"
  target="_blank"
  class="social-link"
  title="LinkedIn"
>
  <i class="fab fa-linkedin"></i>
</a>
```

Do the same for:

- GitHub: `https://github.com/yourprofile`
- Facebook: `https://facebook.com/yourprofile`
- Twitter: `https://twitter.com/yourprofile`

---

## 4️⃣ Changing Colors

File: `portfolio/static/css/style.css`

### Update CSS Variables (lines 8-16)

```css
:root {
  --primary-color: #6366f1; /* Indigo - Change this */
  --secondary-color: #8b5cf6; /* Purple - Change this */
  --accent-color: #ec4899; /* Pink - Change this */
  --dark-bg: #0f172a;
  --light-bg: #f8fafc;
  --text-dark: #1e293b;
  --text-light: #64748b;
  --border-color: #e2e8f0;
  --transition: all 0.3s ease;
}
```

### Example Color Schemes

**Blue Scheme:**

```css
--primary-color: #3b82f6; /* Blue */
--secondary-color: #1e40af; /* Dark Blue */
--accent-color: #06b6d4; /* Cyan */
```

**Green Scheme:**

```css
--primary-color: #10b981; /* Green */
--secondary-color: #059669; /* Dark Green */
--accent-color: #06b6d4; /* Cyan */
```

**Red Scheme:**

```css
--primary-color: #ef4444; /* Red */
--secondary-color: #dc2626; /* Dark Red */
--accent-color: #f97316; /* Orange */
```

---

## 5️⃣ Toggling Animations

### Disable Specific Animation

In `portfolio/static/css/style.css`, comment out the animation:

```css
/* Before: */
.hero-title {
  animation: slideInUp 0.8s ease 0.1s backwards;
}

/* After: */
.hero-title {
  /* animation: slideInUp 0.8s ease 0.1s backwards; */
}
```

### Disable All Animations

Add this to the top of your CSS:

```css
* {
  animation: none !important;
  transition: none !important;
}
```

### Change Animation Speed

```css
/* Faster - change 0.8s to 0.4s */
.hero-content {
  animation: slideInUp 0.4s ease; /* Was 0.8s */
}

/* Slower - change 0.8s to 1.5s */
.hero-content {
  animation: slideInUp 1.5s ease; /* Was 0.8s */
}
```

---

## 6️⃣ Modifying Fonts

### Change All Fonts

File: `portfolio/static/css/style.css`

```css
/* Find this line (around line 35): */
body {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

/* Change to: */
body {
  font-family: "Georgia", serif;
}
```

### Add Google Fonts

Add this to your HTML `<head>`:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap"
  rel="stylesheet"
/>
```

Then update CSS:

```css
body {
  font-family: "Poppins", sans-serif;
}
```

---

## 7️⃣ Managing Content via Admin Panel

### Add a New Project

1. Go to: http://127.0.0.1:8000/admin/
2. Click **Projects** → **Add Project**
3. Fill in:

**Example Project Entry:**

```
Title: Real Estate Website
Description: A modern real estate platform with property listings, search filters, and contact forms.
Technologies: React, Node.js, MongoDB, Stripe
GitHub Link: https://github.com/yourprofile/real-estate
Live Link: https://realestate-demo.com
Order: 1
```

### Add a New Experience

1. Go to: http://127.0.0.1:8000/admin/
2. Click **Experiences** → **Add Experience**
3. Fill in:

**Example Entry:**

```
Position: Full Stack Developer
Company Name: Tech Startup Inc.
Duration: Jul 2022 - Dec 2022
Description: Built and maintained multiple web applications using the MERN stack.
Is Current: ✓ (check if it's current)
Order: 1
```

### Add New Skills

1. Go to: http://127.0.0.1:8000/admin/
2. Click **Skills** → **Add Skill**
3. Fill in:

**Example Entry:**

```
Name: Express.js
Icon Class: fab fa-js-square (use Font Awesome icons)
Order: 6
```

---

## 8️⃣ Font Awesome Icons Reference

Most common icons for skills:

```
Technology Icons:
fab fa-html5        (HTML)
fab fa-css3-alt     (CSS)
fab fa-js-square    (JavaScript)
fab fa-python       (Python)
fab fa-react        (React)
fab fa-node-js      (Node.js)
fab fa-angular      (Angular)
fab fa-vuejs        (Vue)

Database Icons:
fas fa-database     (General Database)
fab fa-mongodb      (MongoDB)
fas fa-table        (SQL)
fas fa-cloud        (Cloud Databases)

Social Icons:
fab fa-github       (GitHub)
fab fa-linkedin     (LinkedIn)
fab fa-twitter      (Twitter)
fab fa-facebook     (Facebook)
fab fa-instagram    (Instagram)

Other Useful Icons:
fas fa-envelope     (Email)
fas fa-phone        (Phone)
fas fa-map-marker   (Location)
fas fa-heart        (Heart)
fas fa-star         (Star)
```

Find more at: https://fontawesome.com/icons

---

## 9️⃣ Adding Custom CSS

### Add Custom Styles

At the end of `portfolio/static/css/style.css`:

```css
/* Custom Styles */

/* Glow effect on hero title */
.hero-title {
  text-shadow: 0 0 20px rgba(99, 102, 241, 0.5);
}

/* Custom hover effect on cards */
.project-card:hover {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Custom font sizes for different screen sizes */
@media (max-width: 480px) {
  h1 {
    font-size: 1.8rem;
  }

  p {
    font-size: 0.9rem;
  }
}
```

---

## 🔟 Contact Form Customization

### Update Form Placeholder Text

File: `portfolio/templates/portfolio/index.html` (around line 483)

```html
<!-- Current: -->
<input type="text" placeholder="Your Name" required />

<!-- Change to: -->
<input type="text" placeholder="John Doe" required />
```

### Change Form Success Message

File: `portfolio/static/js/script.js` (around line 133)

```javascript
/* Current: */
submitBtn.textContent = "Message Sent! ✓";

/* Change to: */
submitBtn.textContent = "Thanks for reaching out! ✓";
```

---

## 1️⃣1️⃣ Section Text Updates

### Update About Section

```html
<!-- Find this section around line 153: -->
<p>Welcome to my portfolio! I'm a passionate full-stack developer...</p>

<!-- Replace with your own text -->
<p>
  Hello! I'm a creative developer with 5 years of experience building web
  applications. I specialize in React and Node.js development.
</p>
```

### Update About Stats

```html
<!-- Around line 172: -->
<h3>5+</h3>
<p>Projects Completed</p>

<!-- Change to your actual numbers -->
<h3>15+</h3>
<p>Projects Completed</p>
```

---

## 1️⃣2️⃣ Responsive Design Testing

### Test on Different Screen Sizes

1. Open http://127.0.0.1:8000/
2. Press **F12** to open Developer Tools
3. Click the **Device Toggle** (phone icon)
4. Test on:
   - iPhone SE (375px)
   - iPad (768px)
   - Desktop (1920px)

---

## Summary of Customization Files

| File                                       | What to Edit                 | Purpose                |
| ------------------------------------------ | ---------------------------- | ---------------------- |
| `portfolio/templates/portfolio/index.html` | Text, links, names           | Content customization  |
| `portfolio/static/css/style.css`           | Colors, fonts, animations    | Visual customization   |
| `portfolio/static/js/script.js`            | Events, form handling        | Behavior customization |
| Admin Panel                                | Projects, Experience, Skills | Dynamic content        |

---

## ✅ Customization Checklist

- [ ] Updated your name
- [ ] Changed profile image
- [ ] Updated contact information
- [ ] Updated social media links
- [ ] Added your projects
- [ ] Added your experience
- [ ] Customized colors
- [ ] Updated company information
- [ ] Tested on mobile
- [ ] Added your content to all sections

---

Once you've made these customizations, your portfolio will be completely personalized and ready to share with the world! 🚀
