| Legacy Route | Next.js Route | Status | Notes |
|---|---|---|---|
| `/` (Landing) | `/` | ✅ Done | CTA links to feed & post |
| `/news` | `/news` | ✅ Done | Feed with grid cards, loading/empty/error states |
| `/NewsPost/:url` | `/post/[slug]` | ✅ Done | Full post view, voting, author link |
| `/post` | `/post` | ✅ Done | Wallet-gated create form with IPFS upload |
| `/profile/:address` | `/profile/[slug]` | ✅ Done | Posts filtered by author address |
| `/about` | `/about` | ✅ Done | About + Terms of Use (#terms anchor) |
| `/terms` | `/about#terms` | ✅ Done | Merged into About page |
| n/a | `/settings` | ✅ Done | Wallet info, disconnect, network info |
| n/a | `/design-system` | ✅ Pre-existing | shadcn design system showcase |
