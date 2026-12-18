# Hearth: five tools, one home

Part 2 of the Frontend Developer Intern assignment. One app that holds Projects, Clients, Finance, Hiring and Sales, with a small design system and two screens built only from it.

Live: Live: https://vaisnavimishra.github.io/Frontend-work-two/
## What is in it

**Navigation**
- Home, plus Projects, Clients, Finance, Hiring and Sales in the sidebar.
- A "View as" switch shows how it looks for someone who uses only some tools. Editor sees 2 of 5 (Projects, Clients). Accounts sees 3 of 5 (Clients, Finance, Sales). Everyone sees all 5. Home follows the chosen view, and the sidebar says "2 of 5 tools shown".
- The orange number next to a tool is the count of items waiting on us.
- On a phone, the sidebar becomes a top bar with a scrollable tool list.

**Design system** (`#/design`)
- Colour, type scale (Fraunces for headings, Hanken Grotesk for text), spacing scale, and 8 components: button, input, status tag, table row, card, tabs, alert and empty state.
- Every screen uses only these tokens and components.

**Screen 1: Home** (`#/home`)
- What needs attention today across all tools, in two columns: "Waiting on us" and "Waiting on the client".
- Overdue items come first in each column, with "N days late" in red. An alert at the top says how many are overdue.

**Screen 2: Before the client call** (open a client from Clients)
- The last thing the client said is the first thing on the page: the message, who said it, when and on which channel. No scrolling needed.
- Below it, everything we have for that client from all tools (projects, finance, sales, hiring), split into "Waiting on us" and "Waiting on the client". Tabs filter by tool.

## Design decisions
- One colour pair carries the main idea on every screen: orange means waiting on us, blue means waiting on the client. It is never used for anything else.
- The last client message is a quote in large type with a blue edge, so it is the first thing seen on the call page.
- Overdue is shown with text ("3 days late") and not by colour alone.
- Light and dark themes, both with enough contrast for text and tags.

## Sample data
All data is made up and lives at the top of `app.js`: 3 clients and 14 items. Each item has a tool, a client (or none for internal work), who we are waiting on, a due date and a short note. "Today" is fixed at 18 Dec 2026 so overdue is always calculated the same way.

## Not built
Login, real data, and adding or editing items. The focus was navigation, the design system and the two screens.

## Run
```
python3 -m http.server 8000
```
Then open http://localhost:8000

## How I used AI
I used Claude to help plan the structure (the five tools, the role view and the two screens) and to write the first version of the HTML, CSS and JavaScript. [Write here what you checked, changed or fixed by hand, for example the colours, the sample data, or any bug you found while testing.] I tested both themes, the phone layout and all three "View as" options myself, and deployed on GitHub Pages.