# Institutional Client Journey Mapper

A full-stack application for mapping institutional client workflows, capturing system handoffs and risks, and generating Systems Analyst artifacts (user stories, acceptance criteria, UAT checklists).

## Features

- **Journey Management**: Create, edit, and organize client workflows by domain (Onboarding, Trade, Servicing)
- **Step Builder**: Define workflow steps with actors, systems, inputs/outputs, SLAs, and handoffs
- **Risk Tracking**: Flag steps with compliance concerns (PII, FINRA, SOX)
- **Pain Point Capture**: Document friction points with root cause categorization
- **Artifact Generation**: Automatically generate:
  - User Stories (As a / I want / So that)
  - Acceptance Criteria (Given / When / Then)
  - UAT Checklists (categorized by happy path, validation, integration, compliance)
- **Current vs Future State**: Toggle artifact generation for current or future state analysis
- **Export**: Download artifacts as JSON for integration with other tools

## Tech Stack

### Backend
- Node.js + Express
- TypeScript
- In-memory data store (Maps)
- RESTful API

### Frontend
- Angular 18 (Standalone components)
- Angular Material
- RxJS
- TypeScript

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Install backend dependencies**:
   ```bash
   cd backend
   npm install
   ```

2. **Install frontend dependencies**:
   ```bash
   cd frontend
   npm install
   ```

### Running the Application

1. **Start the backend server** (runs on port 3000):
   ```bash
   cd backend
   npm run dev
   ```

2. **Start the frontend** (runs on port 4200):
   ```bash
   cd frontend
   npm start
   ```

3. Open your browser to `http://localhost:4200`

## Sample Data

The application comes pre-loaded with two sample journeys:

1. **Institutional Account Onboarding** (7 steps)
   - Complete KYC/AML workflow
   - Multiple actor handoffs
   - Various risk flags and pain points

2. **Trade Exception - Failed Settlement** (6 steps)
   - Exception handling workflow
   - Investigation and resolution process
   - Client notification

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/journeys` | List all journeys |
| POST | `/api/journeys` | Create a new journey |
| GET | `/api/journeys/:id` | Get journey with steps |
| PUT | `/api/journeys/:id` | Update journey |
| DELETE | `/api/journeys/:id` | Delete journey and steps |
| GET | `/api/journeys/:id/steps` | List steps for journey |
| POST | `/api/journeys/:id/steps` | Add step to journey |
| PUT | `/api/steps/:id` | Update step |
| DELETE | `/api/steps/:id` | Delete step |
| PATCH | `/api/steps/:id/reorder` | Reorder step |
| GET | `/api/journeys/:id/artifacts?state=current\|future` | Generate artifacts |

## Data Models

### Journey
- Name, Domain, Status, Description
- Domains: Onboarding, Trade, Servicing
- Statuses: Draft, Reviewed, Ready

### Step
- Name, Actor, System, Input, Output
- Handoff To (actor), SLA (minutes)
- Risk Flags: PII, FINRA, SOX
- Pain Point, Root Cause Category

### Artifacts
- Summary statistics
- User Stories with acceptance criteria
- UAT Checklist items by category

## Project Structure

```
/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Route handlers
│   │   ├── services/       # Business logic
│   │   ├── models/         # TypeScript interfaces
│   │   ├── store/          # In-memory data store
│   │   ├── routes/         # Express routes
│   │   ├── seed/           # Sample data
│   │   └── app.ts          # Express app
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/       # Models & services
│   │   │   ├── features/   # Page components
│   │   │   └── shared/     # Dialogs & common
│   │   └── environments/
│   ├── angular.json
│   └── package.json
│
└── README.md
```

## Usage Guide

### Creating a Journey
1. Click "New Journey" on the home page
2. Enter name, select domain, and provide description
3. Click "Create"

### Adding Steps
1. Open a journey by clicking its card
2. Click "Add Step"
3. Fill in step details (actor, system, I/O, risks, etc.)
4. Drag steps to reorder

### Generating Artifacts
1. Click "Generate Artifacts" on a journey with steps
2. Toggle between Current/Future state
3. Browse User Stories, Acceptance Criteria, and UAT Checklist
4. Copy individual items or export all as JSON

## License

MIT
