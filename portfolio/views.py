from django.shortcuts import render
from .models import Skill, Project, Experience, SocialMedia

def portfolio_home(request):
    skills = Skill.objects.all()
    projects = Project.objects.all()[:6]
    experiences = Experience.objects.all()
    social_media = SocialMedia.objects.all()
    
    context = {
        'skills': skills,
        'projects': projects,
        'experiences': experiences,
        'social_media': social_media,
    }
    
    return render(request, 'portfolio/index.html', context)
