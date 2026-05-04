# TheArtiCase Backend — Implementatieplan

## Overzicht

Laravel 12 + Filament v3.3 admin panel voor orderbeheer, contactberichten, offerte-aanvragen en email bevestigingen. Single-tenant (geen multi-tenancy nodig — één bedrijf). PostgreSQL database.

**Locatie:** `/root/thearticase/backend/`
**Admin URL:** `thearticase.nl/admin`
**Database:** PostgreSQL `thearticase` (user: `thearticase`, pass: `thearticase_2026`)

---

## Fase 1: Laravel Project Setup

### Stap 1.1 — Laravel installatie
```bash
cd /root/thearticase
composer create-project laravel/laravel backend
cd backend
```

### Stap 1.2 — PostgreSQL database
```sql
CREATE USER thearticase WITH PASSWORD 'thearticase_2026';
CREATE DATABASE thearticase OWNER thearticase;
```

### Stap 1.3 — .env configuratie
```
APP_NAME=TheArtiCase
APP_URL=https://thearticase.nl
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=thearticase
DB_USERNAME=thearticase
DB_PASSWORD=thearticase_2026
QUEUE_CONNECTION=sync
CACHE_STORE=file
SESSION_DRIVER=file
```

### Stap 1.4 — Filament installatie
```bash
composer require filament/filament:"^3.3"
php artisan filament:install --panels
```

Configureer AdminPanelProvider:
- `->path('admin')`
- `->login()`
- Geen multi-tenancy
- Font: Inter
- Sidebar collapsible

### Stap 1.5 — Admin user aanmaken
```bash
php artisan make:filament-user
# admin@thearticase.nl / admin2026
```

---

## Fase 2: Database Models & Migrations

### Stap 2.1 — Order model
**Tabel: `orders`**

| Kolom | Type | Beschrijving |
|-------|------|-------------|
| id | bigint PK | Auto-increment |
| order_id | string unique | TAC-{timestamp} van frontend |
| mollie_payment_id | string nullable | tr_xxx van Mollie |
| status | enum | pending, paid, shipped, cancelled |
| case_type | string | test, standard, premium |
| three_d_print | boolean | 3D print optie |
| design_type | string | "Eigen foto" of "Template: Naam" |
| amount | decimal(8,2) | Totaalbedrag |
| customer_name | string nullable | Naam (later via checkout form) |
| customer_email | string nullable | Email |
| customer_phone | string nullable | Telefoon |
| phone_model | string nullable | Telefoonmodel |
| shipping_address | text nullable | Adres |
| notes | text nullable | Notities admin |
| paid_at | timestamp nullable | Betaaldatum |
| shipped_at | timestamp nullable | Verzenddatum |
| created_at | timestamp | |
| updated_at | timestamp | |

### Stap 2.2 — Contact model
**Tabel: `contacts`**

| Kolom | Type |
|-------|------|
| id | bigint PK |
| naam | string |
| email | string |
| telefoon | string nullable |
| onderwerp | string |
| bericht | text |
| is_read | boolean default false |
| created_at | timestamp |
| updated_at | timestamp |

### Stap 2.3 — OfferteAanvraag model
**Tabel: `offerte_aanvragen`**

| Kolom | Type |
|-------|------|
| id | bigint PK |
| naam | string |
| email | string |
| telefoon | string |
| bedrijf | string nullable |
| event_type | string |
| datum | date nullable |
| aantal_gasten | string nullable |
| machine | string nullable |
| bericht | text |
| status | enum: nieuw, in_behandeling, offerte_verstuurd, afgewezen |
| notes | text nullable |
| is_read | boolean default false |
| created_at | timestamp |
| updated_at | timestamp |

---

## Fase 3: Filament Resources

### Stap 3.1 — OrderResource
**Lijst:**
- Kolommen: order_id, case_type, amount, status (badge: groen=paid, geel=pending, blauw=shipped), customer_email, created_at
- Filters: status, case_type, datum range
- Bulk actions: markeer als verzonden
- Zoek: order_id, customer_email

**Detail/Edit:**
- Sectie "Bestelling": order_id (readonly), case_type, three_d_print, design_type, amount
- Sectie "Klant": customer_name, customer_email, customer_phone, phone_model, shipping_address
- Sectie "Status": status dropdown, notes, paid_at, shipped_at
- Sectie "Mollie": mollie_payment_id (readonly), link naar Mollie dashboard

### Stap 3.2 — ContactResource
**Lijst:**
- Kolommen: naam, email, onderwerp, is_read (icon), created_at
- Filter: is_read, onderwerp
- Row action: markeer als gelezen

**Detail:**
- Alle velden readonly behalve is_read
- Bericht in volledige weergave

### Stap 3.3 — OfferteAanvraagResource
**Lijst:**
- Kolommen: naam, bedrijf, event_type, datum, status (badge), is_read, created_at
- Filters: status, event_type

**Detail/Edit:**
- Alle formuliervelden + status dropdown + notes textarea

### Stap 3.4 — Dashboard Widgets
- **StatsOverview:** Totaal orders, omzet vandaag, openstaande offertes, ongelezen berichten
- **RecentOrders:** Laatste 5 orders tabel
- **OrdersChart:** Orders per dag (laatste 30 dagen)

---

## Fase 4: API Routes (voor Next.js frontend)

### Stap 4.1 — Mollie Webhook endpoint
**`POST /api/webhook/mollie`** (unauthenticated)

```php
// Ontvang Mollie payment update
// Fetch payment details van Mollie API
// Update of create Order in database
// Als status=paid → stuur bevestigingsmail naar klant
```

### Stap 4.2 — Contact endpoint
**`POST /api/contact`** (unauthenticated, rate limited)

```php
// Valideer input (naam, email, bericht)
// Sla op in contacts tabel
// Stuur notificatie email naar admin
```

### Stap 4.3 — Offerte endpoint
**`POST /api/offerte`** (unauthenticated, rate limited)

```php
// Valideer input
// Sla op in offerte_aanvragen tabel
// Stuur notificatie email naar admin
```

### Stap 4.4 — Checkout endpoint
**`POST /api/checkout`** (unauthenticated, rate limited)

```php
// Valideer input (caseType, amount, etc.)
// Maak Order aan in DB met status=pending
// Maak Mollie payment aan
// Return checkoutUrl + orderId
```

---

## Fase 5: Email

### Stap 5.1 — Mail configuratie
```
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=info@thearticase.nl
MAIL_PASSWORD={gmail app password}
MAIL_FROM_ADDRESS=info@thearticase.nl
MAIL_FROM_NAME=TheArtiCase
```

### Stap 5.2 — Mailables
1. **OrderConfirmationMail** — Naar klant na betaling
   - Bestelnummer, productnaam, bedrag, verwachte levertijd
2. **NewOrderNotificationMail** — Naar admin bij nieuwe order
   - Alle orderdetails
3. **ContactNotificationMail** — Naar admin bij contactformulier
4. **OfferteNotificationMail** — Naar admin bij offerte-aanvraag

---

## Fase 6: Frontend Aanpassingen

### Stap 6.1 — Next.js API routes vervangen
De bestaande Next.js API routes (`/api/checkout`, `/api/contact`, `/api/offerte`) worden doorgestuurd naar het Laravel backend:

- `POST thearticase.nl/api/checkout` → Laravel
- `POST thearticase.nl/api/webhook/mollie` → Laravel
- `POST thearticase.nl/api/contact` → Laravel
- `POST thearticase.nl/api/offerte` → Laravel

Via nginx `location /api/` proxy naar Laravel.

### Stap 6.2 — Checkout form uitbreiden
CaseDesigner krijgt extra velden vóór afrekenen:
- Naam (verplicht)
- Email (verplicht)
- Telefoonmodel (dropdown)

### Stap 6.3 — Testproduct verwijderen
Na succesvolle test: verwijder `test` uit pricing.ts en CaseDesigner.

---

## Fase 7: Nginx & Deployment

### Stap 7.1 — Nginx configuratie
```nginx
# API routes → Laravel (PHP-FPM)
location /api/ {
    alias /root/thearticase/backend/public/;
    try_files $uri $uri/ /index.php?$query_string;

    location ~ \.php$ {
        fastcgi_pass unix:/run/php/php8.3-fpm.sock;
        fastcgi_param SCRIPT_FILENAME /root/thearticase/backend/public/index.php;
        include fastcgi_params;
    }
}

# Admin panel → Laravel
location /admin {
    alias /root/thearticase/backend/public/;
    try_files $uri $uri/ /index.php?$query_string;
    # same PHP-FPM config
}

# Everything else → Next.js (port 3004)
location / {
    proxy_pass http://127.0.0.1:3004;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

### Stap 7.2 — Deploy commando
```bash
cd /root/thearticase/backend
php artisan migrate --force
php artisan optimize
```

---

## Volgorde van bouwen

1. **Fase 1** — Laravel + Filament setup + DB
2. **Fase 2** — Models + migrations
3. **Fase 3** — Filament resources + dashboard
4. **Fase 4** — API routes (checkout, webhook, contact, offerte)
5. **Fase 5** — Email (mailables + templates)
6. **Fase 6** — Frontend aanpassingen (proxy API, klantgegevens form, testproduct weg)
7. **Fase 7** — Nginx config + live deployment
