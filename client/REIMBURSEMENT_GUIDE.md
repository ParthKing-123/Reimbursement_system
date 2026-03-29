# ReimburseHub - Reimbursement Management System

A modern, comprehensive expense reimbursement management system built with React, TypeScript, and Tailwind CSS.

## 🎯 Features

### Multi-Role System
- **Employee**: Submit expenses, track status, view history
- **Manager**: Review and approve/reject expenses
- **Admin**: User management, workflow configuration, policy settings

### Core Functionality

#### 1. Login & Authentication
- Email/password login
- Role-based signup
- Quick demo login buttons for testing (Employee/Manager/Admin)
- Default test accounts:
  - Employee: john@company.com
  - Manager: jane@company.com
  - Admin: admin@company.com

#### 2. Employee Dashboard
- Overview statistics (Total Expenses, Pending, Approved, Rejected)
- Expense trend charts
- Quick stats and metrics
- Recent expenses table
- Quick "Add Expense" button

#### 3. Add Expense
- Amount input with currency formatting
- Category dropdown (Travel, Meals, Office Supplies, etc.)
- Date picker
- Description field
- Receipt upload functionality
- Form validation
- Helpful tips for faster approval

#### 4. My Expenses
- Complete expense history
- Search functionality
- Filter by status (All, Pending, Approved, Rejected)
- Sortable table view
- Quick access to expense details

#### 5. Manager Dashboard
- Pending approval queue
- Expense cards with full details
- Approve/Reject actions with comments
- Visual status indicators
- Real-time approval workflow

#### 6. Admin Panel

**User Management Tab:**
- Add/remove users
- Assign and modify user roles
- User table with inline role editing

**Approval Workflow Tab:**
- Configure manager approval requirements
- Set auto-approve limits
- Enable CFO approval for high-value expenses
- Visual workflow diagram
- Customizable threshold amounts

**Rules & Policies Tab:**
- Maximum expense amounts
- Submission deadlines
- Receipt requirements
- Email notification settings

#### 7. Expense Details Page
- Complete expense information
- Receipt preview
- Approval timeline visualization
- Step-by-step progress tracking
- Manager comments and rejection reasons
- Status history

### Design System

#### Color Scheme
- **Primary**: Blue (#3b82f6) - Main brand color
- **Success**: Green (#22c55e) - Approved status
- **Warning**: Orange (#f59e0b) - Pending status
- **Destructive**: Red (#ef4444) - Rejected status

#### Status Color Coding
- 🟢 Green = Approved
- 🟡 Yellow/Orange = Pending
- 🔴 Red = Rejected

#### UI Components
- Soft shadows for depth
- Rounded corners (8px default)
- Clean spacing system
- Consistent typography
- Responsive grid layouts

### Dark Mode
- Full dark mode support
- Toggle in navigation bar
- Persistent theme selection
- Optimized color palette for both modes

### Responsive Design
- Desktop-first approach
- Mobile sidebar with hamburger menu
- Responsive tables and cards
- Adaptive layouts for all screen sizes
- Touch-friendly mobile interface

### Micro-Interactions
- Hover animations on stat cards
- Smooth page transitions
- Button hover states
- Loading states
- Toast notifications
- Icon animations

## 🚀 Quick Start

### Demo Login Credentials

**Employee Account:**
- Email: john@company.com
- Password: any

**Manager Account:**
- Email: jane@company.com
- Password: any

**Admin Account:**
- Email: admin@company.com
- Password: any

Or use the "Quick Demo Login" buttons on the login page.

## 📱 User Workflows

### Employee Workflow
1. Log in as Employee
2. View dashboard overview
3. Click "Add Expense" to submit new expense
4. Fill in expense details and upload receipt
5. Submit and track status in "My Expenses"
6. View detailed expense information
7. Receive approval/rejection notifications

### Manager Workflow
1. Log in as Manager
2. View pending approvals in Manager Dashboard
3. Review expense details
4. Approve or reject with comments
5. Track approval metrics

### Admin Workflow
1. Log in as Admin
2. Access Admin Panel
3. Manage users (add/remove/change roles)
4. Configure approval workflows
5. Set business rules and policies
6. Monitor system-wide statistics

## 🎨 Design Highlights

### Modern SaaS Aesthetic
- Clean, minimal interface
- Stripe/Notion/Slack-inspired design
- Professional corporate styling
- Intuitive navigation
- Clear visual hierarchy

### Component Library
- Reusable UI components
- Consistent design patterns
- Accessible form elements
- Responsive tables and cards
- Status badges and indicators

### Data Visualization
- Expense trend charts (Recharts)
- Progress indicators
- Timeline visualizations
- Statistical dashboards

## 🔧 Technical Stack

- **Framework**: React 18
- **Router**: React Router 7
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI
- **Charts**: Recharts
- **Icons**: Lucide React
- **Animations**: Motion (Framer Motion)
- **Forms**: React Hook Form
- **Date**: date-fns
- **Notifications**: Sonner

## 📊 Mock Data

The application includes comprehensive mock data:
- 5 sample users (employees, managers, admin)
- 6 sample expenses with various statuses
- Realistic expense categories
- Sample approval workflows

## 🎯 Key Features Implemented

✅ Three distinct user roles with different permissions
✅ Complete expense submission workflow
✅ Approval/rejection system with comments
✅ Status tracking and timeline
✅ User management for admins
✅ Configurable approval workflows
✅ Dark mode support
✅ Fully responsive design
✅ Search and filter functionality
✅ Data visualization and charts
✅ Form validation
✅ Toast notifications
✅ Smooth animations and transitions
✅ Modern, clean design system
✅ Accessible UI components

## 🎨 Color System

### Light Mode
- Background: #f8fafc
- Cards: #ffffff
- Primary: #3b82f6
- Success: #22c55e
- Warning: #f59e0b
- Destructive: #ef4444

### Dark Mode
- Background: #0f172a
- Cards: #1e293b
- Primary: #3b82f6
- Success: #16a34a
- Warning: #d97706
- Destructive: #dc2626

## 📐 Layout Structure

```
App
├── Login Page
└── Dashboard Layout
    ├── Sidebar (Desktop) / Mobile Menu
    ├── Navbar
    └── Main Content
        ├── Employee Dashboard
        ├── Add Expense
        ├── My Expenses
        ├── Manager Dashboard
        ├── Admin Panel
        └── Expense Details
```

## 🎭 UI States

- **Empty States**: Friendly messages when no data
- **Loading States**: Smooth loading indicators
- **Error States**: Clear error messages
- **Success States**: Toast notifications
- **Hover States**: Interactive feedback
- **Active States**: Visual indicators

## 💡 Best Practices Implemented

- Separation of concerns (context, components, pages)
- Reusable component library
- Type-safe TypeScript throughout
- Consistent naming conventions
- Mobile-first responsive design
- Accessible UI components
- Performance optimizations
- Clean code architecture

---

Built with ❤️ using Figma Make
