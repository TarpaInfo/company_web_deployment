import os
import requests
from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from .models import BlogPost, SiteSetting, Service, PortfolioProject, Testimonial, FAQ, BlogPost

NEXT_REVALIDATE_URL = os.getenv("NEXT_REVALIDATE_URL", "http://localhost:3000/api/revalidate")
REVALIDATE_SECRET = os.getenv("REVALIDATE_SECRET", "tarpa-secret-token")

@receiver([post_save, post_delete], sender=SiteSetting)
@receiver([post_save, post_delete], sender=Service)
@receiver([post_save, post_delete], sender=PortfolioProject)
@receiver([post_save, post_delete], sender=Testimonial)
@receiver([post_save, post_delete], sender=FAQ)
def trigger_nextjs_revalidation(sender, instance, **kwargs):
    tag_map = {
        "SiteSetting": "bootstrap",
        "Service": "services",
        "PortfolioProject": "projects",
        "Testimonial": "bootstrap",
        "FAQ": "bootstrap",
    }
    tag = tag_map.get(sender.__name__, "bootstrap")
    try:
        requests.post(
            NEXT_REVALIDATE_URL,
            json={"secret": REVALIDATE_SECRET, "tag": tag},
            timeout=2,
        )
    except requests.RequestException:
        pass

@receiver([post_save, post_delete], sender=BlogPost)
def revalidate_blog_cache(sender, instance, **kwargs):
    try:
        requests.post(
            NEXT_REVALIDATE_URL,
            json={"secret": REVALIDATE_SECRET, "tag": "blog"},
            timeout=2,
        )
    except requests.RequestException:
        pass