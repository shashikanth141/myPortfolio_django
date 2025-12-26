# MyPortfolio - Django Portfolio Website

A modern, responsive, and animated portfolio website built with Django, HTML, CSS, and JavaScript.

## Features

✨ **Responsive Design** - Mobile-first approach, works perfectly on all devices
🎨 **Smooth Animations** - Engaging animations and transitions throughout
💼 **Multiple Sections**:

- Hero/Home Section
- About Me
- Skills with Icons (HTML, CSS, JavaScript, Python, React, Node.js, MongoDB, SQL)
- Featured Projects
- Work Experience Timeline
- Contact Form with Social Links

🔧 **Technologies Used**:

- Backend: Django
- Frontend: HTML5, CSS3, JavaScript (Vanilla)
- Icons: Font Awesome 6
- Responsive: CSS Grid & Flexbox

## Installation & Setup

### 1. Navigate to Project Directory

```bash
cd portfolio_site
```

### 2. Create and Activate Virtual Environment

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Apply Database Migrations

```bash
python manage.py migrate
```

### 5. Create Superuser (Admin Account)

```bash
python manage.py createsuperuser
```

Follow the prompts to create your admin account.

### 6. Run Development Server

```bash
python manage.py runserver
```

### 7. Access the Application

- **Portfolio**: http://127.0.0.1:8000/
- **Admin Panel**: http://127.0.0.1:8000/admin/

## Customization Guide

### Update Personal Information

1. **Edit HTML Template** (`portfolio/templates/portfolio/index.html`):

   - Change name, bio, and descriptions
   - Update email, phone, location
   - Modify social media links
   - Replace placeholder images

2. **Update Profile Picture**:
   - Replace the placeholder image URL with your own
   - Store images in `portfolio/static/images/`

### Add Projects via Admin Panel

1. Login to Admin Panel: http://127.0.0.1:8000/admin/
2. Go to **Projects** section
3. Click **Add Project**
4. Fill in:
   - Title
   - Description
   - Technologies (comma-separated)
   - Project Image (optional)
   - GitHub Link (optional)
   - Live Link (optional)
   - Order (for sorting)

### Add Experience via Admin Panel

1. Login to Admin Panel
2. Go to **Experience** section
3. Click **Add Experience**
4. Fill in:
   - Company Name
   - Position
   - Duration
   - Description
   - Check "Is Current" if it's your current job
   - Order (for sorting)

### Add Skills via Admin Panel

1. Login to Admin Panel
2. Go to **Skills** section
3. Click **Add Skill**
4. Fill in:
   - Skill Name (e.g., "React")
   - Icon Class (Font Awesome class, e.g., "fab fa-react")
   - Order (for sorting)

### Customize Colors

Edit `portfolio/static/css/style.css` and modify the CSS variables:

```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #8b5cf6;
  --accent-color: #ec4899;
  --dark-bg: #0f172a;
  --light-bg: #f8fafc;
  --text-dark: #1e293b;
  --text-light: #64748b;
}
```

## File Structure

```
portfolio_site/
├── manage.py
├── requirements.txt
├── db.sqlite3
├── portfolio_site/
│   ├── __init__.py
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── portfolio/
│   ├── migrations/
│   ├── static/
│   │   ├── css/
│   │   │   └── style.css
│   │   ├── js/
│   │   │   └── script.js
│   │   └── images/
│   │       └── logos/
│   ├── templates/
│   │   └── portfolio/
│   │       └── index.html
│   ├── admin.py
│   ├── apps.py
│   ├── models.py
│   ├── urls.py
│   ├── views.py
│   └── __init__.py
```

## Key Animations

- **Fade In**: Elements animate into view as you scroll
- **Slide Effects**: Smooth slide-in animations for sections
- **Hover Effects**: Interactive hover animations on cards and links
- **Float Animation**: Floating elements for visual interest
- **Pulse Animation**: Pulsing effects on profile image
- **Scroll to Top**: Floating button to quickly return to top

## Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px to 1023px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## Deployment

### Static Files Collection

Before deploying, collect all static files:

```bash
python manage.py collectstatic
```

### For Production

1. Set `DEBUG = False` in `settings.py`
2. Update `ALLOWED_HOSTS` with your domain
3. Use a production database (PostgreSQL recommended)
4. Use a production web server (Gunicorn + Nginx)
5. Set a secure `SECRET_KEY`

## Future Enhancements

- Blog section
- Testimonials/Reviews
- Download resume functionality
- Dark mode toggle
- Multi-language support
- Email notifications

## Support

For issues or questions, please reach out via the contact form on your portfolio website.

---

**Happy Coding!** 🚀
