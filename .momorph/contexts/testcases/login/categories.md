# Test Cases: Login

## 1. ACCESSING
| Category | Sub Category | Sub Sub Category |
| -------- | ------------ | ---------------- |
| Check access permission | Direct URL access | Unauthenticated user |
| Check access permission | Direct URL access | Authenticated user |
| Check authentication | Google OAuth | Redirect to Google login |

## 2. GUI
| Category | Sub Category | Sub Sub Category |
| -------- | ------------ | ---------------- |
| Check layout | Screen-wide layout | Overall structure |
| Initialize | Language selector (A.2) | Default value/state |

## 3. FUNCTION
| Category | Sub Category | Sub Sub Category |
| -------- | ------------ | ---------------- |
| Check component interaction | LOGIN With Google button (B.3) | Click |
| Check component interaction | LOGIN With Google button (B.3) | Hover |
| Check state transition | LOGIN With Google button (B.3) | Enabled -> Disabled (processing) |
| Check component interaction | Language selector (A.2) | Click |
| Check component interaction | Language selector (A.2) | Hover |
| Check navigation behavior | LOGIN With Google button (B.3) | Google OAuth flow success |
