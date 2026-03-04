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
| Discovered | 3 |
| Remaining | 11 |
| Completion | 21% |

---

## Screens

| # | Screen Name | Frame ID | Figma Link | Status | Detail File | Predicted APIs | Navigations To |
|---|-------------|----------|------------|--------|-------------|----------------|----------------|
| 1 | Login | `662:14387` | [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/662:14387) | discovered | - | `POST /auth/google` | Homepage SAA, Dropdown-ngon ngu |
| 2 | Homepage SAA | `2167:9026` | [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/2167:9026) | discovered | [homepage_saa.md](contexts/screen_specs/homepage_saa.md) | `GET /awards`, `GET /events/current`, `GET /kudos/summary`, `GET /notifications/unread`, `GET /users/me` | He thong giai, Viet Kudo, Dropdown-ngon ngu, Dropdown-profile, Award Details |
| 3 | Countdown - Prelaunch page | `2268:35127` | [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/2268:35127) | discovered | [countdown_prelaunch.md](contexts/screen_specs/countdown_prelaunch.md) | `GET /api/events/current` | Homepage SAA |
| 4 | He thong giai | `313:8436` | [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/313:8436) | pending | - | - | - |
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

    CountdownPrelaunch -->|Event Starts| HomepageSAA
    CountdownPrelaunch -.->|Direct URL Access| CountdownPrelaunch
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
| He thong giai | Award system details | Homepage awards section |
| Viet Kudo | Write a kudos message | Homepage widget button |
| Sun* Kudos - Live board | Live kudos board display | Homepage kudos section |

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
| /api/awards | GET | Homepage SAA, He thong giai | Get list of award categories |
| /api/awards/:id | GET | Homepage SAA (detail links) | Get specific award details |
| /api/events/current | GET | Homepage SAA, Countdown - Prelaunch page | Get current event info and countdown target |
| /api/kudos/summary | GET | Homepage SAA | Get Kudos initiative summary |
| /api/notifications/unread | GET | Homepage SAA | Check unread notification count |
| /api/users/me | GET | Homepage SAA | Get current user profile |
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

---

## Discovery Log

| Date | Action | Screens | Notes |
|------|--------|---------|-------|
| 2026-03-03 | Initial discovery | Login | Migrated from existing SCREENFLOW.md (Login screen previously documented) |
| 2026-03-03 | Screen discovery | Homepage SAA | Full node tree analysis, image review. Identified 6 award cards, countdown timer, kudos section, header/footer navigation, floating widget button. Created detail file. |
| 2026-03-03 | Frame listing | All 14 screens | Listed all frames from Figma file 9ypp4enmFmdK3YAFJLIu6C |
| 2026-03-04 | Screen discovery | Countdown - Prelaunch page | Figma frame analysis. Full-screen prelaunch countdown with dark background, abstract art background image, gradient overlay, LED-style countdown timer (days/hours/minutes) with glass-morphism effect. Auto-redirects to Homepage SAA when countdown reaches zero. Created detail file. |

---

## Next Steps

- [ ] Process next pending screen: **He thong giai** (`313:8436`)
- [ ] Complete discovery for remaining 11 screens
- [ ] Create screen spec detail files for Login and other pending screens
- [ ] Verify navigation paths between screens
- [ ] Map all API endpoints
- [ ] Review with design team
