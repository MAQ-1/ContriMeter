# ContriMeter Enhancement TODO

## 🎯 Priority Tasks (From enhancements.md)

### 1. Task Filtering System ✅
- [x] Add filter buttons (All, Active, Completed, Inactive) to TaskSection
- [x] Implement filter logic in TaskSection component
- [x] Style filters to be subtle and non-intrusive
- [x] Position near task list header

### 2. Timer Control Upgrade ✅
- [x] Replace Start/Stop buttons with toggle switch in TimerSection
- [x] Implement Tailgrids toggle switch component
- [x] Ensure smooth transitions and minimal aesthetic
- [x] Update timer state management for toggle behavior

### 3. Team Workspace Layout Refinement ✅
- [x] Reorganize layout: Tasks (center), Contributions (below tasks)
- [x] Add toggleable Team Chat Panel on right side
- [x] Implement minimal chat functionality
- [x] Ensure clean, calm design without notifications noise

### 4. Global Dark Mode Toggle ✅
- [x] Add dark mode toggle to top-right corner
- [x] Implement theme switching with next-themes
- [x] Ensure smooth transitions between light/dark
- [x] Maintain calm aesthetic in both modes

### 5. Top Navigation Bar ✅
- [x] Create minimal top navigation component
- [x] Add ContriMeter app name on left
- [x] Place dark mode toggle on right
- [x] Keep design slim, clean, non-distracting

### 6. Design System Consistency ✅
- [x] Audit all components for whitespace consistency
- [x] Ensure soft shadows are applied uniformly
- [x] Verify calm typography across all text elements
- [x] Remove any loud colors or heavy animations

## 🔥 FIRESTORE MIGRATION PLAN

### Phase 1: Firestore Setup & Services
- [ ] Extend firebase.ts to include Firestore
- [ ] Create services/teams.ts with CRUD operations
- [ ] Create services/tasks.ts with CRUD operations
- [ ] Create services/users.ts for user profile management
- [ ] Define Firestore security rules

### Phase 2: Data Structure Migration
- [ ] Replace hardcoded teams in Dashboard with Firestore queries
- [ ] Replace hardcoded tasks in TeamWorkspace with Firestore queries
- [ ] Implement user profile creation on first login
- [ ] Add team creation/joining functionality

### Phase 3: Real-time Features
- [ ] Add real-time task updates using onSnapshot
- [ ] Add real-time team member activity
- [ ] Implement live timer synchronization across team members
- [ ] Add real-time status badge updates

### Phase 4: Multi-user Data Isolation
- [ ] Ensure tasks are scoped to teamId
- [ ] Implement proper user permissions (leader vs member)
- [ ] Add team member management (remove, promote)
- [ ] Secure data access with Firestore rules

## 📊 Firestore Collections Design

### `teams` Collection
```
{
  id: teamCode (e.g., "TR123"),
  name: "Team Rocket",
  leader: "uid_abc123",
  members: ["uid_abc123", "uid_def456"],
  createdAt: timestamp
}
```

### `tasks` Collection
```
{
  id: auto-generated,
  teamId: "TR123",
  title: "Design UI",
  assignedTo: "uid_def456",
  status: "pending" | "done",
  timeSpent: 0, // minutes
  isActive: false,
  lastActivity: timestamp,
  createdAt: timestamp,
  manuallyMarkedAtRisk: false
}
```

### `users` Collection
```
{
  id: uid,
  name: "User Name",
  email: "user@example.com",
  joinedTeams: ["TR123", "ENG001"]
}
```

## 🔧 Technical Implementation Notes

### Components Created ✅
- [x] `TopNavigation.tsx` - Navigation bar with app name and theme toggle
- [x] `TaskFilters.tsx` - Filtering component for tasks
- [x] `ToggleSwitch.tsx` - Custom toggle switch component
- [x] `TeamChat.tsx` - Minimal chat panel component
- [x] `ThemeToggle.tsx` - Dark mode toggle component

### Files Updated ✅
- [x] `App.tsx` - Added navigation bar and theme provider
- [x] `TeamWorkspace.tsx` - Restructured layout, added chat panel
- [x] `TaskSection.tsx` - Integrated filtering system
- [x] `TimerSection.tsx` - Replaced buttons with toggle

### Authentication ✅
- [x] Firebase Auth integration
- [x] Email/password authentication
- [x] Social login (Google/GitHub)
- [x] Protected routes
- [x] User-friendly error messages

## 📋 Current Status
- ✅ UI enhancements complete
- ✅ Task management with timers complete
- ✅ Authentication system complete
- 🔄 Ready for Firestore migration

## 🎨 Design Principles Maintained
- ✅ Minimal and calm aesthetic preserved
- ✅ Subtle, non-intrusive elements implemented
- ✅ Smooth transitions only (no flashy animations)
- ✅ Whitespace and soft shadows maintained
- ✅ Professional appearance in both light/dark modes
