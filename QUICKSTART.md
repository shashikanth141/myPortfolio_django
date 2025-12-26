# Quick Start Guide - MyPortfolio

## Step 1: Setup (One-time)

### Open PowerShell/Command Prompt and navigate to the project:

```powershell
cd "c:\Users\vshas\OneDrive\Desktop\django practices\MyPortfolio\portfolio_site"
```

### Create Virtual Environment:

```powershell
python -m venv venv
```

### Activate Virtual Environment:

```powershell
venv\Scripts\activate
```

### Install Dependencies:

```powershell
pip install -r requirements.txt
```

### Run Migrations:

```powershell
python manage.py migrate
```

### Create Superuser (Admin Account):

```powershell
python manage.py createsuperuser
```

Follow the prompts. Example:

- Username: admin
- Email: admin@example.com
- Password: (enter a strong password)

### Populate Sample Data (Optional):

```powershell
python populate_data.py
```

---

## Step 2: Run the Server

```powershell
python manage.py runserver
```

You should see:

```
Starting development server at http://127.0.0.1:8000/
```

---

## Step 3: Access Your Portfolio

- **Portfolio Website**: http://127.0.0.1:8000/
- **Admin Panel**: http://127.0.0.1:8000/admin/

---

## Step 4: Customize Your Portfolio

### Option A: Edit HTML Template

Open `portfolio\templates\portfolio\index.html` and update:

- Your name
- Bio/description
- Email, phone, location
- Social media links
- Profile image URL

### Option B: Use Admin Panel (Recommended)

1. Go to http://127.0.0.1:8000/admin/
2. Login with your superuser credentials
3. Edit:
   - **Skills**: Add your technical skills
   - **Projects**: Add your projects
   - **Experience**: Add your work history
   - **Social Media**: Update your social links

---

## Common Commands

### Stop Server:

Press `Ctrl + C` in the terminal

### Deactivate Virtual Environment:

```powershell
deactivate
```

### Reactivate Virtual Environment (for future sessions):

```powershell
venv\Scripts\activate
```

### Create Django Superuser:

```powershell
python manage.py createsuperuser
```

### Collect Static Files (before deployment):

```powershell
python manage.py collectstatic
```

### Create Backup of Database:

```powershell
# Windows
copy db.sqlite3 db.sqlite3.backup
```

---

## Customization Tips

### Change Colors

Edit `portfolio/static/css/style.css` and modify the CSS variables at the top:

```css
:root {
  --primary-color: #6366f1; /* Main color */
  --secondary-color: #8b5cf6; /* Secondary color */
  --accent-color: #ec4899; /* Accent color */
}
```

### Change Fonts

Edit the `font-family` in the CSS file

### Add Your Profile Image

1. Save your image in `portfolio/static/images/`
2. Update the image path in the HTML or admin panel

### Add Social Media Links

1. Go to Admin Panel > Social Media
2. Add your social media profiles with correct URLs and icons

---

## Troubleshooting

### Virtual Environment not found:

```powershell
python -m venv venv
venv\Scripts\activate
```

### Port 8000 already in use:

```powershell
python manage.py runserver 8001
```

Then access at http://127.0.0.1:8001/

### Database errors:

```powershell
python manage.py migrate
```

### Dependencies not installed:

```powershell
pip install -r requirements.txt --upgrade
```

---

## Project Structure

```
portfolio_site/
├── manage.py                 # Django management script
├── populate_data.py         # Sample data loader
├── requirements.txt         # Python dependencies
├── db.sqlite3              # SQLite database
├── README.md               # Full documentation
├── QUICKSTART.md           # This file
├── portfolio_site/         # Django project folder
│   ├── settings.py         # Project settings
│   ├── urls.py            # URL routing
│   └── wsgi.py            # WSGI configuration
└── portfolio/              # Django app folder
    ├── migrations/        # Database migrations
    ├── static/           # CSS, JS, Images
    │   ├── css/
    │   │   └── style.css
    │   ├── js/
    │   │   └── script.js
    │   └── images/
    ├── templates/        # HTML templates
    │   └── portfolio/
    │       └── index.html
    ├── models.py         # Database models
    ├── views.py          # View logic
    ├── admin.py          # Admin configuration
    └── urls.py          # App-level URLs
```

---

## Next Steps After Setup

1. ✅ Update your personal information in the template
2. ✅ Add your projects via admin panel
3. ✅ Add your work experience via admin panel
4. ✅ Update your social media links
5. ✅ Test responsive design (use F12 to open DevTools)
6. ✅ Share your portfolio with others!

---

## Need Help?

Refer to the full `README.md` file for more detailed information about features, customization, and deployment.

Good luck with your portfolio! 🚀
