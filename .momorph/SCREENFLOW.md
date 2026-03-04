# Screen Flow Overview

## Project Info
- **Project Name**: Sun* Annual Awards (SAA) 2025
- **Figma File Key**: `9ypp4enmFmdK3YAFJLIu6C`
- **Figma URL**: https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C
- **Created**: 2026-03-03
- **Last Updated**: 2026-03-04

---

## Discovery Progress

| Metric | Count |
|--------|-------|
| Total Screens | 14 |
| Discovered | 4 |
| Remaining | 10 |
| Completion | 29% |

---

## Screens

| # | Screen Name | Frame ID | Figma Link | Status | Detail File | Predicted APIs | Navigations To |
|---|-------------|----------|------------|--------|-------------|----------------|----------------|
| 1 | Login | `662:14387` | [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/662:14387) | discovered | - | `POST /auth/google` | Homepage SAA, Dropdown-ngon ngu |
| 2 | Homepage SAA | `2167:9026` | [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/2167:9026) | discovered | [homepage_saa.md](contexts/screen_specs/homepage_saa.md) | `GET /awards`, `GET /events/current`, `GET /kudos/summary`, `GET /notifications/unread`, `GET /users/me` | He thong giai, Viet Kudo, Dropdown-ngon ngu, Dropdown-profile, Award Details |
| 3 | Countdown - Prelaunch page | `2268:35127` | [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/2268:35127) | discovered | [countdown_prelaunch.md](contexts/screen_specs/countdown_prelaunch.md) | `GET /api/events/current` | Homepage SAA |
| 4 | He thong giai | `313:8436` | [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/313:8436) | discovered | [he_thong_giai.md](contexts/screen_specs/he_thong_giai.md) | `GET /api/awards`, `GET /api/notifications/unread`, `GET /api/users/me` | Sun* Kudos, Dropdown-ngon ngu, Dropdown-profile, About SAA 2025, Tieu chuan chung |
| 5 | Viet Kudo | `520:11602` | [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/520:11602) | pending | - | - | - |
| 6 | Dropdown-ngon ngu | `721:4942` | [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/721:4942) | pending | - | - | - |
| 7 | Dropdown-profile | `721:5223` | [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/721:5223) | pending | - | - | - |
| 8 | Dropdown-profile Admin | `721:5277` | [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/721:5277) | pending | - | - | - |
| 9 | Dropdown Hashtag filter | `721:5580` | [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/721:5580) | pending | - | - | - |
| 10 | Dropdown Phong ban | `721:5684` | [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/721:5684) | pending | - | - | - |
| 11 | Addlink Box | `1002:12917` | [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/1002:12917) | pending | - | - | - |
| 12 | Dropdown list hashtag | `1002:13013` | [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/1002:13013) | pending | - | - | - |
| 13 | Open secret box - chua mo | `1466:7676` | [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/1466:7676) | pending | - | - | - |
| 14 | Sun* Kudos - Live board | `2940:13431` | [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/2940:13431) | pending | - | - | - |

---

## Navigation Graph

```mermaid
flowchart TD
    subgraph Auth["Authentication Flow"]
        Login[Login]
    end

    subgraph Main["Main Application"]
        HomepageSAA[Homepage SAA]
        HeThongGiai[He thong giai]
        VietKudo[Viet Kudo]
        KudosLiveBoard[Sun* Kudos - Live board]
        CountdownPrelaunch[Countdown - Prelaunch page]
    end

    subgraph Overlays["Dropdowns & Overlays"]
        DropdownNgonNgu[Dropdown-ngon ngu]
        DropdownProfile[Dropdown-profile]
        DropdownProfileAdmin[Dropdown-profile Admin]
        DropdownHashtag[Dropdown Hashtag filter]
        DropdownPhongBan[Dropdown Phong ban]
        DropdownListHashtag[Dropdown list hashtag]
        AddlinkBox[Addlink Box]
        OpenSecretBox[Open secret box]
    end

    Login -->|Successful Auth| HomepageSAA
    Login --> DropdownNgonNgu

    HomepageSAA -->|About Awards CTA| HeThongGiai
    HomepageSAA -->|About Kudos CTA| KudosLiveBoard
    HomepageSAA -->|Award Detail Links| HeThongGiai
    HomepageSAA -->|Write Kudo Widget| VietKudo
    HomepageSAA -->|Language Selector| DropdownNgonNgu
    HomepageSAA -->|Profile Icon| DropdownProfile
    HomepageSAA -->|Kudos Detail CTA| KudosLiveBoard

    HeThongGiai -->|Header: About SAA 2025| HomepageSAA
    HeThongGiai -->|Header: Sun* Kudos| KudosLiveBoard
    HeThongGiai -->|Kudos CTA: Chi tiet| KudosLiveBoard
    HeThongGiai -->|Language Selector| DropdownNgonNgu
    HeThongGiai -->|Profile Icon| DropdownProfile
    HeThongGiai -->|Footer: About SAA 2025| HomepageSAA
    HeThongGiai -->|Footer: Sun* Kudos| KudosLiveBoard

    CountdownPrelaunch -->|Event Starts| HomepageSAA
    CountdownPrelaunch -.->|Direct URL Access| CountdownPrelaunch
```

---

## In-Page Navigation (He thong giai)

```mermaid
flowchart LR
    subgraph Menu["Left Navigation Menu"]
        M1[Top Talent]
        M2[Top Project]
        M3[Top Project Leader]
        M4[Best Manager]
        M5[Signature 2025]
        M6[MVP]
    end

    subgraph Cards["Award Detail Cards"]
        C1[D.1 Top Talent Card]
        C2[D.2 Top Project Card]
        C3[D.3 Top Project Leader Card]
        C4[D.4 Best Manager Card]
        C5[D.5 Signature 2025 Card]
        C6[D.6 MVP Card]
    end

    M1 -->|scroll to| C1
    M2 -->|scroll to| C2
    M3 -->|scroll to| C3
    M4 -->|scroll to| C4
    M5 -->|scroll to| C5
    M6 -->|scroll to| C6

    C1 -.->|scroll spy| M1
    C2 -.->|scroll spy| M2
    C3 -.->|scroll spy| M3
    C4 -.->|scroll spy| M4
    C5 -.->|scroll spy| M5
    C6 -.->|scroll spy| M6
```

---

## Screen Groups

### Group: Authentication
| Screen | Purpose | Entry Points |
|--------|---------|--------------|
| Login | User authentication via Google OAuth | App launch, Logout |

### Group: Main Application
| Screen | Purpose | Entry Points |
|--------|---------|--------------|
| Homepage SAA | Main landing page with event info, awards, kudos | After login |
| Countdown - Prelaunch page | Pre-event countdown page | Before event launch |
| He thong giai | Award system details with full award category listings, left-side navigation, and detailed prize information | Homepage awards section, Header/Footer navigation |
| Viet Kudo | Write a kudos message | Homepage widget button |
| Sun* Kudos - Live board | Live kudos board display | Homepage kudos section, He thong giai Kudos CTA |

### Group: Dropdowns & Overlays
| Screen | Purpose | Entry Points |
|--------|---------|--------------|
| Dropdown-ngon ngu | Language selection overlay | Header language selector |
| Dropdown-profile | User profile dropdown menu | Header profile icon |
| Dropdown-profile Admin | Admin profile dropdown menu | Header profile icon (admin users) |
| Dropdown Hashtag filter | Hashtag filter dropdown | Kudos/content filtering |
| Dropdown Phong ban | Department filter dropdown | Filtering by department |
| Addlink Box | Add link dialog | Content creation |
| Dropdown list hashtag | Hashtag list dropdown | Hashtag selection |
| Open secret box - chua mo | Secret box reveal overlay | Event interaction |

---

## API Endpoints Summary

| Endpoint | Method | Screens Using | Purpose |
|----------|--------|---------------|---------|
| /auth/google | POST | Login | Google OAuth authentication |
| /api/awards | GET | Homepage SAA, He thong giai | Get list of award categories with details |
| /api/awards/:id | GET | Homepage SAA (detail links) | Get specific award details |
| /api/events/current | GET | Homepage SAA, Countdown - Prelaunch page | Get current event info and countdown target |
| /api/kudos/summary | GET | Homepage SAA | Get Kudos initiative summary |
| /api/notifications/unread | GET | Homepage SAA, He thong giai | Check unread notification count |
| /api/users/me | GET | Homepage SAA, He thong giai | Get current user profile |
| /api/users/me/language | PUT | Dropdown-ngon ngu | Update user language preference |

---

## Data Flow

```mermaid
flowchart LR
    subgraph Client["Frontend"]
        Login[Login Screen]
        Homepage[Homepage SAA]
        Countdown[Countdown - Prelaunch]
        Awards[He thong giai]
        Kudos[Viet Kudo]
    end

    subgraph API["Backend API"]
        AuthAPI[Auth Service]
        AwardAPI[Award Service]
        EventAPI[Event Service]
        KudosAPI[Kudos Service]
        UserAPI[User Service]
        NotifAPI[Notification Service]
    end

    subgraph Storage["Data"]
        DB[(Database)]
        Cache[(Cache)]
    end

    Login -->|POST /auth/google| AuthAPI
    AuthAPI -->|JWT Token| Login
    Homepage -->|GET /awards| AwardAPI
    Homepage -->|GET /events/current| EventAPI
    Homepage -->|GET /kudos/summary| KudosAPI
    Homepage -->|GET /users/me| UserAPI
    Homepage -->|GET /notifications/unread| NotifAPI
    Countdown -->|GET /events/current| EventAPI
    Awards -->|GET /awards| AwardAPI
    Awards -->|GET /users/me| UserAPI
    Awards -->|GET /notifications/unread| NotifAPI
    AwardAPI --> DB
    EventAPI --> Cache
    KudosAPI --> DB
    UserAPI --> DB
    NotifAPI --> Cache
```

---

## Technical Notes

### Authentication Flow
- Google OAuth-based authentication
- JWT token mechanism
- Token stored in secure storage / httpOnly cookie

### State Management
- Global state: Auth store (user, token), Settings store (language), Notification store
- Server state: API data for awards, events, kudos

### Routing
- Protected routes require authentication
- Main entry: `/` (Homepage SAA)
- Pre-event: Countdown page shown before event date
- Awards page: `/awards` or `/he-thong-giai` with hash fragment support (e.g., `/awards#top-talent`)

---

## Discovery Log

| Date | Action | Screens | Notes |
|------|--------|---------|-------|
| 2026-03-03 | Initial discovery | Login | Migrated from existing SCREENFLOW.md (Login screen previously documented) |
| 2026-03-03 | Screen discovery | Homepage SAA | Full node tree analysis, image review. Identified 6 award cards, countdown timer, kudos section, header/footer navigation, floating widget button. Created detail file. |
| 2026-03-03 | Frame listing | All 14 screens | Listed all frames from Figma file 9ypp4enmFmdK3YAFJLIu6C |
| 2026-03-04 | Screen discovery | Countdown - Prelaunch page | Figma frame analysis. Full-screen prelaunch countdown with dark background, abstract art background image, gradient overlay, LED-style countdown timer (days/hours/minutes) with glass-morphism effect. Auto-redirects to Homepage SAA when countdown reaches zero. Created detail file. |
| 2026-03-04 | Screen discovery | He thong giai | Full Figma frame analysis (frame 313:8436). Identified hero keyvisual, section title, two-column layout with left sticky nav menu (6 items) and right award detail cards (6 cards). Award cards: Top Talent (10x 7M VND), Top Project (2x 15M VND), Top Project Leader (3x 7M VND), Best Manager (1x 10M VND), Signature 2025 Creator (1x 5M/8M VND), MVP (1x 15M VND). Sun* Kudos section with CTA. Shared Header/Footer instances. Created detail file. |

---

## Next Steps

- [ ] Process next pending screen: **Viet Kudo** (`520:11602`)
- [ ] Complete discovery for remaining 10 screens
- [ ] Create screen spec detail files for Login
- [ ] Verify navigation paths between screens
- [ ] Map all API endpoints
- [ ] Review with design team
