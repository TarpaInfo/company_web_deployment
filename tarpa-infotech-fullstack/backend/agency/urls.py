from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    SiteBootstrapView,
    PageSEODetailView,
    ServiceViewSet,
    ProjectViewSet,
    BlogPostViewSet,
    QuoteRequestCreateView,
)

router = DefaultRouter()
router.register(r"services", ServiceViewSet, basename="service")
router.register(r"projects", ProjectViewSet, basename="project")
router.register(r"blog", BlogPostViewSet, basename="blog")

urlpatterns = [
    path("bootstrap/", SiteBootstrapView.as_view(), name="site-bootstrap"),
    path("seo/<str:page_key>/", PageSEODetailView.as_view(), name="page-seo"),
    path("quotes/", QuoteRequestCreateView.as_view(), name="quote-create"),
    path("", include(router.urls)),
]