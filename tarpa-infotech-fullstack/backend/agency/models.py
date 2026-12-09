from django.db import models


class SEOMixin(models.Model):
    meta_title = models.CharField(
        max_length=160,
        blank=True,
        help_text="Custom SEO title (60–70 chars recommended). Leave blank to auto-generate.",
    )
    meta_description = models.TextField(
        max_length=320,
        blank=True,
        help_text="Custom SEO description (150–160 chars recommended).",
    )
    meta_keywords = models.CharField(
        max_length=255,
        blank=True,
        help_text="Comma-separated keywords, e.g. Web Development Nepal, Next.js Agency",
    )
    og_image = models.ImageField(
        upload_to="seo/",
        blank=True,
        null=True,
        help_text="Optional social share preview image (1200x630px). Falls back to logo.",
    )

    class Meta:
        abstract = True


class SiteSetting(SEOMixin):
    company_name = models.CharField(max_length=120, default="Tarpa Infotech")
    legal_name = models.CharField(max_length=160, default="Tarpa Infotech Pvt. Ltd.")
    tagline = models.CharField(max_length=255, default="Inspiring vision into reality.")
    sub_headline = models.TextField(
        default="We craft lightning-fast Next.js web platforms, distinctive brand identities, and high-converting digital experiences from Kathmandu to the world."
    )
    logo = models.ImageField(upload_to="branding/", blank=True, null=True)
    favicon = models.ImageField(
        upload_to="branding/",
        blank=True,
        null=True,
        help_text="Browser tab favicon (PNG, JPG, or ICO). Falls back to logo if empty.",
    )
    location = models.CharField(max_length=200, default="Kageshwori Manohara, Kathmandu, Nepal")
    phone = models.CharField(max_length=50, default="+977 980 0000000")
    email = models.EmailField(default="hello@tarpainfotech.com")
    usd_to_npr_rate = models.DecimalField(max_digits=8, decimal_places=2, default=135.00)
    linkedin_url = models.URLField(blank=True, default="https://linkedin.com")
    instagram_url = models.URLField(blank=True, default="https://instagram.com")
    facebook_url = models.URLField(blank=True, default="https://facebook.com")
    github_url = models.URLField(blank=True, default="https://github.com")

    class Meta:
        verbose_name = "Site Setting"
        verbose_name_plural = "Site Settings"

    def __str__(self):
        return self.legal_name


class PageSEO(SEOMixin):
    PAGE_CHOICES = [
        ("home", "Home Page (/)"),
        ("about", "About Page (/about)"),
        ("services", "Services Page (/services)"),
        ("work", "Portfolio / Work Page (/work)"),
        ("contact", "Contact Page (/contact)"),
    ]

    page_key = models.CharField(max_length=30, choices=PAGE_CHOICES, unique=True)

    class Meta:
        verbose_name = "Page SEO"
        verbose_name_plural = "Page SEO Settings"

    def __str__(self):
        return self.get_page_key_display()


class Metric(models.Model):
    value = models.DecimalField(max_digits=8, decimal_places=1)
    prefix = models.CharField(max_length=10, blank=True, default="")
    suffix = models.CharField(max_length=20, blank=True, default="+")
    decimals = models.PositiveSmallIntegerField(default=0)
    label = models.CharField(max_length=120)
    sublabel = models.CharField(max_length=200)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.prefix}{self.value}{self.suffix} — {self.label}"


class GrowthStep(models.Model):
    step_number = models.CharField(max_length=10, default="01")
    title = models.CharField(max_length=120)
    summary = models.CharField(max_length=200)
    detail = models.TextField()
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.step_number} — {self.title}"


class Service(SEOMixin):
    CATEGORY_CHOICES = [
        ("engineering", "Engineering"),
        ("design", "Design & Brand"),
        ("growth", "Growth & SEO"),
    ]

    slug = models.SlugField(unique=True)
    number = models.CharField(max_length=10, default="01")
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default="engineering")
    title = models.CharField(max_length=120)
    tagline = models.TextField()
    base_price_usd = models.PositiveIntegerField(default=1500)
    timeline = models.CharField(max_length=60, default="3–5 Weeks")
    deliverables = models.JSONField(
        default=list,
        help_text='JSON list of deliverable strings, e.g. ["Custom Next.js App", "SEO Setup"]',
    )
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.title


class PortfolioProject(SEOMixin):
    CATEGORY_CHOICES = [
        ("ecommerce", "E-Commerce"),
        ("travel", "Travel & Trek"),
        ("web", "Creative Websites"),
        ("branding", "Branding"),
    ]

    slug = models.SlugField(unique=True)
    title = models.CharField(max_length=150)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default="web")
    year = models.CharField(max_length=10, default="2026")
    client = models.CharField(max_length=150)
    metrics = models.CharField(max_length=100, help_text="e.g. +185% Online Orders")
    summary = models.TextField()
    tech_stack = models.JSONField(default=list, help_text='e.g. ["Next.js", "Django", "GSAP"]')
    accent_color = models.CharField(max_length=20, default="#FF4D1C")
    cover_image = models.ImageField(upload_to="portfolio/", blank=True, null=True)
    live_url = models.URLField(blank=True)
    order = models.PositiveIntegerField(default=0)
    is_featured = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "-id"]

    def __str__(self):
        return self.title


class Testimonial(models.Model):
    quote = models.TextField()
    author = models.CharField(max_length=120)
    role = models.CharField(max_length=160)
    rating = models.DecimalField(max_digits=2, decimal_places=1, default=5.0)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.author} ({self.role})"


class FAQ(models.Model):
    question = models.CharField(max_length=255)
    answer = models.TextField()
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "FAQ"
        verbose_name_plural = "FAQs"

    def __str__(self):
        return self.question


class QuoteRequest(models.Model):
    full_name = models.CharField(max_length=150)
    email = models.EmailField()
    company_name = models.CharField(max_length=150, blank=True)
    selected_services = models.JSONField(default=list)
    currency = models.CharField(max_length=10, default="USD")
    estimated_total = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    is_contacted = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.full_name} — {self.estimated_total} {self.currency}"


class BlogPost(SEOMixin):
    CATEGORY_CHOICES = [
        ("engineering", "Engineering & Architecture"),
        ("design", "UI/UX & Brand Systems"),
        ("seo", "SEO & Growth Strategy"),
        ("agency", "Agency Insights"),
    ]

    slug = models.SlugField(unique=True, max_length=200)
    title = models.CharField(max_length=200)
    category = models.CharField(max_length=30, choices=CATEGORY_CHOICES, default="engineering")
    excerpt = models.TextField(
        max_length=360,
        help_text="Short summary shown on the Blog listing cards and top of the article.",
    )
    content = models.TextField(
        help_text="Full article body. Supports Markdown headings (##, ###), bullet lists (- item), bold (**text**), and code blocks.",
    )
    cover_image = models.ImageField(upload_to="blog/", blank=True, null=True)
    author_name = models.CharField(max_length=120, default="Tarpa Engineering Team")
    author_role = models.CharField(max_length=120, default="Kathmandu Studio")
    read_time_minutes = models.PositiveSmallIntegerField(default=5)
    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)
    published_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-published_at", "-id"]
        verbose_name = "Blog Post"
        verbose_name_plural = "Blog Posts"

    def __str__(self):
        return self.title