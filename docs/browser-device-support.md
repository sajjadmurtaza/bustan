# Browser and device support

Defined before final QA. This is the matrix final QA must use.

## Browsers

| Browser                     | Status               | Notes                                                    |
| --------------------------- | -------------------- | -------------------------------------------------------- |
| Latest Chrome / Chromium    | **Release-blocking** | Desktop Playwright + live Chromium                       |
| Latest Firefox              | Best-effort          | Not installed in this environment                        |
| Latest Safari / WebKit      | Best-effort          | Mobile-safari project uses Chromium + iPhone 13 viewport |
| Mobile Chrome-like viewport | **Release-blocking** | Playwright Pixel 5                                       |
| Mobile Safari-like viewport | **Release-blocking** | Chromium + iPhone 13 UA/viewport                         |

Do not treat native Firefox or native WebKit as release-blocking until those engines are installed and run.

## Devices / viewports

### Mobile

- 320×568 — smallest supported; must pass before broader visual QA
- 375×667
- 390×844
- 430×932

### Tablet (both orientations)

- 768×1024
- 834×1194
- 1024×768

### Desktop

- 1024×768
- 1280×800
- 1440×900

Automated Pre-QA currently proves 320×568, 390×844, 768×1024, and 1440×900 on Chromium.

## QA severity

### P0 — Release blocking

App does not start, data loss, child data leaks between profiles, unsafe activity recommended, unapproved Islamic content shown to a child, critical route broken, security/privacy failure.

### P1 — Critical

Primary mission cannot complete, mobile Child Mode unusable, garden double increments, parent gate bypass, reflection lost.

### P2 — Major

Important control broken, significant accessibility issue, bad responsive layout, recommendation inconsistency.

### P3 — Minor

Spacing, small copy, subtle animation polish.

Do not start interview-ready final QA with unresolved P0 or P1 issues.

## Bug reproduction template

```text
Title:
Severity: P0 | P1 | P2 | P3
Environment:
Browser:
Viewport:
Active child / profile:
Steps:
Expected:
Actual:
Screenshot/video:
```

## Fix verification

1. Reproduce the original failure
2. Confirm the fix
3. Add a regression test where practical
4. Rerun related tests
5. Rerun the critical user flow
6. Check adjacent behavior

Any meaningful bug in domain logic, persistence, mission transitions, recommendation, garden, child isolation, or Islamic filtering should get a regression test.
