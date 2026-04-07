# Belooga Platform: Business Logic & Data Models

Based on the analysis of the `beloga-legacy` codebase (specifically the frontend UI schemas, view-models, state, and [server.js](file:///c:/Dev/Belloga/beloga-legacy/server.js)), I have extracted the core business logic. 

Below are the visual mindmaps and entity relationship diagrams for you to verify. Once you confirm, our unified architecture (Monorepo, FastAPI + React + TS) will be mapped directly to this structure.

---

## 1. Feature Architecture Mindmap

This highlights the high-level capabilities supported by the platform.

```mermaid
mindmap
  root((Belooga Platform))
    Identity & Auth
      Standard Login / Register
      Social OAuth
        Google
        Facebook
        LinkedIn
        Twitter
      Password Recovery
    Video Resume Profile
      Core Details
        Personal Info
        Location Context
        Employment Status
        Seeking Status
      Media Assets
        Profile Picture
        Cover Image
        Video Resume
        PDF Resume
      Timeline Entries
        Experiences
        Educations
        Certifications
      Metadata
        Skills
        Languages
        Interests
    Public Space & Search
      Public Read-only Profiles
      SEO SSR Generation
      General Search / Job Openings
      Blog Pages
```

---

## 2. Core Entity Relationship (ER) Diagram

This diagram displays how the data models (extracted from `src/commons/types/view-model`) map to one another, driving your future PostgreSQL database design conceptually.

```mermaid
erDiagram
    USER ||--o{ EXPERIENCE : "has many"
    USER ||--o{ EDUCATION : "has many"
    USER ||--o{ CERTIFICATION : "has many"
    USER ||--o{ SKILL : "has many"
    USER ||--o{ LANGUAGE : "has many"
    USER ||--o{ INTEREST : "has many"
    USER ||--o{ VIDEO_ITEM : "has many"

    USER {
        string user_id PK
        string email
        string username
        string first_name
        string last_name
        string phone
        string location
        enum employment_status
        enum seeking_status
        string video_url "Primary Video Resume"
        string resume_url "Primary PDF"
        string image_url
        string cover_image_url
    }

    EXPERIENCE {
        string id PK
        string title
        string company
        string location
        string description
        string from_date
        string to_date
        boolean currently_work_here
    }

    EDUCATION {
        string id PK
        string school
        string degree
        string field_of_study
        string grade
        string from_date
        string to_date
    }

    SKILL {
        string id PK
        string name
        int proficiency
    }

    CERTIFICATION {
        string id PK
        string name
        string organization
        string issue_date
        string expiration_date
        string credential_id
        string credential_url
    }
```

---

## 3. SEO & System Gateway Layer (The Legacy Express Wrapper)

The legacy [server.js](file:///c:/Dev/Belloga/beloga-legacy/server.js) was specifically handling Server Side Rendering (SSR) for social sharing meta tags before sending the static React build. In the new architecture, your FastAPI backend (or Next.js if you upgrade the React pattern) will need to handle this.

```mermaid
flowchart TD
    Client[Browser / Social Media Bot]
    Gateway[FastAPI Gateway / Nginx]
    
    Client -->|1. Request /public/:username| Gateway
    Gateway -->|2. Fetch profile API| DB[(PostgreSQL)]
    DB --> Gateway
    Gateway -->|3. Inject OG / Twitter Tags| ReactApp[React Single Page App]
```

### Verification Questions

1. **Does this capture the complete essence of the legacy project?**
2. **Are there any hidden models or business rules (telemetry, payments, internal messaging) not reflected here?**
3. **If correct, are you ready for me to proceed with defining the `implementation_plan.md` using the new FastAPI / React Typescript stack modeled on this exact logic?**
