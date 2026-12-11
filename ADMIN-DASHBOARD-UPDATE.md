# Zuri Control Centre — Admin Dashboard Update

This update introduces the first stage of the modern SaaS-style admin workspace.

## Included
- Fixed desktop sidebar with responsive mobile drawer
- Workspace top bar with administrator identity
- Zuri brand integration and design styling
- Existing dashboard statistics and Supabase registration workflow retained
- Existing registration search, event filter, CSV export, detail view and edit modal retained
- Registration section is directly accessible from the sidebar

## Navigation status
Adventures, Destinations, Gallery, Reviews, Messages and Settings are shown as planned modules ("Soon"). They are intentionally not linked to empty pages yet. Their database operations and screens should be implemented in later stages.

## Apply / run
1. Extract this project.
2. Copy your existing local `.env` into the project root (it is deliberately not included in this archive).
3. Run `npm install`.
4. Run `npm run dev`.
5. Sign in using your existing authorised Supabase administrator account.

No Supabase schema or authentication changes are required for this layout update.
