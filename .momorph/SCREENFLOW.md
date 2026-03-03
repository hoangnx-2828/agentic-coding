# Screen Flow

This document describes the screen flow and navigation structure of the application. Each screen entry includes its Figma reference, components, and navigation links to other screens.

---

## Login

- **Frame ID**: `662:14387`
- **Figma File Key**: `Z9KFZ0aAoOfkVEIPuwwkZl`
- **URL**: https://momorph.ai/files/Z9KFZ0aAoOfkVEIPuwwkZl/frames/662:14387

**Description**: The Login screen is the entry point of the application. It presents the Sun* branding along with a single Google OAuth login option. Users can also switch the display language via a dropdown selector.

### Components

| ID | Component | Description |
|----|-----------|-------------|
| A | Header | Logo and language selector |
| A.2 | Language Selector | Dropdown to switch display language |
| B | Hero / Bia | Background key visual with "ROOT FURTHER" branding |
| B.2 | Content | Descriptive text inviting the user to log in |
| B.3 | Login Button | "LOGIN With Google" button -- initiates Google OAuth flow |
| 7 | Footer | Copyright notice: "Ban quyen thuoc ve Sun* (c) 2025" |

### Navigation

| Action | Target | Details |
|--------|--------|---------|
| Tap Language Selector (A.2) | Dropdown - ngon ngu (`721:4942`) | Opens the language selection dropdown overlay |
| Tap Login Button (B.3) | Google OAuth Flow | Initiates Google OAuth authentication |
| Successful Login | Main Application | Redirects to the main application screen after authentication |
