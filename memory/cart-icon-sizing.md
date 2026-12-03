---
name: cart-icon-sizing
description: Cart icon size updated from 16x16px to 22x22px to match account logo, with dark-theme filter scoping
---
- Cart icon (.icon-btn-img) size increased from 16×16px to 22×22px across all 6 HTML pages to match the account logo icon size.
- Grey pill-shaped background around cart button already resolved: border-radius changed from 999px to 50% (circular), width/height set to 46px, padding set to 0.
- Floating add-to-cart bar (.cart-float-bar) verified completely unchanged across all pages.
- Dark-theme icon inversion (`filter: brightness(0) invert(1)`) now scoped to `[data-theme="dark"]` only so the icon renders naturally/black on light themes.
- All 6 HTML pages updated: index.html, menu.html, product.html, checkout.html, about.html, contact.html — navbar cart icon img tags changed from `width="16" height="16"` to `width="22" height="22"`.