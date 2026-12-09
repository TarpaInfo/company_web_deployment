import os
from pathlib import Path
from dotenv import load_dotenv
import logging
from django.core.exceptions import ObjectDoesNotExist
from django.db.utils import OperationalError, ProgrammingError
from django.urls import reverse_lazy

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = os.getenv("SECRET_KEY", "django-insecure-tarpa-infotech-dev-key-2026")
DEBUG = os.getenv("DEBUG", "True").lower() == "true"
ALLOWED_HOSTS = os.getenv("ALLOWED_HOSTS", "localhost,127.0.0.1").split(",")

INSTALLED_APPS = [
    "unfold",
    "unfold.contrib.filters",
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    # Third-party
    "rest_framework",
    "corsheaders",
    # Local apps
    "agency",
]

MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",
    "django.middleware.security.SecurityMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "config.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [BASE_DIR / "templates"],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.debug",
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "config.wsgi.application"

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": BASE_DIR / "db.sqlite3",
    }
}

AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]

LANGUAGE_CODE = "en-us"
TIME_ZONE = "Asia/Kathmandu"
USE_I18N = True
USE_TZ = True

STATIC_URL = "static/"
STATIC_ROOT = BASE_DIR / "staticfiles"

MEDIA_URL = "/media/"
MEDIA_ROOT = BASE_DIR / "media"

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

# CORS Configuration for Next.js Frontend
CORS_ALLOWED_ORIGINS = os.getenv(
    "CORS_ALLOWED_ORIGINS",
    "http://localhost:3000,http://127.0.0.1:3000",
).split(",")

REST_FRAMEWORK = {
    "DEFAULT_PERMISSION_CLASSES": [
        "rest_framework.permissions.AllowAny",
    ],
}

import logging
from django.core.exceptions import ObjectDoesNotExist
from django.db.utils import OperationalError, ProgrammingError

logger = logging.getLogger(__name__)


def get_brand_logo(request):
    try:
        from agency.models import SiteSetting
        setting = SiteSetting.objects.first()
        if setting and setting.logo:
            return request.build_absolute_uri(setting.logo.url)
    except (ObjectDoesNotExist, OperationalError, ProgrammingError) as exc:
        logger.debug("Brand logo lookup skipped: %s", exc)
    return None


def get_brand_favicon(request):
    try:
        from agency.models import SiteSetting
        setting = SiteSetting.objects.first()
        if setting and setting.favicon:
            return request.build_absolute_uri(setting.favicon.url)
        if setting and setting.logo:
            return request.build_absolute_uri(setting.logo.url)
    except (ObjectDoesNotExist, OperationalError, ProgrammingError) as exc:
        logger.debug("Brand favicon lookup skipped: %s", exc)
    return None

UNFOLD = {
    "SITE_TITLE": "Tarpa Infotech CMS",
    "SITE_HEADER": "Tarpa Infotech Pvt. Ltd.",
    "SITE_SUBHEADER": "Next.js + Django Agency Control Center",
    "SITE_URL": "http://localhost:3000",
    "SITE_ICON": get_brand_logo,
    "SITE_FAVICONS": [
        {
            "rel": "icon",
            "sizes": "32x32",
            "href": get_brand_favicon,
        },
    ],
    "THEME": "dark",
    "DASHBOARD_CALLBACK": "agency.dashboard.dashboard_callback",
    "COLORS": {
        "base": {
            "50": "250 250 250",
            "100": "244 244 245",
            "200": "228 228 231",
            "300": "212 212 216",
            "400": "161 161 170",
            "500": "113 113 122",
            "600": "82 82 91",
            "700": "63 63 70",
            "800": "24 24 27",
            "900": "14 14 18",
            "950": "7 7 9",
        },
        "primary": {
            "50": "255 243 239",
            "100": "255 228 219",
            "200": "255 198 179",
            "300": "255 158 128",
            "400": "255 112 67",
            "500": "255 77 28",
            "600": "230 57 12",
            "700": "191 44 8",
            "800": "153 35 6",
            "900": "122 28 5",
            "950": "69 14 2",
        },
    },
    "SIDEBAR": {
        "show_search": True,
        "show_all_applications": False,
        "navigation": [
            {
                "title": "Overview",
                "separator": True,
                "items": [
                    {
                        "title": "Dashboard",
                        "icon": "dashboard",
                        "link": reverse_lazy("admin:index"),
                    },
                    {
                        "title": "View Live Website",
                        "icon": "open_in_new",
                        "link": "http://localhost:3000",
                    },
                ],
            },
            {
                "title": "Leads & Revenue",
                "separator": True,
                "items": [
                    {
                        "title": "Quote Requests",
                        "icon": "request_quote",
                        "link": reverse_lazy("admin:agency_quoterequest_changelist"),
                        "badge": "agency.dashboard.unread_quotes_badge",
                    },
                ],
            },
            {
                "title": "Content & Portfolio",
                "separator": True,
                "items": [
                    {
                        "title": "Services & Pricing",
                        "icon": "layers",
                        "link": reverse_lazy("admin:agency_service_changelist"),
                    },
                    {
                        "title": "Portfolio Projects",
                        "icon": "work",
                        "link": reverse_lazy("admin:agency_portfolioproject_changelist"),
                    },
                    {
                        "title": "Blog / Insights",
                        "icon": "article",
                        "link": reverse_lazy("admin:agency_blogpost_changelist"),
                    },
                    {
                        "title": "Client Testimonials",
                        "icon": "reviews",
                        "link": reverse_lazy("admin:agency_testimonial_changelist"),
                    },
                    {
                        "title": "FAQs",
                        "icon": "quiz",
                        "link": reverse_lazy("admin:agency_faq_changelist"),
                    },
                ],
            },
            {
                "title": "Brand, Metrics & SEO",
                "separator": True,
                "items": [
                    {
                        "title": "Site Settings & Logo",
                        "icon": "settings",
                        "link": reverse_lazy("admin:agency_sitesetting_changelist"),
                    },
                    {
                        "title": "Page SEO Controls",
                        "icon": "travel_explore",
                        "link": reverse_lazy("admin:agency_pageseo_changelist"),
                    },
                    {
                        "title": "Key Metrics",
                        "icon": "monitoring",
                        "link": reverse_lazy("admin:agency_metric_changelist"),
                    },
                    {
                        "title": "Growth Blueprint",
                        "icon": "route",
                        "link": reverse_lazy("admin:agency_growthstep_changelist"),
                    },
                ],
            },
        ],
    },
}