# 🎨 UI Quick Reference Guide

## 🎯 Navigation Map

```
        ┌─────────────┐
        │ Landing Page │
        │  /           │
        └──────┬──────┘
               │ [Get Started]
               ▼
        ┌─────────────┐
        │  Dashboard  │
        │  /dashboard │
        └──────┬──────┘
          ┌────┴────┐
          │          │
    [New Form]   [Edit Form]
          │          │
          └────┬─────┘
               ▼
        ┌─────────────┐
        │ Form Builder│
        │ /form/:id   │
        │ /form/new   │
        └─────────────┘
```

---

## 📄 Landing Page (`/`)

### Visual Layout

```
┌────────────────────────────────────────────────────┐
│ 📋 WebStudio              [Get Started Button]     │
└────────────────────────────────────────────────────┘
┌────────────────────────────────────────────────────┐
│                                                    │
│  Professional Website Requirements Analysis      │
│  Streamline your project planning...             │
│                                                    │
│     [Start Now →]  [Learn More]                   │
│                                                    │
│        Hero Graphics Section with Cards          │
│                                                    │
└────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────┐
│ Why Choose WebStudio?                             │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐           │
│ │ 📋 Forms │ │ ⚡ Speed │ │ 🔒 Secure│           │
│ │Comprehensive│Real-time Progress│               │
│ └──────────┘ └──────────┘ └──────────┘           │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐           │
│ │ 📊 Data  │ │ 🎨 Design│ │ 🚀 Deploy│           │
│ │Analytics │ │ Beautiful │ │Quick Btn │           │
│ └──────────┘ └──────────┘ └──────────┘           │
└────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────┐
│ What Can You Define?                              │
│ [📋 Project] [⭐ Features] [⚙️ Tech]   ...        │
└────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────┐
│ Ready to Get Started?                             │
│ [Create New Form]                                 │
└────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────┐
│ Footer                                            │
└────────────────────────────────────────────────────┘
```

### Interactive Elements

```
Navbar
├─ Logo (clickable - returns to landing)
└─ Get Started Button (→ Dashboard)

Hero Section
├─ Main Heading (animated gradient text)
├─ Subtitle
├─ [Start Now] Button (Primary)
└─ [Learn More] Button (Secondary)

Feature Cards (6 total)
├─ Icon (emoji)
├─ Title
├─ Description
└─ Hover animation (lift up)

Call-to-Action
└─ [Create New Form] Button

Footer Links
├─ Product Links
├─ Company Links
└─ Social Links
```

---

## 📊 Dashboard (`/dashboard`)

### Visual Layout

```
┌────────────────────────────────────────────────────┐
│ Requirements Dashboard        [+ New Form]         │
│ Manage your project forms...                       │
└────────────────────────────────────────────────────┘

┌──────────┬──────────┬──────────┬──────────┐
│ 5 Total  │ 2 Drafts │ 1 Approv │ 65% Avg  │
└──────────┴──────────┴──────────┴──────────┘

[All Forms] [Draft] [Submitted] [Approved]

┌───────────────────────────────────────────┐
│ E-Commerce Website    [Draft Badge]       │ 🟨
│ Complete redesign...                      │
│ ████░░░░░░░░░ 45% Complete               │
│ 📅 Jan 15, 2024  👤 Updated Jan 20       │
│ [Edit]  [Delete]                          │
└───────────────────────────────────────────┘

┌───────────────────────────────────────────┐
│ Mobile App Project    [Approved Badge]    │ 🟢
│ Native iOS/Android app...                 │
│ ████████░░░░░░░░░░░ 100% Complete        │
│ 📅 Jan 10, 2024  👤 Updated Jan 18       │
│ [Edit]  [Delete]                          │
└───────────────────────────────────────────┘

(More form cards...)
```

### Modal - New Form

```
┌─────────────────────────────────────┐
│ Create New Form              [✕]    │
├─────────────────────────────────────┤
│                                     │
│ Form Title *                        │
│ ┌───────────────────────────────┐  │
│ │ E-Commerce Website Redesign   │  │
│ └───────────────────────────────┘  │
│                                     │
│ Description                         │
│ ┌───────────────────────────────┐  │
│ │ Complete redesign with modern │  │
│ │ features...                   │  │
│ └───────────────────────────────┘  │
│                                     │
├─────────────────────────────────────┤
│              [Cancel]  [Create]     │
└─────────────────────────────────────┘
```

### Interactive Elements

```
Header
├─ Title "Requirements Dashboard"
├─ Subtitle
└─ [+ New Form] Button (opens modal)

Statistics Cards (4 total)
├─ Number
└─ Label

Filter Buttons
├─ [All Forms] (active by default)
├─ [Draft] (shows only drafts)
├─ [Submitted]
└─ [Approved]

Form Cards (Grid layout)
├─ Title + Status Badge
├─ Description preview
├─ Progress Bar
│  ├─ Fill animation
│  └─ Percentage text
├─ Metadata (dates)
└─ Action Buttons
   ├─ [Edit] → Opens FormBuilder
   └─ [Delete] → Confirms, then deletes

Modal Dialog
├─ Title input field
├─ Description textarea
├─ [Cancel] Button
└─ [Create] Button
```

### Data Displayed

```
Form Card Data:
├─ form.title
├─ form.status (colored badge)
├─ form.description
├─ form.progress (progress bar)
├─ form.createdAt (formatted date)
├─ form.updatedAt (formatted date)
└─ form.id (used for editing)

Status Badges:
├─ 🟨 Draft: #fbbf24 (yellow)
├─ 🔵 Submitted: #60a5fa (blue)
├─ 🟣 In-Review: #a78bfa (purple)
├─ 🟢 Approved: #34d399 (green)
└─ 🔴 Rejected: #f87171 (red)
```

---

## 📝 Form Builder (`/form/:id`)

### Visual Layout

```
┌─────────────────────────────────────────────────────┐
│ [←] Form Title         Status: Draft  Progress: 45% │
│                        [💾 Save Form]               │
├─────────────────────────────────────────────────────┤
│ ████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ 45%   │
├──────────────┬─────────────────────────────────────┤
│              │  Section Content                    │
│ 📋 Project   │  ┌────────────────────────────────┐ │
│ ⭐ Features  │  │ Project Information            │ │
│ ⚙️ Tech      │  │                                │ │
│ 🎨 Design    │  │ Project Name *                 │ │
│ 💰 Budget    │  │ [________________]             │ │
│              │  │                                │ │
│ 💡 Tip:      │  │ Project Goal *                 │ │
│ Fill out     │  │ [────────────────────────────] │ │
│ sections to  │  │                                │ │
│ improve your │  │ Target Audience                │ │
│ score        │  │ [────────────────────────────] │ │
│              │  │ ...                            │ │
│              │  └────────────────────────────────┘ │
├──────────────┴─────────────────────────────────────┤
│ [Back to Dashboard]  [📥 Export] [💾 Save & Cont] │
└─────────────────────────────────────────────────────┘
```

### Sidebar Tabs

```
📋 Project
   Status: ✓ (complete)

⭐ Features  
   Status: 3 (3 features added)

⚙️ Technology
   Status: ○ (not complete)

🎨 Design
   Status: ○ (not complete)

💰 Budget
   Status: ✓ (complete)

────────────────────
💡 Quick Tip
Fill out each section to
improve your form
completion score
```

### Features Section Example

```
Add New Feature
┌────────────────────────────────┐
│ Feature Name *                 │
│ [_____________________]        │
│                                │
│ Description                    │
│ [────────────────────────────] │
│                                │
│ Category      Priority         │
│ [_______]     [▼ Medium]       │
│                                │
│ [+ Add Feature]                │
└────────────────────────────────┘

Added Features (3)
┌─────────────────────┐
│ User Auth      [High]│  🟥
│ Social login, email │
│ [Delete]            │
└─────────────────────┘

┌─────────────────────┐
│ Search      [Medium] │  🟧
│ Multi-filter search │
│ [Delete]            │
└─────────────────────┘

┌─────────────────────┐
│ Mobile Responsive  │  🟨
│ [Low]               │
│ Responsive design   │
│ [Delete]            │
└─────────────────────┘
```

### Tech Preferences Section

```
Technology Preferences
┌────────────────────────────────────────┐
│ Frontend Framework                     │
│ [▼ Select]  ┌─────────────────────┐   │
│             │ React               │   │
│             │ Vue                 │   │
│             │ Angular             │   │
│             │ Svelte              │   │
│             │ Next.js             │   │
│             └─────────────────────┘   │
│                                        │
│ Backend Framework                      │
│ [▼ Node.js]                           │
│                                        │
│ Database Type                          │
│ [▼ MySQL]                             │
│                                        │
│ Hosting Platform                       │
│ [▼ AWS]                               │
│                                        │
│ ☑ SSL Certificate Required             │
│                                        │
│ Performance Requirements               │
│ [Page load < 2 seconds]               │
│                                        │
│ Scalability Needs                      │
│ [Handle 100k+ concurrent users]       │
└────────────────────────────────────────┘
```

### Interactive Elements & Interactions

```
Tab Navigation
├─ Click tab → Section content updates
├─ Active tab highlighted
├─ Status indicator shows completion

Form Fields
├─ Text inputs (focus state)
├─ Textareas (resizable)
├─ Dropdowns (select options)
├─ Checkboxes (toggle boolean)
└─ Radio buttons (select one)

Action Buttons
├─ Save Form
│  ├─ On click → Save to DB
│  ├─ Show "Saving..." state
│  ├─ Display success notification
│  └─ Update progress
├─ Add Feature (Features section)
│  ├─ Validate input
│  ├─ Add to list
│  └─ Clear form
├─ Delete Feature
│  ├─ Remove from list
│  └─ Update count
├─ Export
│  └─ Generate PDF/CSV
├─ Back to Dashboard
│  └─ Navigate to /dashboard
└─ Save & Continue
   ├─ Save current section
   ├─ Move to next section
   └─ Update progress

Progress Updates
├─ Auto-calculate based on filled fields
├─ Update progress bar
├─ Show percentage
└─ Update in header
```

---

## 🔄 Form States

### Draft
```
Form Status: 🟨 DRAFT
├─ All sections editable
├─ Can save anytime
├─ Can delete
└─ Progress tracked
```

### Submitted
```
Form Status: 🔵 SUBMITTED
├─ Sections editable
├─ Marked as submitted
└─ Awaiting review
```

### In-Review
```
Form Status: 🟣 IN-REVIEW
├─ May have reviewer comments
├─ Awaiting approval
└─ Cannot delete
```

### Approved
```
Form Status: 🟢 APPROVED
├─ Locked from editing
├─ Can be exported
└─ Archive-ready
```

### Rejected
```
Form Status: 🔴 REJECTED
├─ Reason provided
├─ Can edit & resubmit
└─ Back to draft
```

---

## 🎨 Component States

### Button States

```
Default:
┌─────────────────┐
│ Save Form       │
└─────────────────┘

Hover:
┌─────────────────┐
│ Save Form       │ (lifted, shadow)
└─────────────────┘

Active/Pressed:
┌─────────────────┐
│ Save Form       │ (pressed down)
└─────────────────┘

Disabled:
┌─────────────────┐
│ Save Form       │ (70% opacity)
└─────────────────┘ (cursor: not-allowed)

Loading:
┌─────────────────┐
│ Saving...       │
└─────────────────┘
```

### Input States

```
Empty/Default:
┌──────────────────────┐
│                      │
└──────────────────────┘

Focused:
┌──────────────────────┐ ◄─ Blue border
│                      │
└──────────────────────┘

Filled:
┌──────────────────────┐
│ User input text...   │
└──────────────────────┘

Error:
┌──────────────────────┐ ◄─ Red border
│ User input text...   │
└──────────────────────┘
⚠️ Error message

Disabled:
┌──────────────────────┐ ◄─ Gray background
│ (placeholder)        │
└──────────────────────┘ (cursor: not-allowed)
```

---

## 🔔 Notifications

### Success Notification
```
┌──────────────────────────────────┐
│ ✓ Form saved successfully!       │
└──────────────────────────────────┘
(Appears top-right, fades after 3s)
```

### Error Notification
```
┌──────────────────────────────────┐
│ ✕ Failed to save form            │
└──────────────────────────────────┘
(Appears top-right, stays until dismissed)
```

### Loading State
```
   ⟳ Loading form...
(Spinner animation)
```

---

## 📱 Mobile Responsive

### Mobile Dashboard
```
┌─────────────────────┐
│ Dashboard [Menu]    │
├─────────────────────┤
│ 5 Forms | 2 Draft   │
├─────────────────────┤
│ [All][Draft][Submit]│ (scrollable)
├─────────────────────┤
│ Form Card           │
│ ┌─────────────────┐ │
│ │ Project Name    │ │
│ │ ████░░░ 45%     │ │
│ │ [Edit][Delete]  │ │
│ └─────────────────┘ │
│                     │
│ (More cards below)  │
└─────────────────────┘
```

### Mobile Form Builder
```
┌─────────────────────┐
│ [←] Project    [✓]  │
├─────────────────────┤
│ ████░░░░░░ 45%      │
├─────────────────────┤
│ [📋][⭐][⚙️][🎨][💰]│ (horiz scroll)
├─────────────────────┤
│ Form Section        │
│                     │
│ Project Name *      │
│ [____________]      │
│                     │
│ Project Goal *      │
│ [____________]      │
│ [____________]      │
│                     │
├─────────────────────┤
│ [Back] [Save]       │
└─────────────────────┘
```

---

## 🎯 User Interaction Flows

### Creating a Form - Detailed Flow
```
1. User lands on Landing Page (/)
   ↓
2. Clicks [Get Started]
   ↓
3. Navigates to Dashboard (/dashboard)
   ↓
4. Clicks [+ New Form]
   ↓
5. Modal opens for form creation
   ↓
6. Enters Title & Description
   ↓
7. Clicks [Create Form]
   ↓
8. New form created in DB
   ↓
9. Redirects to /form/:id
   ↓
10. Form Builder loads with empty form
    ↓
11. User fills out sections
    ↓
12. Clicks [Save Form] or [Save & Continue]
    ↓
13. Form data sent to API
    ↓
14. Success notification shown
    ↓
15. Progress updated
```

### Editing Existing Form - Detailed Flow
```
1. User on Dashboard (/dashboard)
   ↓
2. Sees form card for "My Project"
   ↓
3. Clicks [Edit]
   ↓
4. Navigates to /form/123
   ↓
5. Form Builder loads with existing data
   ↓
6. User updates fields
   ↓
7. Status: Unsaved indicator appears
   ↓
8. User clicks [Save Form]
   ↓
9. Data sent to API with form ID
   ↓
10. Success notification shown
    ↓
11. Unsaved indicator removed
```

---

## 🎨 Color Reference

| Element | Color | Hex | Usage |
|---------|-------|-----|-------|
| Primary | Gradient | #667eea → #764ba2 | Buttons, headers, links |
| Success | Green | #10b981 | Checkmarks, approvals |
| Warning | Yellow | #fbbf24 | Draft status, warnings |
| Danger | Red | #f87171 | Errors, rejections |
| Info | Blue | #60a5fa | Submitted status |
| Secondary | Purple | #a78bfa | In-review status |
| Text Primary | Dark Gray | #1f2937 | Main text |
| Text Secondary | Medium Gray | #6b7280 | Secondary text |
| Border | Light Gray | #e5e7eb | Form borders |
| Background | Light Blue | #f5f7fa | Page background |

---

## ⌨️ Keyboard Shortcuts (Planned)

```
Ctrl/Cmd + S    → Save form
Ctrl/Cmd + D    → Delete form
Tab             → Navigate fields
Enter           → Submit form
Escape          → Close modal / Cancel
```

---

## 🔐 Accessibility Features

```
✓ Color contrast ≥ 4.5:1
✓ Focus visible on all interactive elements
✓ Semantic HTML structure
✓ Form labels associated with inputs
✓ Error messages linked to fields
✓ Keyboard navigation support
✓ Touch targets ≥ 44x44px
✓ ARIA labels where needed
```

---

## 📊 Performance Targets

```
Page Load: < 2s
Time to Interactive: < 3s
Form Save: < 1s
Modal Open: < 200ms
Animation Frame Rate: 60fps
```
