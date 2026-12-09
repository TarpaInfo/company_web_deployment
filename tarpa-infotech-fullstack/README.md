# Tarpa Infotech Pvt. Ltd. — Full-Stack Web Application
**Frontend:** Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS + GSAP + Lenis  
**Backend:** Django 5 + Django REST Framework + Built-in Admin CMS

---

## Project Architecture

```text
tarpa-infotech-fullstack/
├── backend/                     # Django 5 + DRF REST API & Admin Dashboard
│   ├── config/                  # settings.py, urls.py, wsgi.py
│   ├── agency/                  # Models, Admin, Serializers, API Views
│   ├── seed_data.py             # One-command initial content seeder
│   ├── manage.py
│   └── requirements.txt
└── frontend/                    # Next.js 15 + React 19 + TypeScript
    ├── src/
    │   ├── app/                 # layout.tsx, page.tsx (SSR/ISR), globals.css
    │   ├── components/          # AgencyExperience.tsx, QuoteModal.tsx
    │   ├── lib/api.ts           # Typed Django API client + fallback data
    │   └── types/agency.ts      # TypeScript interfaces
    └── package.json
```

---

## 1. Run the Django Backend (`http://127.0.0.1:8000`)

```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate
# macOS/Linux: source venv/bin/activate
pip install -r requirements.txt

python manage.py makemigrations
python manage.py migrate
python seed_data.py
python manage.py createsuperuser
python manage.py runserver
```

* **Django Admin CMS:** `http://127.0.0.1:8000/admin/` — Upload your new company logo (`Site Settings`), edit service pricing, add portfolio case studies, and manage submitted quote requests.
* **Aggregated Bootstrap API:** `http://127.0.0.1:8000/api/bootstrap/`
* **Quote Submission Endpoint:** `POST http://127.0.0.1:8000/api/quotes/`

---

## 2. Run the Next.js + React Frontend (`http://localhost:3000`)

```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. Any updates you make in the Django Admin dashboard automatically reflect in the Next.js frontend.
