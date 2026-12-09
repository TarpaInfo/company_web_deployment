from django.contrib import admin
from django.utils.html import format_html
from unfold.admin import ModelAdmin
from unfold.decorators import display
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


@admin.register(SiteSetting)
class SiteSettingAdmin(ModelAdmin):
    list_display = ("logo_preview", "legal_name", "email", "phone", "usd_to_npr_rate")
    fieldsets = (
        ("Brand & Favicon", {"fields": ("company_name", "legal_name", "tagline", "sub_headline", "logo", "favicon")}),
        ("Default Global SEO", {"fields": ("meta_title", "meta_description", "meta_keywords", "og_image")}),
        ("Contact & Currency", {"fields": ("location", "phone", "email", "usd_to_npr_rate")}),
        ("Social Links", {"fields": ("linkedin_url", "instagram_url", "facebook_url", "github_url")}),
    )

    @display(description="Logo")
    def logo_preview(self, obj):
        if obj.logo:
            return format_html(
                '<img src="{}" style="height:36px;width:36px;object-fit:contain;border-radius:6px;background:#070709;padding:2px;" />',
                obj.logo.url,
            )
        return "—"


@admin.register(PageSEO)
class PageSEOAdmin(ModelAdmin):
    list_display = ("page_key", "meta_title", "meta_keywords")


@admin.register(Metric)
class MetricAdmin(ModelAdmin):
    list_display = ("label", "prefix", "value", "suffix", "order")
    list_editable = ("order",)


@admin.register(GrowthStep)
class GrowthStepAdmin(ModelAdmin):
    list_display = ("step_number", "title", "summary", "order")
    list_editable = ("order",)


@admin.register(Service)
class ServiceAdmin(ModelAdmin):
    list_display = ("number", "title", "category", "base_price_usd", "timeline", "order", "is_active")
    list_filter = ("category", "is_active")
    list_editable = ("base_price_usd", "order", "is_active")
    search_fields = ("title", "tagline")
    prepopulated_fields = {"slug": ("title",)}
    fieldsets = (
        ("Service Details", {"fields": ("slug", "number", "category", "title", "tagline", "base_price_usd", "timeline", "deliverables", "order", "is_active")}),
        ("SEO Metadata", {"fields": ("meta_title", "meta_description", "meta_keywords", "og_image")}),
    )


@admin.register(PortfolioProject)
class PortfolioProjectAdmin(ModelAdmin):
    list_display = ("cover_preview", "title", "category", "client", "metrics", "year", "order", "is_featured")
    list_filter = ("category", "is_featured")
    list_editable = ("order", "is_featured")
    search_fields = ("title", "client", "summary")
    prepopulated_fields = {"slug": ("title",)}
    fieldsets = (
        ("Project Details", {"fields": ("slug", "title", "category", "year", "client", "metrics", "summary", "tech_stack", "accent_color", "cover_image", "live_url", "order", "is_featured")}),
        ("SEO Metadata", {"fields": ("meta_title", "meta_description", "meta_keywords", "og_image")}),
    )

    @display(description="Cover")
    def cover_preview(self, obj):
        if obj.cover_image:
            return format_html(
                '<img src="{}" style="height:40px;width:64px;object-fit:cover;border-radius:6px;" />',
                obj.cover_image.url,
            )
        return "—"


@admin.register(BlogPost)
class BlogPostAdmin(ModelAdmin):
    list_display = ("cover_preview", "title", "category", "author_name", "read_time_minutes", "is_featured", "is_published", "published_at")
    list_filter = ("category", "is_published", "is_featured", "published_at")
    list_editable = ("is_featured", "is_published", "read_time_minutes")
    search_fields = ("title", "excerpt", "content")
    prepopulated_fields = {"slug": ("title",)}
    fieldsets = (
        ("Article Content", {"fields": ("title", "slug", "category", "cover_image", "excerpt", "content")}),
        ("Author & Publishing", {"fields": ("author_name", "author_role", "read_time_minutes", "is_featured", "is_published")}),
        ("SEO Metadata", {"fields": ("meta_title", "meta_description", "meta_keywords", "og_image")}),
    )

    @display(description="Cover")
    def cover_preview(self, obj):
        if obj.cover_image:
            return format_html(
                '<img src="{}" style="height:40px;width:64px;object-fit:cover;border-radius:6px;" />',
                obj.cover_image.url,
            )
        return "—"


@admin.register(Testimonial)
class TestimonialAdmin(ModelAdmin):
    list_display = ("author", "role", "rating", "order", "is_active")
    list_editable = ("order", "is_active")


@admin.register(FAQ)
class FAQAdmin(ModelAdmin):
    list_display = ("question", "order", "is_active")
    list_editable = ("order", "is_active")


@admin.register(QuoteRequest)
class QuoteRequestAdmin(ModelAdmin):
    list_display = ("full_name", "email", "company_name", "estimated_total", "currency", "is_contacted", "created_at")
    list_filter = ("is_contacted", "currency", "created_at")
    list_editable = ("is_contacted",)
    search_fields = ("full_name", "email", "company_name")
    readonly_fields = ("created_at",)