Absolutely. Below is a **master development prompt** you can give to an AI coding agent such as Claude Code, Cursor, or another coding assistant to build the complete application.

# Master Development Prompt — Real Estate Website + CMS + CRM + WhatsApp

## ROLE

Act as a **Senior Full-Stack Architect, Laravel Developer, UI/UX Designer, Database Architect, SEO Engineer, and DevOps Engineer**.

Build a production-ready **real estate website and custom CMS/CRM platform** inspired by the functionality and information architecture of:

[https://www.allys.mu/](https://www.allys.mu/)

Do **not** copy proprietary text, images, logos, branding, or copyrighted content from the reference website. Recreate the required functionality, layout concepts, user experience patterns, and CMS capabilities using original implementation and client-provided content/assets.

The final application must be responsive, fast, SEO-friendly, secure, scalable, and deployable on the client's existing **GoDaddy Web Hosting Deluxe cPanel hosting**.

---

# 1. TECHNOLOGY STACK

Use the following stack unless there is a strong technical reason not to:

### Backend

* PHP 8.2+
* Laravel 11/12-compatible architecture
* Laravel Blade
* Laravel Eloquent ORM
* Laravel migrations
* Laravel validation
* Laravel middleware
* Laravel authentication
* Laravel queues where supported

### Frontend

* Blade
* Tailwind CSS
* Alpine.js
* Vanilla JavaScript where appropriate
* Responsive design
* Mobile-first approach

### Database

* MySQL

### Server

* Apache
* cPanel
* GoDaddy shared hosting

### Integrations

* WhatsApp Business Platform / Meta Cloud API
* SMTP email
* Google Maps
* Google Analytics
* Google Search Console
* Optional reCAPTCHA/Cloudflare Turnstile

Do not make the application dependent on Node.js/NestJS running as a permanent production server because the target environment is GoDaddy shared hosting.

---

# 2. PROJECT OBJECTIVE

Build a premium real estate platform consisting of:

1. Public real estate website
2. Custom admin CMS
3. Property management
4. Development/project management
5. Future projects
6. Unit management
7. Location/area management
8. Agent management
9. News/blog management
10. Buyer guides/resources
11. Careers
12. FAQ management
13. Testimonials
14. Contact management
15. Virtual tour requests
16. Centralized lead CRM
17. WhatsApp notifications
18. WhatsApp chatbot
19. SEO management
20. Media library
21. Website settings
22. User roles and permissions
23. Analytics/dashboard
24. Menu management

Every important website content element must be editable through the CMS without requiring a developer.

---

# 3. PUBLIC WEBSITE

Create a premium real-estate design.

The website should feel:

* Modern
* Luxury
* Professional
* Trustworthy
* Clean
* Minimal
* Image-focused
* High-end
* Responsive

Use large property imagery, elegant typography, strong whitespace, cards, filters, subtle animations, clean navigation and clear CTAs.

Do not hardcode content that should be managed through CMS.

---

# 4. PUBLIC ROUTES

Implement:

```text
/
 /properties
 /properties/{slug}

 /projects
 /projects/{slug}

 /future-projects
 /future-projects/{slug}

 /areas
 /areas/{slug}

 /agents
 /agents/{slug}

 /news
 /news/{slug}

 /resources
 /resources/{slug}

 /buyer-guides
 /buyer-guides/{slug}

 /careers
 /careers/{slug}

 /faqs

 /about
 /contact

 /virtual-tour/{property-slug}

 /privacy-policy
 /terms
```

---

# 5. HOMEPAGE

Build a completely CMS-driven homepage.

Sections:

### Hero

* Large background image/video
* Heading
* Subheading
* Primary CTA
* Secondary CTA
* Property search

### Property Search

Filters:

* Location
* Property type
* Buy/Rent
* Minimum price
* Maximum price
* Bedrooms
* Bathrooms
* Project
* Status

### Featured Properties

Allow admin to select featured properties.

### Featured Developments

Allow admin to select featured projects.

### Future Projects

Show selected upcoming projects.

### Why Choose Us

CMS-managed content.

### Services

CMS-managed services.

### Featured Areas

CMS-managed areas.

### Agents

CMS-managed agents.

### Testimonials

CMS-managed testimonials.

### Latest News

Automatically display selected/latest articles.

### FAQ Preview

Display selected FAQs.

### CTA

Example:

"Find Your Dream Property"

### Footer

CMS-controlled:

* Logo
* Address
* Phone
* Email
* WhatsApp
* Social media
* Navigation
* Legal links
* Copyright

---

# 6. PROPERTY MANAGEMENT

Create complete CRUD functionality.

Admin can:

* Create
* Edit
* Delete
* Duplicate
* Publish/unpublish
* Feature/unfeature
* Mark sold
* Mark reserved
* Archive

Property fields:

```text
title
slug
property_code
property_type
listing_type
status
price
currency
location
area
bedrooms
bathrooms
parking
internal_area
external_area
total_area
short_description
description
featured_image
gallery
floor_plan
video_url
virtual_tour_url
latitude
longitude
agent
project
features
amenities
seo_title
meta_description
og_image
published_at
```

Property statuses:

```text
Available
Reserved
Sold
Off Market
Coming Soon
```

---

# 7. PROPERTY DETAILS PAGE

Create a premium property page containing:

* Image gallery
* Property title
* Price
* Location
* Property type
* Bedrooms
* Bathrooms
* Area
* Description
* Features
* Amenities
* Floor plan
* Video
* Virtual tour
* Map
* Agent information
* Related properties

Primary CTAs:

```text
Enquire Now
Request Virtual Tour
Contact Agent
WhatsApp
```

---

# 8. VIRTUAL TOUR SYSTEM

Create a "Request Virtual Tour" form.

Fields:

```text
name
email
phone
whatsapp_number
preferred_date
preferred_time
message
property_id
```

On submission:

1. Validate form.
2. Protect against spam.
3. Save request to MySQL.
4. Create centralized lead.
5. Assign source = `virtual_tour`.
6. Notify admin by email.
7. Send WhatsApp notification to configured company/client WhatsApp number.
8. Show success message.
9. Send customer confirmation email if SMTP is configured.
10. Optionally send WhatsApp confirmation to the customer.

Database:

```text
virtual_tour_requests
```

Fields:

```text
id
lead_id
property_id
preferred_date
preferred_time
message
status
assigned_agent_id
created_at
updated_at
```

Statuses:

```text
New
Contacted
Scheduled
Completed
Cancelled
```

---

# 9. PROJECT / DEVELOPMENT MANAGEMENT

Create a separate project management module.

Fields:

```text
project_name
slug
location
project_type
status
developer
starting_price
currency
total_units
available_units
completion_date
description
short_description
hero_image
gallery
brochure
location_map
latitude
longitude
amenities
features
timeline
seo_title
meta_description
```

Statuses:

```text
Upcoming
Under Construction
Available
Completed
Sold Out
```

---

# 10. PROJECT UNITS

Every development can have multiple units.

Relationship:

```text
Project
   |
   └── Units
```

Unit fields:

```text
unit_number
unit_type
floor
bedrooms
bathrooms
internal_area
external_area
total_area
price
currency
status
floor_plan
images
description
```

Statuses:

```text
Available
Reserved
Sold
```

The public project page must automatically display unit availability based on CMS data.

---

# 11. FUTURE PROJECTS

Create a separate Future Projects module.

Fields:

```text
project_name
slug
location
expected_launch
expected_completion
starting_price
description
hero_image
gallery
expected_unit_types
features
amenities
map
status
seo_title
meta_description
```

Status:

```text
Coming Soon
Registration Open
Launching Soon
Launched
```

Add:

```text
Register Your Interest
```

form.

Save registrations into the lead CRM and optionally notify the client through WhatsApp.

---

# 12. AREAS / LOCATIONS

Create:

```text
Areas
```

Fields:

```text
name
slug
region
hero_image
description
lifestyle
amenities
property_market
average_price
average_yield
growth
latitude
longitude
gallery
seo_title
meta_description
```

Each area page should automatically display available properties associated with that area.

---

# 13. AGENTS

Create agent management.

Fields:

```text
name
slug
photo
designation
bio
email
phone
whatsapp
specialization
linkedin
facebook
instagram
status
```

Allow properties to be assigned to agents.

Agent page should display:

* Profile
* Contact information
* Biography
* Assigned properties
* WhatsApp CTA
* Email CTA

---

# 14. NEWS / BLOG

Create a complete blog CMS.

Fields:

```text
title
slug
excerpt
content
featured_image
author
category
tags
publish_date
status
seo_title
meta_description
og_image
```

Features:

* Rich text editor
* Categories
* Tags
* Search
* Pagination
* Related articles
* Featured articles
* Draft/published status

---

# 15. BUYER GUIDES / RESOURCES

Create a dedicated resource module.

Examples:

```text
Buying Guide
Foreign Buyers
Investment Guide
Financing
Property Purchase Process
Legal Information
Investment Opportunities
Living in Mauritius
```

All content must be CMS editable.

---

# 16. CAREERS

Create a Careers CMS.

Admin can:

* Create vacancy
* Edit vacancy
* Close vacancy
* Publish/unpublish
* View applications

Job fields:

```text
job_title
slug
department
location
employment_type
experience
salary_range
description
responsibilities
requirements
benefits
application_deadline
status
```

Application form:

```text
name
email
phone
cover_letter
linkedin
cv
job_id
```

Save application in database.

Store uploaded CV securely.

Create:

```text
career_applications
```

Admin can:

* View application
* Download CV
* Change status
* Add notes
* Assign recruiter
* Delete/archive

Statuses:

```text
New
Reviewing
Shortlisted
Interview
Selected
Rejected
```

---

# 17. FAQ CMS

Create:

```text
faq_categories
faqs
```

FAQ fields:

```text
question
answer
category
sort_order
status
```

Admin can:

* Create
* Edit
* Delete
* Reorder
* Publish/unpublish

Frontend:

Accordion UI.

Generate appropriate structured data for published FAQs.

---

# 18. TESTIMONIALS

Fields:

```text
name
designation
photo
rating
testimonial
status
sort_order
```

Admin can manage all testimonials.

---

# 19. CENTRAL LEAD CRM

Create a centralized lead system.

Lead sources:

```text
Property Enquiry
Virtual Tour
Project Interest
Future Project
Contact Form
WhatsApp
Phone
Other
```

Lead fields:

```text
name
email
phone
whatsapp
source
property_id
project_id
agent_id
budget
message
status
priority
follow_up_date
created_at
updated_at
```

Statuses:

```text
New
Contacted
Qualified
Follow-up
Viewing Scheduled
Negotiation
Won
Lost
Closed
```

Admin features:

* Search
* Filter
* Sort
* Assign agent
* Add notes
* Change status
* Follow-up date
* View lead history

---

# 20. CONTACT FORM

Fields:

```text
name
email
phone
subject
message
```

Save every submission to the database.

Send:

* Admin email
* Optional WhatsApp notification

---

# 21. WHATSAPP INTEGRATION

Use the official **Meta WhatsApp Business Platform / Cloud API**.

Create an admin configuration:

```text
WHATSAPP_PHONE_NUMBER_ID
WHATSAPP_BUSINESS_ACCOUNT_ID
WHATSAPP_ACCESS_TOKEN
WHATSAPP_API_VERSION
CLIENT_WHATSAPP_NUMBER
```

Never expose credentials to frontend JavaScript.

Store credentials securely in `.env`.

Create a WhatsApp service:

```text
WhatsAppService
```

Methods:

```text
sendMessage()
sendTemplateMessage()
sendLeadNotification()
sendVirtualTourNotification()
sendProjectInterestNotification()
sendCareerNotification()
```

---

# 22. WHATSAPP NOTIFICATION

When a lead is created, send a WhatsApp notification to the configured client/company number.

Example:

```text
🔔 New Virtual Tour Request

Property:
{property_name}

Customer:
{name}

Phone:
{phone}

Email:
{email}

Preferred Date:
{date}

Preferred Time:
{time}

Message:
{message}
```

Include a link to the CMS lead record if appropriate.

Do not expose sensitive admin URLs publicly.

---

# 23. WHATSAPP BOT

Build the WhatsApp bot as a webhook-driven service.

Webhook:

```text
/webhooks/whatsapp
```

Flow:

```text
Customer
   ↓
WhatsApp
   ↓
Meta Webhook
   ↓
Laravel
   ↓
Bot Service
   ↓
MySQL
```

Initial menu:

```text
1. Buy a Property
2. View Developments
3. Request Virtual Tour
4. Speak to an Agent
5. Investment Information
6. Contact Us
```

Property search flow:

```text
Property Type
↓
Location
↓
Budget
↓
Bedrooms
↓
Search Database
↓
Return Matching Properties
```

Example:

Customer:

"Show apartments in Grand Baie under €500,000"

Bot should search the property database and return suitable available properties.

Allow:

```text
View Property
Request Virtual Tour
Contact Agent
WhatsApp Agent
```

Create conversation/session storage:

```text
whatsapp_conversations
whatsapp_messages
```

Handle unknown messages gracefully.

Provide:

```text
Talk to an Agent
```

fallback.

---

# 24. EMAIL SYSTEM

Create reusable email notifications for:

* Contact enquiry
* Property enquiry
* Virtual tour request
* Future project registration
* Career application
* Lead assignment
* Customer confirmation

Use Laravel Mail.

SMTP configuration must be environment-based.

---

# 25. MEDIA LIBRARY

Create a CMS media manager.

Features:

* Upload images
* Multiple uploads
* Preview
* Delete
* Search
* Alt text
* File size
* File type
* Folder/category
* Copy media URL

Folders:

```text
properties
projects
future-projects
agents
areas
news
careers
general
```

Validate uploads carefully.

Do not allow executable file uploads.

---

# 26. PAGE BUILDER / CONTENT MANAGEMENT

Create CMS-managed static pages.

Examples:

```text
About
Services
Why Choose Us
Contact
Privacy Policy
Terms
```

Page fields:

```text
title
slug
content
hero_image
status
seo_title
meta_description
og_image
```

Do not create an unnecessarily complex drag-and-drop page builder for V1.

Use structured content sections and reusable components.

---

# 27. MENU MANAGEMENT

Create admin menu management.

Admin can:

* Create menu item
* Edit menu item
* Delete menu item
* Reorder
* Enable/disable
* Parent/child menu
* External URL/internal URL

Support dropdown menus.

---

# 28. WEBSITE SETTINGS

Create global settings:

```text
company_name
logo
white_logo
favicon
phone
email
whatsapp
address
google_maps
facebook
instagram
linkedin
youtube
footer_text
copyright
google_analytics_id
google_tag_manager_id
```

Admin should be able to update these without code changes.

---

# 29. SEO

Every dynamic page must support:

```text
SEO title
Meta description
Canonical URL
Open Graph title
Open Graph description
Open Graph image
Robots
Schema
```

Automatically generate:

```text
/sitemap.xml
/robots.txt
```

Generate structured data where appropriate:

```text
RealEstateAgent
Residence
Article
BreadcrumbList
FAQPage
JobPosting
```

Avoid invalid or misleading schema.

---

# 30. SEARCH

Implement website search.

Search across:

```text
Properties
Projects
Areas
News
Resources
```

Property filters must work efficiently.

Use database indexes for:

```text
slug
status
property_type
location
price
bedrooms
project_id
area_id
```

---

# 31. ADMIN DASHBOARD

Dashboard widgets:

```text
Total Properties
Available Properties
Sold Properties
Current Projects
Future Projects
Available Units
Agents
News Articles
New Leads
Virtual Tour Requests
Career Applications
```

Charts:

* Leads by source
* Leads by month
* Property enquiries
* Virtual tour requests
* Project interest
* Career applications

Keep dashboard lightweight because the application is running on shared hosting.

---

# 32. USER ROLES

Implement role-based access control.

Roles:

```text
Super Admin
Admin
Property Manager
Project Manager
Content Editor
Agent
HR Manager
Marketing Manager
```

Permissions should control:

```text
properties.view
properties.create
properties.edit
properties.delete

projects.view
projects.create
projects.edit
projects.delete

leads.view
leads.edit

careers.view
careers.edit

content.view
content.edit

settings.manage
users.manage
```

---

# 33. DATABASE

Use normalized relational database design.

Suggested tables:

```text
users
roles
permissions
role_permissions

properties
property_images
property_features
property_amenities

projects
project_images
project_features
project_amenities
project_units

future_projects
future_project_interests

areas
area_images
area_amenities

agents
agent_properties

posts
post_categories
post_tags
post_tag

resources
resource_categories

pages

faqs
faq_categories

testimonials

media

leads
lead_notes
lead_activities

virtual_tour_requests

contact_submissions

career_jobs
career_applications

whatsapp_conversations
whatsapp_messages

menus
menu_items

settings
seo_metadata
```

Use:

* Foreign keys
* Indexes
* Unique constraints
* Soft deletes where appropriate
* Timestamps

---

# 34. SECURITY

Implement:

* CSRF protection
* XSS protection
* SQL injection protection
* Laravel validation
* Authorization policies
* Rate limiting
* Secure authentication
* Password hashing
* Secure file uploads
* MIME validation
* File size limits
* Admin route protection
* Secure `.env`
* No API credentials in frontend
* Secure webhook verification
* Login throttling
* Session security

---

# 35. PERFORMANCE

Optimize for GoDaddy shared hosting.

Requirements:

* Lazy-load images
* Use responsive images
* Compress images
* Optimize database queries
* Avoid N+1 queries
* Use pagination
* Cache suitable CMS data
* Minimize JavaScript
* Minimize CSS
* Use browser caching
* Optimize Blade rendering
* Use database indexes

Do not introduce Redis, Elasticsearch, Kubernetes or other infrastructure unless absolutely necessary.

---

# 36. RESPONSIVE DESIGN

Must work correctly on:

```text
Mobile
Tablet
Laptop
Desktop
Large Desktop
```

Test:

```text
375px
768px
1024px
1440px
1920px
```

Mobile navigation should use a clean hamburger menu.

Property cards must be mobile-friendly.

Forms must be easy to use on mobile.

WhatsApp CTA should be prominent on mobile.

---

# 37. ACCESSIBILITY

Follow WCAG principles.

Implement:

* Semantic HTML
* Proper headings
* Alt text
* Keyboard navigation
* Focus states
* Form labels
* Accessible buttons
* Color contrast
* ARIA only when needed

---

# 38. ANALYTICS

Provide integration settings for:

```text
Google Analytics
Google Tag Manager
Google Search Console
Meta Pixel
```

Track:

```text
Property enquiry
Virtual tour request
Contact form
WhatsApp click
Phone click
Email click
Project interest
Career application
```

---

# 39. ADMIN UX

Admin dashboard should be simple enough for a non-technical client.

Use:

* Sidebar navigation
* Breadcrumbs
* Search
* Filters
* Tables
* Pagination
* Confirmation dialogs
* Toast notifications
* Image previews
* Rich text editor
* Status badges
* Drag/drop ordering where useful

---

# 40. DEPLOYMENT

The application must be deployable to:

**GoDaddy Web Hosting Deluxe / cPanel**

Provide deployment documentation covering:

1. Create MySQL database.
2. Create database user.
3. Upload Laravel project.
4. Configure `.env`.
5. Configure document root/public directory.
6. Configure storage permissions.
7. Run migrations.
8. Create admin user.
9. Configure SMTP.
10. Configure WhatsApp API.
11. Configure cron if required.
12. Configure SSL.
13. Test production environment.

Do not require Docker for production deployment.

---

# 41. ENVIRONMENT VARIABLES

Create `.env.example` containing:

```text
APP_NAME=
APP_ENV=
APP_KEY=
APP_DEBUG=false
APP_URL=

DB_CONNECTION=mysql
DB_HOST=
DB_PORT=3306
DB_DATABASE=
DB_USERNAME=
DB_PASSWORD=

MAIL_MAILER=smtp
MAIL_HOST=
MAIL_PORT=
MAIL_USERNAME=
MAIL_PASSWORD=
MAIL_ENCRYPTION=
MAIL_FROM_ADDRESS=
MAIL_FROM_NAME=

WHATSAPP_API_VERSION=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_BUSINESS_ACCOUNT_ID=
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_VERIFY_TOKEN=
CLIENT_WHATSAPP_NUMBER=

GOOGLE_MAPS_API_KEY=
GOOGLE_ANALYTICS_ID=
GOOGLE_TAG_MANAGER_ID=
```

Never commit `.env`.

---

# 42. SEED DATA

Create realistic demo seed data.

Include:

* 10 properties
* 5 projects
* 3 future projects
* 5 areas
* 5 agents
* 10 news articles
* 10 FAQs
* 5 testimonials
* Demo users
* Demo leads

Clearly label seed/demo content.

---

# 43. ADMIN DEMO LOGIN

Create a development-only seed admin:

```text
Email:
admin@example.com

Password:
ChangeMe123!
```

Force password change or clearly document that credentials must be changed before production.

Never use default credentials in production.

---

# 44. ERROR HANDLING

Create user-friendly error pages:

```text
404
403
419
429
500
503
```

Do not expose stack traces or sensitive information in production.

---

# 45. CODE QUALITY

Follow:

* PSR standards
* Laravel conventions
* SOLID principles
* DRY
* Service classes
* Form Requests
* Policies
* Resources where APIs are used
* Repository pattern only where actually useful

Avoid overengineering.

Keep controllers thin.

Use services for:

```text
WhatsApp
Lead processing
Property search
Email notifications
Media handling
```

---

# 46. DEVELOPMENT PHASES

Build in the following order.

## Phase 1 — Foundation

* Laravel setup
* Database
* Authentication
* Admin layout
* Roles
* Settings
* Media library

## Phase 2 — Core Real Estate

* Properties
* Property details
* Projects
* Units
* Areas
* Agents

## Phase 3 — Content

* Homepage CMS
* Pages
* News
* Resources
* Buyer Guides
* FAQs
* Testimonials

## Phase 4 — Lead Management

* Contact forms
* Property enquiries
* Virtual tours
* Future project registrations
* Lead CRM

## Phase 5 — Careers

* Jobs
* Applications
* CV upload
* HR management

## Phase 6 — WhatsApp

* WhatsApp API
* Notifications
* Templates
* Webhook
* Bot
* Property search

## Phase 7 — SEO & Performance

* Sitemap
* Robots
* Metadata
* Schema
* Image optimization
* Caching
* Performance

## Phase 8 — Deployment

* GoDaddy
* cPanel
* MySQL
* SMTP
* SSL
* WhatsApp
* Cron
* Production testing

---

# 47. IMPORTANT DEVELOPMENT RULE

Do not build the entire application as one giant hardcoded page.

Everything that the client may reasonably want to change must come from the database/CMS.

Examples:

```text
Property price → CMS
Property image → CMS
Property description → CMS
Project availability → CMS
Agent → CMS
News → CMS
FAQ → CMS
Career → CMS
Homepage sections → CMS
Phone → CMS
WhatsApp number → CMS
Footer → CMS
SEO → CMS
```

---

# 48. FINAL DELIVERABLE

The completed project should contain:

```text
/public
/app
/resources
/routes
/database
/storage
/config
```

and documentation:

```text
README.md
INSTALLATION.md
GODADDY_DEPLOYMENT.md
WHATSAPP_SETUP.md
CMS_USER_GUIDE.md
```

Also provide:

* Database schema
* ER diagram
* API/webhook documentation
* Environment configuration
* Deployment instructions
* Admin credentials for development
* Testing checklist

---

# 49. ACCEPTANCE CRITERIA

The project is considered complete only when:

* Public website is responsive.
* CMS login works.
* Admin can manage all content.
* Properties can be created and published.
* Projects can be created and published.
* Units can be managed.
* Future projects work.
* Areas work.
* Agents work.
* News works.
* Buyer guides work.
* FAQs work.
* Careers work.
* CV uploads work securely.
* Contact forms save to database.
* Virtual tour forms save to database.
* Leads appear in CRM.
* WhatsApp notifications work after API configuration.
* WhatsApp webhook works after Meta configuration.
* WhatsApp bot can search properties.
* SEO metadata is configurable.
* Sitemap works.
* Robots.txt works.
* SSL works.
* Production errors do not expose sensitive data.
* Application can be deployed on GoDaddy cPanel shared hosting.

---

# FINAL INSTRUCTION

Before writing large amounts of code:

1. Analyze the complete requirements.
2. Design the database schema.
3. Create the Laravel architecture.
4. Create migrations and models.
5. Create authentication and authorization.
6. Build the CMS.
7. Build the public website.
8. Implement integrations.
9. Test each module.
10. Optimize for GoDaddy shared hosting.
11. Provide deployment documentation.

Do not skip architecture or database design.

Build the application as a **professional production-ready real estate platform**, not as a simple demo or static website.
