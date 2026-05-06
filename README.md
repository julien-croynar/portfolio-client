![Angular](https://img.shields.io/badge/Angular-21+-dd0031)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![RxJS](https://img.shields.io/badge/RxJS-Reactive-B7178C)
![HTML5 & CSS3](https://img.shields.io/badge/HTML5_%26_CSS3-Design-E34F26)

# My Portfolio - Full Stack Developer & Game Developer

**Live Demo:** [julien-croynar-portfolio.fr](https://julien-croynar-portfolio.fr/)

A modern, highly interactive, and modular personal portfolio built to showcase my dual expertise as a 
**Full Stack Developer** and **Game Developer**.

Built with the latest **Angular 21** features, this project emphasizes clean architecture, 
performance, and seamless user experience.

## Key Features

* **Dual-Profile Showcase:** A tailored architecture designed to highlight my dual expertise in both 
**Full Stack Development** and **Game Development**, providing clear navigation and categorization for 
different types of recruiters.
* **Signal-Powered Reactivity:** Advanced state management using **Angular Signals**. 
This drives a highly responsive UI, including a dynamic tab system on the "About" page 
(Education, Experience, Skills) and real-time category filtering (Web, Games, Others) on the "Projects" 
page.
* **Dynamic Project Routing (`/projects/:id`):** A fully generic and reusable detail page. It hydrates 
dynamically based on the URL ID to display media carousels, project context, my specific role, tech stack
badges, and external links (GitHub, Itch.io).
* **Centralized Data Engine:** A completely data-driven approach. All portfolio content is stored in a 
static `data.json` file, fetched at startup via `HttpClient`, and managed globally by a 
singleton `PortfolioService` exposing data through `computed()` signals.
* **Modern Angular 21 Syntax:** Built entirely with **Standalone Components** and the latest 
Control Flow (`@if`, `@for`), ensuring a modular, lightweight, and highly maintainable codebase without traditional NgModules.
* **Integrated Contact System:** A dedicated contact page utilizing EmailJS for direct and seamless communication.

## Architecture (Core / Shared / Features)

The codebase is structured for maximum scalability and maintainability, strictly following the Core/Shared/Features pattern:
```plaintext
src/
├── app/
│   ├── core/              # Singleton services (portfolio, contact), global models, and core layout (Header, Footer)
│   ├── features/          # Independent, routed feature modules:
│   │   ├── about/         # Education, Experience, and Skills sub-components & pages
│   │   ├── contact/       # Contact page and loading states
│   │   ├── home/          # Hero, About Summary, Featured Projects, and Skills Overview
│   │   └── projects/      # Project list (filterable) and dynamic Project Detail page
│   ├── shared/            # Reusable UI components (Tabs, Badges, Contact Connect)
│   ├── app.config.ts      # Application configuration and providers
│   └── app.routes.ts      # Main routing configuration
└── environments/          # Environment-specific variables (dev/prod)
```

## Getting Started
### Prerequisites
* **Node.js (v20+)**
* **Angular CLI** (npm install -g @angular/cli)

### Local Development
1. Clone the repository:
```bash
git clone https://github.com/julien-croynar/portfolio-client.git
```
2. **Environment Setup (Important):**
For security reasons, the actual environment files containing API keys 
(like EmailJS for the contact form) are not included in this repository. 
Before running the project, please set up the environment:
* Navigate to the src/environments/ folder.
* Duplicate the environment.example.ts file twice.
* Rename the duplicated files to environment.ts and environment.development.ts.

(Optional) You can fill in your own EmailJS keys if you want to test the contact form, or simply leave the placeholder values to run the app.


3. Install dependencies:
```bash
npm install
```
4. Start the development server:
```bash
ng serve
```
5. Open your browser and navigate to: http://localhost:4200

## Inspiration
The design and information architecture were inspired by clean, developer-focused portfolios, prioritizing readability and quick access to featured projects and technical skills.
