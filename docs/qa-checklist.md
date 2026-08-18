# QA checklist

Updated 2026-08-18. `P` = proven in this session (Playwright and/or live Chromium). `—` = not separately proven. See `docs/qa-report.md`.

| Control                    | Route                             | Desktop | Tablet | Mobile | Keyboard | Touch | Reduced motion | Notes                |
| -------------------------- | --------------------------------- | ------- | ------ | ------ | -------- | ----- | -------------- | -------------------- |
| For Parents                | `/`                               | P       | P      | P      | P        | P     | —              | Live + E2E           |
| Start Today's Adventure    | `/`                               | P       | P      | P      | —        | —     | —              | Link works           |
| Signup                     | `/parents`                        | P       | P      | P      | —        | —     | —              | Live + E2E           |
| Create child profile       | `/onboarding`                     | P       | P      | P      | —        | —     | —              | Created Lina live    |
| Active child selector      | `/parents/home`                   | P       | —      | —      | —        | —     | —              | Multi-child E2E      |
| Start child's adventure    | `/parents/home`                   | P       | —      | —      | —        | —     | —              | Visible live         |
| Give us something to do    | `/parents/now`                    | P       | P      | P      | —        | —     | —              | Route smoke          |
| Activity filters           | `/parents/activities`             | P       | —      | —      | —        | —     | —              | Labeled selects      |
| Activity card              | `/parents/activities`             | P       | P      | P      | —        | —     | —              | 36 real seeds live   |
| Settings toggles           | `/parents/settings`               | P       | —      | —      | —        | —     | P              | Persist after reload |
| Save PIN / logout          | `/parents/settings`               | P       | —      | —      | —        | —     | —              | Controls present     |
| Today's Adventure / YES    | `/child`                          | P       | P      | P      | —        | P     | P              | YES! nav race fixed  |
| Continue adventure         | `/child`                          | P       | P      | P      | —        | P     | —              | Resume E2E           |
| World place buttons        | `/child/world`                    | P       | —      | —      | —        | P     | —              | Creation Garden      |
| Character / Misk tap       | `/child`                          | P       | —      | —      | —        | P     | —              | Buttons present      |
| Mission demo               | `/child/mission/[id]`             | P       | P      | P      | —        | P     | —              | steps-only + plant   |
| Plant tools                | `/child/mission/nature-grow-bean` | P       | P      | P      | P        | P     | —              | Tap fallback added   |
| Start real-world adventure | `/child/mission/[id]`             | P       | P      | P      | —        | P     | —              | E2E                  |
| I'm back                   | `/child/mission/[id]/away`        | P       | P      | P      | —        | P     | —              | No `/child/away`     |
| Faces / drawing / submit   | `/child/mission/[id]/reflect`     | P       | —      | —      | —        | —     | —              | Mouse draw + undo    |
| Parent gate                | Child header                      | P       | —      | —      | P        | —     | —              | Escape closes        |
| Garden levels              | `/child/garden`                   | P       | P      | P      | —        | P     | —              | Reload + multi-child |

Route note: `/child/away` is a recovery alias. The mission-specific screen is `/child/mission/[id]/away`.

Support matrix, severity, and bug template: [docs/browser-device-support.md](browser-device-support.md).  
Pre-QA gate: [docs/pre-qa-readiness.md](pre-qa-readiness.md).
