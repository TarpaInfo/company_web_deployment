from django.db.models import Sum
from .models import QuoteRequest, Service, PortfolioProject, BlogPost


def unread_quotes_badge(request):
    count = QuoteRequest.objects.filter(is_contacted=False).count()
    return str(count) if count > 0 else None


def dashboard_callback(request, context):
    total_quotes = QuoteRequest.objects.count()
    pending_quotes = QuoteRequest.objects.filter(is_contacted=False).count()
    usd_pipeline = (
        QuoteRequest.objects.filter(currency="USD").aggregate(total=Sum("estimated_total"))["total"]
        or 0
    )
    active_services = Service.objects.filter(is_active=True).count()
    featured_projects = PortfolioProject.objects.filter(is_featured=True).count()
    published_posts = BlogPost.objects.filter(is_published=True).count()
    recent_quotes = QuoteRequest.objects.all()[:6]

    context.update(
        {
            "kpi_cards": [
                {
                    "title": "Pending Quote Leads",
                    "value": pending_quotes,
                    "subtitle": f"{total_quotes} total inquiries received",
                    "accent": "text-[#FF4D1C]",
                },
                {
                    "title": "USD Quote Pipeline",
                    "value": f"${usd_pipeline:,.0f}",
                    "subtitle": "Estimated value from USD proposals",
                    "accent": "text-emerald-400",
                },
                {
                    "title": "Published Insights",
                    "value": published_posts,
                    "subtitle": f"{featured_projects} featured portfolio case studies",
                    "accent": "text-sky-400",
                },
                {
                    "title": "Active Service Packages",
                    "value": active_services,
                    "subtitle": "Live on Next.js frontend & estimator",
                    "accent": "text-amber-400",
                },
            ],
            "recent_quotes": recent_quotes,
        }
    )
    return context