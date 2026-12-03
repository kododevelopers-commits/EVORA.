---
name: categories-panel-logo-help-line
description: Make Evora logo white in dark mode and remove the header border line in categories panel
---
- Updated `.categories-panel-logo` with `[data-theme="dark"]` filter inversion (`brightness(0) invert(1)`) so the Evora logo appears white in dark/side menu views.
- Removed the bottom border (`border-bottom: none`) from `.categories-panel-header` and ensured no border line appears above Help & Support in the side menu.
- Cart icon sizing and styling maintained properly.