from rest_framework import serializers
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
    BlogPost,
)


class SiteSettingSerializer(serializers.ModelSerializer):
    logo_url = serializers.SerializerMethodField()
    favicon_url = serializers.SerializerMethodField()
    og_image_url = serializers.SerializerMethodField()

    class Meta:
        model = SiteSetting
        fields = [
            "company_name",
            "legal_name",
            "tagline",
            "sub_headline",
            "logo_url",
            "favicon_url",
            "meta_title",
            "meta_description",
            "meta_keywords",
            "og_image_url",
            "location",
            "phone",
            "email",
            "usd_to_npr_rate",
            "linkedin_url",
            "instagram_url",
            "facebook_url",
            "github_url",
        ]

    def _abs_url(self, file_field):
        request = self.context.get("request")
        if file_field:
            return request.build_absolute_uri(file_field.url) if request else file_field.url
        return None

    def get_logo_url(self, obj):
        return self._abs_url(obj.logo)

    def get_favicon_url(self, obj):
        return self._abs_url(obj.favicon) or self._abs_url(obj.logo)

    def get_og_image_url(self, obj):
        return self._abs_url(obj.og_image) or self._abs_url(obj.logo)


class PageSEOSerializer(serializers.ModelSerializer):
    og_image_url = serializers.SerializerMethodField()

    class Meta:
        model = PageSEO
        fields = ["page_key", "meta_title", "meta_description", "meta_keywords", "og_image_url"]

    def get_og_image_url(self, obj):
        request = self.context.get("request")
        if obj.og_image:
            return request.build_absolute_uri(obj.og_image.url) if request else obj.og_image.url
        return None


class MetricSerializer(serializers.ModelSerializer):
    class Meta:
        model = Metric
        fields = ["id", "value", "prefix", "suffix", "decimals", "label", "sublabel"]


class GrowthStepSerializer(serializers.ModelSerializer):
    class Meta:
        model = GrowthStep
        fields = ["id", "step_number", "title", "summary", "detail"]


class ServiceSerializer(serializers.ModelSerializer):
    category_label = serializers.CharField(source="get_category_display", read_only=True)

    class Meta:
        model = Service
        fields = [
            "id",
            "slug",
            "number",
            "category",
            "category_label",
            "title",
            "tagline",
            "base_price_usd",
            "timeline",
            "deliverables",
            "meta_title",
            "meta_description",
            "meta_keywords",
        ]


class PortfolioProjectSerializer(serializers.ModelSerializer):
    category_label = serializers.CharField(source="get_category_display", read_only=True)
    cover_image_url = serializers.SerializerMethodField()

    class Meta:
        model = PortfolioProject
        fields = [
            "id",
            "slug",
            "title",
            "category",
            "category_label",
            "year",
            "client",
            "metrics",
            "summary",
            "tech_stack",
            "accent_color",
            "cover_image_url",
            "live_url",
            "meta_title",
            "meta_description",
            "meta_keywords",
        ]

    def get_cover_image_url(self, obj):
        request = self.context.get("request")
        if obj.cover_image and request:
            return request.build_absolute_uri(obj.cover_image.url)
        return None


class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = ["id", "quote", "author", "role", "rating"]


class FAQSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQ
        fields = ["id", "question", "answer"]


class QuoteRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuoteRequest
        fields = [
            "id",
            "full_name",
            "email",
            "company_name",
            "selected_services",
            "currency",
            "estimated_total",
            "notes",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]

class BlogPostSerializer(serializers.ModelSerializer):
    category_label = serializers.CharField(source="get_category_display", read_only=True)
    cover_image_url = serializers.SerializerMethodField()
    og_image_url = serializers.SerializerMethodField()

    class Meta:
        model = BlogPost
        fields = [
            "id",
            "slug",
            "title",
            "category",
            "category_label",
            "excerpt",
            "content",
            "cover_image_url",
            "author_name",
            "author_role",
            "read_time_minutes",
            "is_featured",
            "published_at",
            "updated_at",
            "meta_title",
            "meta_description",
            "meta_keywords",
            "og_image_url",
        ]

    def _abs_url(self, file_field):
        request = self.context.get("request")
        if file_field:
            return request.build_absolute_uri(file_field.url) if request else file_field.url
        return None

    def get_cover_image_url(self, obj):
        return self._abs_url(obj.cover_image)

    def get_og_image_url(self, obj):
        return self._abs_url(obj.og_image) or self._abs_url(obj.cover_image)