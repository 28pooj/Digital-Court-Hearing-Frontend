# Dashboard Navigation Guide

## How to Navigate to Respective Dashboards

### Method 1: Direct URL Navigation (Fastest)

Simply navigate to these URLs in your browser:

- **Judge Dashboard**: `http://localhost:5173/judge-dashboard`
- **Lawyer Dashboard**: `http://localhost:5173/lawyer-dashboard`
- **Clerk Dashboard**: `http://localhost:5173/clerk-dashboard`
- **User Dashboard**: `http://localhost:5173/user-dashboard`

### Method 2: Email-Based Login (Automatic Routing)

1. Start your development server:
   ```bash
   cd create-app
   npm run dev
   ```

2. Navigate to `/login` in your browser

3. Enter an email based on your role:
   - **Judge**: `judge@example.com` or `justice@example.com` → redirects to **Judge Dashboard**
   - **Lawyer**: `lawyer@example.com` or `advocate@example.com` or `adv.something@...` → redirects to **Lawyer Dashboard**
   - **Clerk**: `clerk@example.com` → redirects to **Clerk Dashboard**
   - **User**: Any normal email (e.g., `user@example.com`, `ravi.kumar@example.com`) → redirects to **User Dashboard**

### Method 3: From Navigation Links

Add links in your navigation or home page:
```jsx
<Link to="/judge-dashboard">Judge Dashboard</Link>
<Link to="/lawyer-dashboard">Lawyer Dashboard</Link>
<Link to="/clerk-dashboard">Clerk Dashboard</Link>
<Link to="/user-dashboard">User Dashboard</Link>
```

## Available Routes

### Judge Dashboard
- `/judge-dashboard` - Main dashboard
- `/judge-dashboard/calendar` - Calendar View
- `/judge-dashboard/scheduled` - Scheduled Cases
- `/judge-dashboard/upload` - Upload Judgment
- `/judge-dashboard/virtual-court` - Virtual Court
- `/judge-dashboard/profile` - Profile
- `/judge-dashboard/settings` - Settings
- `/judge-dashboard/analytics` - Crime Analytics

### Lawyer Dashboard
- `/lawyer-dashboard` - My Cases (main dashboard)
- `/lawyer-dashboard/hearing-schedule` - Hearing Schedule
- `/lawyer-dashboard/case-history` - Case History
- `/lawyer-dashboard/documents` - Documents
- `/lawyer-dashboard/calendar` - Calendar View
- `/lawyer-dashboard/profile` - Profile
- `/lawyer-dashboard/settings` - Settings

### Clerk Dashboard
- `/clerk-dashboard` - Verification Requests (main dashboard)
- `/clerk-dashboard/document-upload` - Document Upload
- `/clerk-dashboard/data-validation` - Data Validation
- `/clerk-dashboard/notifications` - Notifications
- `/clerk-dashboard/profile` - Profile
- `/clerk-dashboard/settings` - Settings

### User Dashboard
- `/user-dashboard` - My Cases (main dashboard)
- `/user-dashboard/documents` - Documents
- `/user-dashboard/judgments` - Judgments
- `/user-dashboard/hearing-schedule` - Hearing Schedule
- `/user-dashboard/profile` - Profile
- `/user-dashboard/settings` - Settings
- `/user-dashboard/file-new-case` - File New Case

