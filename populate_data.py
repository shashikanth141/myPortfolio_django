"""
Sample data population script for portfolio
Run this after migrations to populate sample data
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'portfolio_site.settings')
django.setup()

from portfolio.models import Skill, Project, Experience, SocialMedia

def populate_skills():
    """Add sample skills to database"""
    skills_data = [
        {'name': 'HTML', 'icon_class': 'fab fa-html5', 'order': 1},
        {'name': 'CSS', 'icon_class': 'fab fa-css3-alt', 'order': 2},
        {'name': 'JavaScript', 'icon_class': 'fab fa-js-square', 'order': 3},
        {'name': 'Python', 'icon_class': 'fab fa-python', 'order': 4},
        {'name': 'ReactJS', 'icon_class': 'fab fa-react', 'order': 5},
        {'name': 'Node.js', 'icon_class': 'fab fa-node-js', 'order': 6},
        {'name': 'MongoDB', 'icon_class': 'fas fa-database', 'order': 7},
        {'name': 'SQL', 'icon_class': 'fas fa-table', 'order': 8},
    ]
    
    for skill in skills_data:
        Skill.objects.get_or_create(
            name=skill['name'],
            defaults={'icon_class': skill['icon_class'], 'order': skill['order']}
        )
    
    print(f"✓ Added {len(skills_data)} skills")

def populate_projects():
    """Add sample projects to database"""
    projects_data = [
        {
            'title': 'E-Commerce Platform',
            'description': 'A full-stack e-commerce application with product catalog, shopping cart, and payment integration.',
            'technologies': 'React, Node.js, MongoDB',
            'order': 1,
        },
        {
            'title': 'Task Management App',
            'description': 'A responsive task management application with real-time updates and user authentication.',
            'technologies': 'React, Firebase, CSS3',
            'order': 2,
        },
        {
            'title': 'Weather Dashboard',
            'description': 'A beautiful weather application that displays current weather and forecasts with smooth animations.',
            'technologies': 'JavaScript, APIs, HTML/CSS',
            'order': 3,
        },
    ]
    
    for project in projects_data:
        Project.objects.get_or_create(
            title=project['title'],
            defaults={
                'description': project['description'],
                'technologies': project['technologies'],
                'order': project['order'],
            }
        )
    
    print(f"✓ Added {len(projects_data)} projects")

def populate_experiences():
    """Add sample experiences to database"""
    experiences_data = [
        {
            'company_name': 'Tech Innovations Inc.',
            'position': 'Senior Frontend Developer',
            'duration': 'Jan 2023 - Present',
            'description': 'Leading frontend development team in building scalable React applications. Mentoring junior developers and implementing best practices for code quality.',
            'is_current': True,
            'order': 1,
        },
        {
            'company_name': 'Web Solutions Ltd.',
            'position': 'Full Stack Developer',
            'duration': 'Jun 2021 - Dec 2022',
            'description': 'Developed and maintained full-stack web applications using React and Node.js. Implemented responsive designs and optimized database queries for better performance.',
            'is_current': False,
            'order': 2,
        },
        {
            'company_name': 'Digital Creatives Co.',
            'position': 'Junior Web Developer',
            'duration': 'Jan 2021 - May 2021',
            'description': 'Started my career building static and dynamic websites. Learned HTML, CSS, JavaScript, and basic backend concepts.',
            'is_current': False,
            'order': 3,
        },
    ]
    
    for exp in experiences_data:
        Experience.objects.get_or_create(
            position=exp['position'],
            company_name=exp['company_name'],
            defaults={
                'duration': exp['duration'],
                'description': exp['description'],
                'is_current': exp['is_current'],
                'order': exp['order'],
            }
        )
    
    print(f"✓ Added {len(experiences_data)} experiences")

def populate_social_media():
    """Add social media links to database"""
    social_data = [
        {
            'platform': 'LinkedIn',
            'url': 'https://linkedin.com/in/yourprofile',
            'icon': 'fab fa-linkedin',
        },
        {
            'platform': 'GitHub',
            'url': 'https://github.com/yourprofile',
            'icon': 'fab fa-github',
        },
        {
            'platform': 'Facebook',
            'url': 'https://facebook.com/yourprofile',
            'icon': 'fab fa-facebook',
        },
        {
            'platform': 'Twitter',
            'url': 'https://twitter.com/yourprofile',
            'icon': 'fab fa-twitter',
        },
    ]
    
    for social in social_data:
        SocialMedia.objects.get_or_create(
            platform=social['platform'],
            defaults={'url': social['url'], 'icon': social['icon']}
        )
    
    print(f"✓ Added {len(social_data)} social media links")

if __name__ == '__main__':
    print("Populating database with sample data...\n")
    populate_skills()
    populate_projects()
    populate_experiences()
    populate_social_media()
    print("\n✓ Database populated successfully!")
    print("\nNext steps:")
    print("1. Go to http://127.0.0.1:8000/admin/")
    print("2. Login with your superuser credentials")
    print("3. Edit the data to match your information")
