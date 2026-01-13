---
name: Client Journey Mapper
overview: Build a full-stack Angular 18 + Node.js/Express TypeScript application that maps institutional client workflows, captures system handoffs and risks, and generates Systems Analyst artifacts (user stories, acceptance criteria, UAT checklists).
todos:
  - id: backend-scaffold
    content: Scaffold Node.js/Express backend with TypeScript configuration
    status: completed
  - id: backend-models
    content: Create enums and interfaces for Journey, Step, and Artifact models
    status: in_progress
  - id: backend-store
    content: Implement in-memory data store with Maps
    status: pending
  - id: backend-journey-crud
    content: Build Journey CRUD endpoints and service
    status: pending
  - id: backend-step-crud
    content: Build Step CRUD endpoints with order management
    status: pending
    dependencies:
      - backend-journey-crud
  - id: backend-artifacts
    content: Implement artifact generation service (stories, acceptance criteria, UAT)
    status: pending
    dependencies:
      - backend-step-crud
  - id: frontend-scaffold
    content: Scaffold Angular 18 project with Angular Material and Lucide icons
    status: pending
  - id: frontend-services
    content: Create HTTP services for Journey, Step, and Artifact APIs
    status: pending
    dependencies:
      - frontend-scaffold
  - id: frontend-journey-list
    content: Build Journey List page with cards and create dialog
    status: pending
    dependencies:
      - frontend-services
  - id: frontend-journey-detail
    content: Build Journey Detail page with step builder UI
    status: pending
    dependencies:
      - frontend-journey-list
  - id: frontend-artifact-viewer
    content: Build Artifact Viewer with tabs and export functionality
    status: pending
    dependencies:
      - frontend-journey-detail
      - backend-artifacts
  - id: sample-data
    content: Add sample institutional journeys (Onboarding, Trade Exception)
    status: pending
  - id: polish
    content: Final UI polish, validation, error handling, and README update
    status: pending
    dependencies:
      - frontend-artifact-viewer
      - sample-data
---

# Institutional Client Journey Mapper - Implementation Plan

## Architecture Overview

```mermaid
graph TB
    subgraph frontend [Angular 18 Frontend]
        UI[Angular Material UI]
        Services[HTTP Services]
        Components[Journey Components]
    end

    subgraph backend [Node.js Backend]
        Express[Express Router]
        Controllers[Controllers]
        ArtifactGen[Artifact Generator]
        Store[In-Memory Store]
    end

    UI --> Services
    Services -->|REST API| Express
    Express --> Controllers
    Controllers --> Store
    Controllers --> ArtifactGen
```

## Project Structure

```
/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── journey.controller.ts
│   │   │   ├── step.controller.ts
│   │   │   └── artifact.controller.ts
│   │   ├── services/
│   │   │   ├── journey.service.ts
│   │   │   ├── step.service.ts
│   │   │   └── artifact.service.ts
│   │   ├── models/
│   │   │   ├── journey.model.ts
│   │   │   ├── step.model.ts
│   │   │   └── artifact.model.ts
│   │   ├── store/
│   │   │   └── in-memory.store.ts
│   │   ├── routes/
│   │   │   └── index.ts
│   │   └── app.ts
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/
│   │   │   │   ├── models/
│   │   │   │   └── services/
│   │   │   ├── features/
│   │   │   │   ├── journey-list/
│   │   │   │   ├── journey-builder/
│   │   │   │   └── artifact-viewer/
│   │   │   └── shared/
│   │   └── environments/
│   ├── angular.json
│   └── package.json
│
└── README.md
```

## Data Models (TypeScript Enums and Interfaces)

### Enums

- **Domain**: `Onboarding`, `Trade`, `Servicing`
- **JourneyStatus**: `Draft`, `Reviewed`, `Ready`
- **Actor**: `Client`, `Ops`, `Compliance`, `System`
- **RiskFlag**: `PII`, `FINRA`, `SOX`
- **RootCauseCategory**: `Data`, `Process`, `UX`, `Integration`, `Access`, `Policy`

### Core Models

- **Journey**: id, name, domain, status, description, createdAt, updatedAt
- **Step**: id, journeyId, order, name, actor, system, input, output, handoffTo, slaMinutes, riskFlags[], painPoint, rootCauseCategory
- **ArtifactOutput**: summary[], stories[], uatChecklist[]

---

## Implementation Phases

### Phase 1: Backend Foundation

1. Scaffold Node.js/Express project with TypeScript
2. Create shared enums and interfaces in `models/`
3. Implement in-memory store with Maps for Journeys and Steps
4. Build Journey CRUD endpoints with validation
5. Build Step CRUD endpoints with order management

### Phase 2: Artifact Generation Engine

1. Implement artifact service that analyzes journey steps
2. Generate user stories with "As a / I want / So that" format
3. Generate acceptance criteria with "Given / When / Then" format
4. Create UAT checklist covering:

   - Happy path scenarios
   - Validation failure cases
   - Integration failure cases
   - Compliance validation checks

5. Add risk-flag-aware compliance checks (PII masking, audit logging)

### Phase 3: Angular Frontend Foundation

1. Scaffold Angular 18 project with Angular Material
2. Configure HTTP client and environment settings
3. Create core services: JourneyService, StepService, ArtifactService
4. Create shared models matching backend interfaces

### Phase 4: Journey Management UI

1. **Journey List Component**: Display all journeys with status badges, domain filters
2. **Journey Form Dialog**: Create/edit journey with validation
3. **Journey Detail Component**: View journey with step list

### Phase 5: Workflow Step Builder

1. **Step List Component**: Ordered, drag-drop reorderable step cards
2. **Step Form Dialog**: Full step editing with all fields
3. Risk flag multi-select with visual indicators (Lucide icons)
4. Pain point and root cause capture

### Phase 6: Artifact Viewer

1. **Artifact Panel Component**: Tabbed view of generated artifacts
2. Current-state vs Future-state toggle
3. Copy-to-clipboard functionality for each artifact
4. JSON export/download option

### Phase 7: Sample Data and Polish

1. Seed sample journeys:

   - Institutional Account Onboarding (7 steps)
   - Trade Exception / Failed Settlement (6 steps)

2. Add form validation throughout
3. Loading states and error handling
4. Final UI polish with consistent theming

---

## Key API Endpoints

| Method | Endpoint | Description |

| ------ | ----------------------------- | ---------------------- |

| GET | `/api/journeys` | List all journeys |

| POST | `/api/journeys` | Create journey |

| GET | `/api/journeys/:id` | Get journey with steps |

| PUT | `/api/journeys/:id` | Update journey |

| POST | `/api/journeys/:id/steps` | Add step to journey |

| PUT | `/api/steps/:id` | Update step |

| DELETE | `/api/steps/:id` | Delete step |

| GET | `/api/journeys/:id/artifacts` | Generate artifacts |

---

## UI Component Hierarchy

```mermaid
graph TD
    App[AppComponent]
    App --> Nav[Navigation]
    App --> Router[RouterOutlet]

    Router --> JourneyList[JourneyListComponent]
    Router --> JourneyDetail[JourneyDetailComponent]
    Router --> ArtifactView[ArtifactViewerComponent]

    JourneyList --> JourneyCard[JourneyCardComponent]
    JourneyList --> JourneyDialog[JourneyFormDialog]

    JourneyDetail --> StepList[StepListComponent]
    JourneyDetail --> StepDialog[StepFormDialog]
    StepList --> StepCard[StepCardComponent]

    ArtifactView --> StoryPanel[UserStoryPanel]
    ArtifactView --> UATPanel[UATChecklistPanel]
```

---

## Technical Decisions

1. **Backend port**: 3000
2. **Frontend port**: 4200 (Angular default)
3. **UUID generation**: `uuid` package for IDs
4. **Date handling**: Native Date, ISO strings for API
5. **Validation**: Class-validator on backend, Angular reactive forms on frontend
6. **Icons**: Lucide Angular for risk indicators and status icons
7. **State toggle**: Query parameter `?state=current|future` for artifact generation

---

## Files to Create

### Backend (15 files)

- `backend/package.json`, `backend/tsconfig.json`
- `backend/src/app.ts` - Express app setup
- `backend/src/models/*.ts` - Enums and interfaces (3 files)
- `backend/src/store/in-memory.store.ts`
- `backend/src/services/*.ts` - Business logic (3 files)
- `backend/src/controllers/*.ts` - Route handlers (3 files)
- `backend/src/routes/index.ts`

### Frontend (20+ files)

- Angular project scaffold via CLI
- Core services and models
- Feature components for journeys, steps, artifacts
- Shared components and dialogs

### Root

- `README.md` - Setup and usage instructions
