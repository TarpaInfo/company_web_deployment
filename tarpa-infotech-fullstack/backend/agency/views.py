from rest_framework import generics, status, viewsets
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import (
    SiteSetting,
    PageSEO,
    Metric,
    GrowthStep,
    Service,
    PortfolioProject,
    Testimonial,
    FAQ,
    QuoteRequest,
)
from .serializers import (
    SiteSettingSerializer,
    PageSEOSerializer,
    MetricSerializer,
    GrowthStepSerializer,
    ServiceSerializer,
    PortfolioProjectSerializer,
    TestimonialSerializer,
    FAQSerializer,
    QuoteRequestSerializer,
)

from .models import BlogPost
from .serializers import BlogPostSerializer


class SiteBootstrapView(APIView):
    def get(self, request, *args, **kwargs):
        setting = SiteSetting.objects.first() or SiteSetting.objects.create()
        context = {"request": request}

        return Response(
            {
                "settings": SiteSettingSerializer(setting, context=context).data,
                "metrics": MetricSerializer(Metric.objects.all(), many=True).data,
                "journey": GrowthStepSerializer(GrowthStep.objects.all(), many=True).data,
                "services": ServiceSerializer(Service.objects.filter(is_active=True), many=True).data,
                "projects": PortfolioProjectSerializer(
                    PortfolioProject.objects.filter(is_featured=True), many=True, context=context
                ).data,
                "testimonials": TestimonialSerializer(Testimonial.objects.filter(is_active=True), many=True).data,
                "faqs": FAQSerializer(FAQ.objects.filter(is_active=True), many=True).data,
            }
        )


class PageSEODetailView(APIView):
    def get(self, request, page_key):
        seo = PageSEO.objects.filter(page_key=page_key).first()
        if not seo:
            return Response({})
        return Response(PageSEOSerializer(seo, context={"request": request}).data)


class ServiceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Service.objects.filter(is_active=True)
    serializer_class = ServiceSerializer
    lookup_field = "slug"


class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = PortfolioProject.objects.filter(is_featured=True)
    serializer_class = PortfolioProjectSerializer
    lookup_field = "slug"


class QuoteRequestCreateView(generics.CreateAPIView):
    queryset = QuoteRequest.objects.all()
    serializer_class = QuoteRequestSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        instance = serializer.save()
        return Response(
            {
                "message": "Proposal request received! Our Kathmandu engineering team will contact you within 4 business hours.",
                "quote": QuoteRequestSerializer(instance).data,
            },
            status=status.HTTP_201_CREATED,
        )

class BlogPostViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = BlogPost.objects.filter(is_published=True)
    serializer_class = BlogPostSerializer
    lookup_field = "slug"