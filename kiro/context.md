ContriMeter is a minimal, modern web app that brings fairness and transparency to teamwork by making contribution visible.
It helps teams track tasks, work time, and overall effort in one calm, uncluttered space—so progress is measured by real action, not assumptions.

Designed for hackathons, college projects, and small teams, ContriMeter lets users create or join teams, manage tasks, run timers, and view contribution scores through clean dashboards and circular progress indicators. Subtle status badges and activity cues provide quiet accountability without pressure, while the smooth, minimal interface keeps the focus on getting work done—not managing tools.

In short, ContriMeter turns teamwork into measurable impact—fair, simple, and distraction-free.

## Technical Architecture

**Frontend Stack:**
- React 18 + TypeScript
- Vite build tool
- React Router for navigation
- TanStack Query for state management
- Tailwind CSS + shadcn/ui components
- Radix UI primitives

**Project Structure:**
- `/src/pages/` - Main routes (Index, AuthPage, Dashboard, TeamWorkspace, NotFound)
- `/src/components/` - Reusable components (TaskSection, TimerSection, ContributionSection, etc.)
- `/src/components/ui/` - shadcn/ui component library (40+ components)
- `/src/hooks/` - Custom React hooks (use-toast, use-mobile)
- `/src/lib/` - Utility functions

**Key Components:**
- **TeamWorkspace**: Main workspace with 3-column layout (tasks, timer, contributions)
- **TaskSection**: Task management with filtering capabilities
- **TimerSection**: Work time tracking with task selection
- **ContributionSection**: Member progress visualization with circular indicators
- **TeamManageModal**: Team settings and member management

**Current Features:**
- Team creation/joining with invite codes
- Task management (create, assign, complete)
- Time tracking with task association
- Contribution scoring and visualization
- Team member management
- Responsive design with mobile support

**Dependencies of Note:**
- next-themes (dark mode support ready)
- @radix-ui/react-switch (for toggle components)
- lucide-react (icon library)
- recharts (for potential data visualization)

---
### Kiro Notes
> Use this as AI-friendly persistent context window to maintain project understanding
