Black Dashboard React Implementation
A high-fidelity, responsive dashboard implementation based on the Creative Tim Black Dashboard Pro. This project was developed as a timed implementation exercise (30 minutes) to demonstrate workflow efficiency, AI-augmented development, and modern React architecture.

🚀 Tech Stack
Framework: React 19 (Vite)

Language: TypeScript

Compiler: React Compiler (for automatic memoization)

Styling: Tailwind CSS

Charts: Chart.js with react-chartjs-2

Icons: Lucide React

Animations: Framer Motion

🛠️ Key Features
Dynamic Data Switching: The main Performance chart updates dynamically based on the selected category (Accounts, Purchases, Sessions) with smooth transition animations.

Responsive Layout: Mobile-first design using Tailwind's grid system, ensuring a seamless experience from mobile to ultra-wide desktops.

Theme Support: Fully implemented Dark/Light mode toggle with persistent state.

Interactivity: Custom useClickOutside hooks for navigation menus and interactive task state management.

Modular Architecture: Clean separation of concerns with dedicated files for Types, Constants, and UI Components.

🤖 AI Collaboration & Prompts
The following prompts were used in Antigravity to scaffold and refine the implementation. The strategy was to focus the AI on specific architectural "Phases" while I oversaw the logic and state integration.

Phase 1: Foundation & Layout
"I need to build a responsive React dashboard layout based on the provided screenshots using Tailwind CSS.
Requirements:

Theming: Implement a Dark/Light mode toggle using Tailwind's 'dark' class. For Dark Mode, use background #1e1e2f and card color #27293d.

Sidebar: Create a fixed sidebar for desktop that matches the green gradient look.

Layout Shell: Use a 'Layout' wrapper that uses flex for desktop and a single column block for mobile.

Libraries: Use lucide-react and framer-motion."

Phase 2: Custom Interaction Logic
"I am facing an issue in @Navbar.tsx where the profileOpen and notifOpen menus don't close when clicking outside. Please create a reusable custom hook called useClickOutside in a new file src/hooks/useClickOutside.ts. Then, implement it in the Navbar using useRef for both the #profile-toggle-btn and #notification-btn."

Phase 3: Responsive Refinement & UX
"The dashboard is not responsive on mobile. Update DashboardContent.tsx:

Use grid-cols-1 md:grid-cols-2 lg:grid-cols-4 for Stat Cards.

Fix chart heights and ensure no overflow.

Wrap Management Table in overflow-x-auto.

Perform an autonomous pass on the entire UI for mobile responsiveness (Flex wrapping, Scaling, Visual Polish)."

Phase 4: Refactoring for Scalability
"Refactor DashboardPage.tsx for maintainability:

Externalize Types: Create src/types/dashboard.ts.

Externalize Constants: Create src/constants/dashboardData.ts.

Component Extraction: Extract StatCard, ManagementTable, GlobalSalesCard, and TaskList into their own files.

Cleanup: Update DashboardPage.tsx to only import these components."

🏗️ Getting Started
Install dependencies:

Bash
npm install
Run development server:

Bash
npm run dev