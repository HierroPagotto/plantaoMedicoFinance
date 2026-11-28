# Architecture
- Keep visual roles in global HSL CSS tokens and consume them through Tailwind and shared UI components, so the entire platform supports both themes consistently.
- Keep the public workspace preview isolated from authenticated API data and label its sample content; preview interactions must never write to real accounts.
- Preserve the existing API client and protected route gates during presentation changes so authentication and business rules remain unchanged.