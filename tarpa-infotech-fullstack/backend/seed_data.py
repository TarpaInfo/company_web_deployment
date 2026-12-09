"""
Run `python seed_data.py` inside backend/ after running migrations to populate
Tarpa Infotech Pvt. Ltd. initial services, metrics, projects, testimonials, and FAQs.
"""
import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()

from agency.models import (
    SiteSetting,
    Metric,
    GrowthStep,
    Service,
    PortfolioProject,
    Testimonial,
    FAQ,
)


def run():
    SiteSetting.objects.get_or_create(
        id=1,
        defaults={
            "company_name": "Tarpa Infotech",
            "legal_name": "Tarpa Infotech Pvt. Ltd.",
            "tagline": "Inspiring vision into reality.",
            "sub_headline": "Tarpa Infotech Pvt. Ltd. transforms ambitious ideas into high-converting Next.js websites, distinctive brand systems, and scalable Django platforms.",
            "location": "Kageshwori Manohara, Kathmandu, Nepal",
            "phone": "+977 980 0000000",
            "email": "hello@tarpainfotech.com",
            "usd_to_npr_rate": 135.00,
        },
    )

    if not Metric.objects.exists():
        Metric.objects.bulk_create([
            Metric(value=50, prefix="$", suffix="M+", decimals=0, label="Client Revenue Generated", sublabel="Measurable commercial impact across global deployments", order=1),
            Metric(value=3, prefix="", suffix="x", decimals=0, label="Faster Launch Velocity", sublabel="Modular Next.js + Django architecture & senior execution", order=2),
            Metric(value=120, prefix="", suffix="+", decimals=0, label="Projects Shipped Worldwide", sublabel="Across Nepal, USA, Europe, Australia & Middle East", order=3),
            Metric(value=4.9, prefix="", suffix=" / 5 ★", decimals=1, label="Verified Client Rating", sublabel="Long-term retention & 94% referral-driven partnerships", order=4),
        ])

    if not GrowthStep.objects.exists():
        GrowthStep.objects.bulk_create([
            GrowthStep(step_number="01", title="Build Customer Trust", summary="First impressions happen in 50ms.", detail="Authoritative brand identities and ultra-clean interfaces that position you as the category leader.", order=1),
            GrowthStep(step_number="02", title="Help People Find You", summary="Dominate high-intent search.", detail="Semantic Next.js SSR architecture, Core Web Vitals tuning, and targeted SEO acquisition.", order=2),
            GrowthStep(step_number="03", title="Turn Visitors Into Enquiries", summary="Frictionless UX engineered for action.", detail="Persuasive hierarchy and interactive touchpoints that convert browsers into qualified leads.", order=3),
            GrowthStep(step_number="04", title="Turn Enquiries Into Customers", summary="Reliability that closes deals.", detail="Sub-second load speeds and intuitive Django-powered workflows eliminate buyer hesitation.", order=4),
            GrowthStep(step_number="05", title="Business Growth", summary="Compounding digital equity.", detail="Scalable APIs, analytics telemetry, and continuous CRO as your revenue multiplies.", order=5),
        ])

    if not Service.objects.exists():
        Service.objects.bulk_create([
            Service(
                slug="web-development",
                number="01",
                category="engineering",
                title="Web Development",
                tagline="Custom Next.js, React & Django platforms built for sub-second speed.",
                base_price_usd=1800,
                timeline="3–5 Weeks",
                deliverables=["Next.js & React Frontend", "Django REST API & Admin CMS", "Payment Gateway Integration", "GSAP Motion Choreography", "99+ Lighthouse Performance"],
                order=1,
            ),
            Service(
                slug="brand-identity",
                number="02",
                category="design",
                title="Brand Identity",
                tagline="Distinctive visual systems that command authority and build lasting equity.",
                base_price_usd=1200,
                timeline="2–3 Weeks",
                deliverables=["Brand Positioning Strategy", "Primary & Responsive Logo Suite", "Typography & Color Tokens", "Packaging & Print Systems", "Brand Guidelines Book"],
                order=2,
            ),
            Service(
                slug="ui-ux-engineering",
                number="03",
                category="design",
                title="UI/UX Engineering",
                tagline="Intuitive product interfaces, wireframes, and scalable Figma design systems.",
                base_price_usd=1400,
                timeline="2–4 Weeks",
                deliverables=["User Journey Audits", "Interactive Figma Prototypes", "Component Token Libraries", "SaaS & Mobile App UX", "Conversion Flow Testing"],
                order=3,
            ),
            Service(
                slug="digital-marketing",
                number="04",
                category="growth",
                title="Digital Marketing",
                tagline="Data-backed acquisition funnels engineered to turn attention into pipeline.",
                base_price_usd=900,
                timeline="Ongoing / Monthly",
                deliverables=["Meta & Google Search Ads", "Conversion Rate Optimization", "GA4 & Server-Side Tracking", "Social Growth Strategy", "B2B Lead Funnels"],
                order=4,
            ),
            Service(
                slug="seo-optimization",
                number="05",
                category="growth",
                title="SEO Optimization",
                tagline="Technical search dominance and structured authority that compounds organically.",
                base_price_usd=800,
                timeline="4–8 Weeks",
                deliverables=["Technical Crawl & Vitals Audit", "JSON-LD Structured Schema", "Keyword Cluster Architecture", "On-Page Semantic Tuning", "Local & Global Authority"],
                order=5,
            ),
            Service(
                slug="cloud-hosting",
                number="06",
                category="engineering",
                title="Domain & Cloud Hosting",
                tagline="Enterprise AWS/Cloudflare edge infrastructure with 99.9% uptime.",
                base_price_usd=450,
                timeline="48 Hours Setup",
                deliverables=["Cloudflare Edge CDN & WAF", "Docker & CI/CD Pipelines", "SSL, DDoS & Daily Backups", "Domain & Workspace Email", "24/7 Uptime Monitoring"],
                order=6,
            ),
        ])

    if not PortfolioProject.objects.exists():
        PortfolioProject.objects.bulk_create([
            PortfolioProject(
                slug="himalayan-peak-roasters",
                title="Himalayan Peak Roasters",
                category="ecommerce",
                year="2026",
                client="Himalayan Peak Agro Pvt. Ltd.",
                metrics="+185% Online Orders",
                summary="Direct-to-consumer specialty coffee storefront built with Next.js & Django REST, featuring subscription billing and edge-cached checkout.",
                tech_stack=["Next.js", "React", "Django", "GSAP", "Stripe / eSewa"],
                accent_color="#FF4D1C",
                order=1,
            ),
            PortfolioProject(
                slug="everest-alpine-aviation",
                title="Everest Alpine Aviation",
                category="travel",
                year="2026",
                client="Everest Alpine Heli Services",
                metrics="3.4x Booking Inquiries",
                summary="Real-time helicopter charter platform featuring live altitude telemetry, route previews, and instant concierge booking.",
                tech_stack=["Next.js", "TypeScript", "Django", "Mapbox GL"],
                accent_color="#38BDF8",
                order=2,
            ),
            PortfolioProject(
                slug="navapay-fintech",
                title="NavaPay Core Banking UI",
                category="web",
                year="2025",
                client="NavaPay Digital Finance",
                metrics="42% Faster Onboarding",
                summary="Next-generation fintech product flagship and merchant portal engineered with zero-latency micro-interactions.",
                tech_stack=["React", "Next.js", "Django REST", "PostgreSQL"],
                accent_color="#A855F7",
                order=3,
            ),
            PortfolioProject(
                slug="mustang-heritage-organics",
                title="Mustang Heritage Organics",
                category="branding",
                year="2025",
                client="Mustang Apple & Herb Co.",
                metrics="120+ Retail Stockists",
                summary="Complete visual rebrand, export packaging system, and storytelling digital flagship for high-altitude organic produce.",
                tech_stack=["Brand Strategy", "Packaging", "Next.js", "Django CMS"],
                accent_color="#22C55E",
                order=4,
            ),
        ])

    if not Testimonial.objects.exists():
        Testimonial.objects.bulk_create([
            Testimonial(
                quote="Tarpa Infotech completely transformed our digital presence. Their Next.js & Django engineering speed elevated our conversion rate within the first month.",
                author="Aarav Shrestha",
                role="Managing Director, Everest Alpine Aviation",
                rating=5.0,
                order=1,
            ),
            Testimonial(
                quote="Working with Tarpa felt like having an in-house Silicon Valley product team right here in Kathmandu. Every transition was crafted to perfection.",
                author="Srijana Gurung",
                role="Founder, Himalayan Peak Roasters",
                rating=5.0,
                order=2,
            ),
            Testimonial(
                quote="From brand identity to our custom Django admin and Next.js web app, Tarpa Infotech shipped 3x faster than any agency we previously hired.",
                author="Bikash Adhikari",
                role="CEO, NavaPay Digital Finance",
                rating=4.9,
                order=3,
            ),
        ])

    if not FAQ.objects.exists():
        FAQ.objects.bulk_create([
            FAQ(question="How fast can Tarpa Infotech ship a new website?", answer="Most custom Next.js + Django websites launch in 3 to 5 weeks depending on scope, motion complexity, and content readiness.", order=1),
            FAQ(question="Can we edit services, projects, and logos ourselves?", answer="Yes! Your Django Admin panel (/admin) lets you upload your logo, edit pricing, publish case studies, and manage quote leads with zero coding.", order=2),
            FAQ(question="Will my website be SEO-ready and fast on mobile?", answer="Every Next.js build uses server-side rendering, structured JSON-LD metadata, and optimized assets for 95+ Google Lighthouse scores.", order=3),
            FAQ(question="What happens after our website launches?", answer="We provide 30 days of complimentary post-launch support plus flexible monthly retainers for continuous feature shipping and cloud monitoring.", order=4),
        ])

    print("✓ Seeded Tarpa Infotech Pvt. Ltd. database successfully!")


if __name__ == "__main__":
    run()
