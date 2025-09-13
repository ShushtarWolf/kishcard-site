# NeoMaskan PWA - Complete UI/UX Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Design System](#design-system)
3. [Layout Structure](#layout-structure)
4. [Navigation System](#navigation-system)
5. [Page Components](#page-components)
6. [UI Components](#ui-components)
7. [Interactive Elements](#interactive-elements)
8. [Responsive Behavior](#responsive-behavior)
9. [User Flows](#user-flows)
10. [State Management](#state-management)
11. [Accessibility Features](#accessibility-features)
12. [Internationalization](#internationalization)

---

## Project Overview

**NeoMaskan** is a Progressive Web Application (PWA) designed for Kish Island residents and tourists. It serves as a comprehensive digital platform for real estate investment, financial services, city services, and tourism management.

### Key Features
- **Real Estate Investment Platform**: Sukuk-based investment opportunities
- **Digital Wallet**: Financial transactions and payment management
- **City Services**: Municipal services and fee payments
- **Tourism Services**: Reservations, coupons, and tourist information
- **Job Opportunities**: Employment listings and applications
- **Multi-role Support**: Resident, Tourist, and Admin interfaces
- **Bilingual Support**: Persian (RTL) and English (LTR)

---

## Design System

### Color Palette

#### Primary Colors
- **Primary Blue**: `#20B2AA` (Travel App Teal)
- **Secondary Orange**: `#FF6B35` (Travel App Orange)
- **Accent Purple**: `#8B5CF6`
- **Success Green**: `#10B981`
- **Warning Orange**: `#F59E0B`
- **Error Red**: `#EF4444`

#### Neutral Colors
- **Gray Scale**: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900
- **White**: `#FFFFFF`
- **Black**: `#000000`

#### Glass Morphism Colors
- **Glass Background**: `rgba(255, 255, 255, 0.1)`
- **Glass Border**: `rgba(255, 255, 255, 0.2)`
- **Glass Shadow**: `0 8px 32px rgba(0, 0, 0, 0.1)`

### Typography

#### Font Families
- **Primary**: 'Inter', 'SF Pro Text', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif
- **Display**: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif
- **Persian**: 'Vazir', 'Tahoma', sans-serif

#### Font Sizes
- **Large Title**: 34px (2.125rem)
- **Title 1**: 28px (1.75rem)
- **Title 2**: 22px (1.375rem)
- **Title 3**: 20px (1.25rem)
- **Body**: 16px (1rem)
- **Caption**: 12px (0.75rem)
- **Footnote**: 13px (0.8125rem)

#### Font Weights
- **Light**: 300
- **Regular**: 400
- **Medium**: 500
- **Semibold**: 600
- **Bold**: 700
- **Heavy**: 800

### Spacing System

#### Base Spacing Units
- **xs**: 4px (0.25rem)
- **sm**: 8px (0.5rem)
- **md**: 16px (1rem)
- **lg**: 24px (1.5rem)
- **xl**: 32px (2rem)
- **2xl**: 48px (3rem)
- **3xl**: 64px (4rem)

#### Travel App Specific Spacing
- **Container Padding**: 16px (1rem)
- **Section Padding**: 24px (1.5rem)
- **Card Padding**: 16px (1rem)
- **Button Padding**: 12px 24px (0.75rem 1.5rem)
- **Input Padding**: 12px 16px (0.75rem 1rem)

### Border Radius
- **xs**: 4px (0.25rem)
- **sm**: 6px (0.375rem)
- **md**: 8px (0.5rem)
- **lg**: 12px (0.75rem)
- **xl**: 16px (1rem)
- **2xl**: 24px (1.5rem)
- **3xl**: 32px (2rem)
- **full**: 9999px (50%)

### Shadows & Elevation
- **xs**: 0 1px 2px rgba(0, 0, 0, 0.05)
- **sm**: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)
- **md**: 0 4px 6px rgba(0, 0, 0, 0.07), 0 2px 4px rgba(0, 0, 0, 0.06)
- **lg**: 0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)
- **xl**: 0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04)
- **2xl**: 0 25px 50px rgba(0, 0, 0, 0.25)
- **inner**: inset 0 2px 4px rgba(0, 0, 0, 0.06)
- **glass**: 0 8px 32px rgba(0, 0, 0, 0.1)

---

## Layout Structure

### Main Application Layout (`app.vue`)

#### Header
- **Height**: 64px (4rem)
- **Background**: Glass morphism with backdrop blur
- **Content**: Logo, navigation, language toggle, notifications, user menu
- **Responsive**: Collapsible mobile menu on smaller screens

#### Main Content Area
- **Container**: Max-width 1280px (80rem) with horizontal padding
- **Background**: Gradient background with animated elements
- **Content**: Page-specific content via slot

#### Footer
- **Background**: Glass morphism footer
- **Sections**: Company info, quick links, services, support, newsletter
- **Bottom Bar**: Copyright and policy links

### Authentication Layout (`layouts/auth.vue`)

#### Structure
- **Full-screen**: Covers entire viewport
- **Background**: Gradient with grid pattern overlay
- **Content**: Centered authentication card
- **Decorative Elements**: Animated pulsing circles

#### Authentication Card
- **Width**: Max 448px (28rem)
- **Background**: Glass card with iOS-style styling
- **Content**: Form fields, buttons, and validation messages

### Admin Layout (`layouts/admin.vue`)

#### Structure
- **Header**: Admin-specific navigation with logout
- **Grid Layout**: 4-column grid (1 sidebar + 3 main content)
- **Sidebar**: Navigation menu with active state indicators
- **Main Content**: Admin dashboard content

---

## Navigation System

### Desktop Navigation
- **Primary Nav**: Home, Projects, Wallet, Investments, Jobs, Services
- **Role-based**: Different navigation items for residents vs tourists
- **User Menu**: Profile, Settings, Logout with avatar and role indicator

### Mobile Navigation
- **Hamburger Menu**: Collapsible navigation drawer
- **Touch-friendly**: Large touch targets (44px minimum)
- **Full-width**: Covers entire screen when open

### Breadcrumbs
- **Location**: Below header, above main content
- **Format**: Home > Section > Page
- **Interactive**: Clickable navigation elements

### Language Toggle
- **Position**: Top-right corner
- **Options**: Persian (فا) / English (EN)
- **Behavior**: Instant language switching with RTL/LTR layout changes

---

## Page Components

### Landing Page (`pages/index.vue`)

#### Hero Section
- **Background**: Animated gradient with floating elements
- **Logo**: Centered, 80px height with shadow
- **Title**: Large, bold, white text with gradient
- **Subtitle**: Medium, white text with max-width constraint
- **CTA Buttons**: Primary and secondary action buttons
- **Role Selection Modal**: Overlay modal for user role selection

#### Features Section
- **Grid Layout**: 3-column responsive grid
- **Feature Cards**: Glass morphism cards with icons
- **Icons**: Colored circular backgrounds with SVG icons
- **Content**: Title, description, and visual hierarchy

#### Role Selection Modal
- **Overlay**: Dark backdrop with blur effect
- **Modal**: White card with rounded corners
- **Options**: Resident and Tourist role cards
- **Selection**: Radio button style selection with visual feedback
- **Actions**: Continue and Cancel buttons

### Dashboard Page (`pages/dashboard.vue`)

#### Welcome Section
- **Background**: Blue gradient card
- **Content**: Personalized greeting with user name
- **Icon**: Large home icon in circular background

#### Quick Stats Grid
- **Layout**: 4-column responsive grid
- **Cards**: Glass morphism cards with metrics
- **Content**: Label, value, trend indicator, action button
- **Icons**: Colored circular backgrounds with relevant icons

#### Main Content Grid
- **Left Column**: Recent transactions, active projects (residents), tourist services (tourists)
- **Right Column**: Quick actions, notifications
- **Cards**: Consistent glass morphism styling

#### Recent Transactions
- **List**: Vertical list of transaction items
- **Items**: Icon, description, date, amount, status
- **Colors**: Green for credits, red for debits
- **Actions**: View all button

#### Active Projects (Residents)
- **Cards**: Project information with progress bars
- **Content**: Title, description, ROI, NeoSanj score, funding progress
- **Actions**: Invest now or view details buttons

#### Tourist Services
- **Grid**: 2-column service cards
- **Services**: Attraction reservations, discount coupons
- **Icons**: Service-specific icons with colored backgrounds

#### Quick Actions
- **Buttons**: Full-width action buttons
- **Icons**: Leading icons with text labels
- **Colors**: Role-specific color coding

#### Notifications
- **List**: Recent notifications with unread indicators
- **Content**: Message, timestamp, type indicator
- **Badge**: Unread count indicator

### Projects Page (`pages/projects/index.vue`)

#### Header Section
- **Title**: Page title with description
- **Actions**: Payment form, discount list, project registration buttons
- **Filters**: Category and sort dropdowns

#### Stats Cards
- **Grid**: 4-column statistics grid
- **Metrics**: Total projects, active projects, total funding, average ROI
- **Icons**: Relevant icons with colored backgrounds

#### Projects Grid
- **Layout**: 3-column responsive grid
- **Cards**: Project cards with images, status badges, and action buttons
- **Content**: Title, description, ROI, funding progress, NeoSanj score
- **Actions**: Invest now, view details, or status-specific buttons

#### Modals
- **Payment Form**: Fee payment modal with form fields
- **Discount List**: Tourist discount coupons modal
- **Project Registration**: New project submission modal

### Wallet Page (`pages/wallet.vue`)

#### Header Section
- **Title**: Page title with description
- **Actions**: Add funds and withdraw buttons

#### Balance Card
- **Background**: Blue gradient with white text
- **Content**: Balance amount, description, credit card icon
- **Layout**: Horizontal layout with icon on right

#### Stats Cards
- **Grid**: 3-column statistics grid
- **Metrics**: Total invested, total returns, total commissions
- **Icons**: Relevant icons with colored backgrounds

#### Transaction History
- **Header**: Title with filter and search controls
- **Filters**: Transaction type dropdown
- **Search**: Text input with magnifying glass icon
- **List**: Transaction items with icons, descriptions, amounts, dates
- **Status**: Badge indicators for transaction status

#### Modals
- **Add Funds**: Amount input, payment method selection
- **Withdraw**: Amount input, withdrawal method selection

---

## UI Components

### Cards

#### Glass Card iOS Style (`.glass-card-ios`)
- **Background**: Semi-transparent white with backdrop blur
- **Border**: Subtle border with glass effect
- **Shadow**: Soft shadow with glass morphism
- **Padding**: 16px (1rem) internal padding
- **Border Radius**: 12px (0.75rem)

#### Travel App Card (`.lg-card`)
- **Background**: White with subtle shadow
- **Border**: Light gray border
- **Padding**: 16px (1rem) internal padding
- **Border Radius**: 8px (0.5rem)
- **Hover**: Shadow elevation on hover

### Buttons

#### Primary Button (`.btn-ios`)
- **Background**: Blue gradient
- **Text**: White, semibold
- **Padding**: 12px 24px (0.75rem 1.5rem)
- **Border Radius**: 8px (0.5rem)
- **Shadow**: Medium shadow
- **Hover**: Shadow elevation increase

#### Secondary Button
- **Background**: Transparent
- **Border**: Blue border
- **Text**: Blue text
- **Padding**: 12px 24px (0.75rem 1.5rem)
- **Border Radius**: 8px (0.5rem)

#### Glass Button (`.glass-button`)
- **Background**: Semi-transparent with backdrop blur
- **Border**: Subtle glass border
- **Text**: Dark text
- **Padding**: 12px 24px (0.75rem 1.5rem)
- **Border Radius**: 8px (0.5rem)

### Form Elements

#### Input Fields
- **Background**: White with subtle border
- **Border**: Light gray, focus state blue
- **Padding**: 12px 16px (0.75rem 1rem)
- **Border Radius**: 8px (0.5rem)
- **Focus**: Blue border and shadow

#### Select Menus
- **Background**: White with dropdown arrow
- **Border**: Light gray border
- **Padding**: 12px 16px (0.75rem 1rem)
- **Border Radius**: 8px (0.5rem)

#### Textareas
- **Background**: White with subtle border
- **Border**: Light gray, focus state blue
- **Padding**: 12px 16px (0.75rem 1rem)
- **Border Radius**: 8px (0.5rem)
- **Resize**: Vertical resize enabled

### Badges

#### Status Badges
- **Background**: Color-coded backgrounds
- **Text**: White text
- **Padding**: 4px 8px (0.25rem 0.5rem)
- **Border Radius**: 4px (0.25rem)
- **Font Size**: 12px (0.75rem)

#### Notification Badges
- **Background**: Red with white text
- **Position**: Top-right corner of parent element
- **Size**: 20px diameter
- **Font Size**: 10px (0.625rem)

### Icons

#### SVG Icon Component
- **Size**: Configurable (16px, 20px, 24px, 32px, 40px, 64px)
- **Color**: Inherit from parent or configurable
- **Stroke Width**: 2px default
- **Library**: Comprehensive icon set including:
  - Navigation & UI icons
  - Business & Finance icons
  - Arrows & Navigation icons
  - Communication icons
  - Location & Travel icons
  - Time & Calendar icons
  - Status & Action icons
  - Documents & Files icons

### Loading States

#### Skeleton Loaders
- **Types**: Card, list, table, text, custom
- **Animation**: Shimmer effect with gradient
- **Colors**: Light gray with animated gradient
- **Duration**: 1.5s infinite loop

#### Loading Spinners
- **Types**: Primary, secondary, white, glass
- **Sizes**: Small (16px), medium (24px), large (32px), extra-large (40px)
- **Animation**: Rotating circle with easing
- **Duration**: 1s infinite linear

#### Loading States
- **Text**: "Loading..." with spinner
- **Overlay**: Semi-transparent background
- **Position**: Centered on parent element

### Empty States

#### Empty State Component
- **Icon**: Large contextual icon (64px)
- **Title**: Bold, descriptive title
- **Description**: Helpful description text
- **Actions**: Primary and secondary action buttons
- **Types**: No data, no results, no projects, error states

#### Error States
- **Icon**: Error or warning icon
- **Title**: Error title
- **Message**: Error description
- **Details**: Expandable technical details
- **Actions**: Retry, go back, go home buttons

---

## Interactive Elements

### Modals

#### Standard Modal
- **Overlay**: Dark backdrop with blur effect
- **Modal**: White card with rounded corners
- **Header**: Title with close button
- **Body**: Form fields or content
- **Footer**: Action buttons (Cancel, Submit)
- **Animation**: Fade in/out with scale effect

#### Sheet Modal (Bottom Sheet)
- **Position**: Bottom of screen
- **Background**: White with rounded top corners
- **Grabber**: Drag handle at top
- **Content**: Scrollable content area
- **Animation**: Slide up from bottom

### Dropdowns

#### User Menu Dropdown
- **Trigger**: User avatar with chevron
- **Position**: Bottom-right of trigger
- **Items**: Profile, Settings, Logout
- **Icons**: Leading icons for each item
- **Animation**: Fade in with slight scale

#### Select Dropdown
- **Trigger**: Input field with dropdown arrow
- **Position**: Below trigger
- **Options**: Scrollable list of options
- **Search**: Optional search functionality
- **Animation**: Fade in with slide down

### Tooltips

#### Hover Tooltips
- **Trigger**: Hover over element
- **Content**: Brief description or help text
- **Position**: Above or below trigger
- **Background**: Dark with white text
- **Animation**: Fade in/out

### Progress Indicators

#### Progress Bars
- **Background**: Light gray bar
- **Fill**: Colored fill (blue, green, etc.)
- **Animation**: Smooth width transition
- **Text**: Percentage or status text

#### Loading Progress
- **Type**: Linear or circular
- **Color**: Primary blue
- **Animation**: Smooth progress animation
- **Text**: Progress percentage or status

### Interactive Feedback

#### Button Press
- **Scale**: Slight scale down (0.95)
- **Duration**: 150ms
- **Easing**: Ease-out

#### Card Hover
- **Shadow**: Increased shadow elevation
- **Transform**: Slight lift (translateY(-2px))
- **Duration**: 200ms
- **Easing**: Ease-out

#### Input Focus
- **Border**: Blue border color
- **Shadow**: Blue shadow
- **Duration**: 200ms
- **Easing**: Ease-out

---

## Responsive Behavior

### Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 768px
- **Desktop**: 768px - 1024px
- **Large Desktop**: > 1024px

### Mobile Adaptations

#### Header
- **Logo**: Smaller size (32px height)
- **Navigation**: Hidden, replaced with hamburger menu
- **Actions**: Stacked vertically
- **Padding**: Reduced horizontal padding

#### Cards
- **Grid**: Single column layout
- **Padding**: Reduced padding (12px)
- **Spacing**: Reduced gap between cards

#### Forms
- **Inputs**: Full-width inputs
- **Buttons**: Full-width buttons
- **Spacing**: Increased vertical spacing

#### Modals
- **Width**: Full-width with margins
- **Padding**: Reduced padding
- **Content**: Scrollable content area

### Tablet Adaptations

#### Grid Layouts
- **Projects**: 2-column grid
- **Stats**: 2-column grid
- **Features**: 2-column grid

#### Navigation
- **Desktop Nav**: Visible
- **Mobile Menu**: Hidden
- **Spacing**: Standard spacing

### Desktop Adaptations

#### Grid Layouts
- **Projects**: 3-column grid
- **Stats**: 4-column grid
- **Features**: 3-column grid

#### Layout
- **Max Width**: 1280px container
- **Padding**: Standard padding
- **Spacing**: Full spacing system

---

## User Flows

### Authentication Flow

#### Role Selection
1. **Landing Page**: User sees role selection modal
2. **Role Options**: Resident or Tourist selection
3. **Selection**: Click on desired role card
4. **Confirmation**: Visual feedback with radio button
5. **Continue**: Click continue button
6. **Navigation**: Redirect to login page with role parameter

#### Login Process
1. **Login Form**: Email/phone and password fields
2. **Validation**: Client-side validation
3. **Submission**: API call with credentials
4. **Success**: Redirect to dashboard
5. **Error**: Display error message

#### Registration Process
1. **Registration Form**: Personal information fields
2. **Role Selection**: Resident or Tourist selection
3. **Validation**: Form validation
4. **Submission**: API call with user data
5. **Success**: Auto-login and redirect to dashboard

### Dashboard Flow

#### Resident Dashboard
1. **Welcome**: Personalized greeting
2. **Quick Stats**: Portfolio value, wallet balance, active investments
3. **Recent Transactions**: Latest transaction history
4. **Active Projects**: Available investment opportunities
5. **Quick Actions**: Navigate to key features
6. **Notifications**: Recent notifications

#### Tourist Dashboard
1. **Welcome**: Personalized greeting
2. **Quick Stats**: Wallet balance, reservations, coupons
3. **Tourist Services**: Attraction reservations, discount coupons
4. **Quick Actions**: Navigate to tourist features
5. **Notifications**: Recent notifications

### Investment Flow

#### Project Browsing
1. **Projects Page**: View all available projects
2. **Filtering**: Filter by category, sort by criteria
3. **Project Cards**: View project details and progress
4. **Project Details**: Click to view full project information

#### Investment Process
1. **Project Selection**: Choose project to invest in
2. **Investment Form**: Enter investment amount
3. **Confirmation**: Review investment details
4. **Payment**: Process payment through wallet
5. **Success**: Investment confirmation and tracking

### Wallet Flow

#### Adding Funds
1. **Wallet Page**: Navigate to wallet
2. **Add Funds**: Click add funds button
3. **Amount Input**: Enter amount to add
4. **Payment Method**: Select payment method
5. **Confirmation**: Review transaction details
6. **Processing**: Process payment
7. **Success**: Funds added to wallet

#### Making Payments
1. **Payment Form**: Fill out payment details
2. **Amount**: Enter payment amount
3. **Description**: Add payment description
4. **Submission**: Submit payment
5. **Processing**: Process payment
6. **Confirmation**: Payment confirmation

---

## State Management

### Authentication Store

#### State
- **User**: Current user object
- **Is Authenticated**: Boolean authentication status
- **Is Loading**: Loading state for auth operations
- **Error**: Error message for failed operations
- **Selected Role**: User's selected role (resident/tourist/admin)

#### Getters
- **Is Resident**: Check if user is resident
- **Is Tourist**: Check if user is tourist
- **Is Admin**: Check if user is admin
- **Full Name**: User's full name
- **User Initials**: User's initials for avatar

#### Actions
- **Login**: Authenticate user with credentials
- **Register**: Register new user
- **Logout**: Clear authentication and redirect
- **Check Auth**: Verify stored authentication
- **Update Profile**: Update user profile information

### Wallet Store

#### State
- **Balance**: Current wallet balance
- **Transactions**: Transaction history
- **Is Loading**: Loading state for operations
- **Error**: Error message for failed operations

#### Getters
- **Total Invested**: Sum of investment transactions
- **Total Returns**: Sum of return transactions
- **Total Commissions**: Sum of commission transactions
- **Recent Transactions**: Latest 10 transactions
- **Transactions By Type**: Filter transactions by type

#### Actions
- **Fetch Transactions**: Load user's transaction history
- **Add Funds**: Add money to wallet
- **Withdraw**: Withdraw money from wallet
- **Make Investment**: Invest in project
- **Add Return**: Add investment return
- **Add Commission**: Add commission payment

### Projects Store

#### State
- **Projects**: Available projects
- **Investments**: User investments
- **Is Loading**: Loading state for operations
- **Error**: Error message for failed operations

#### Getters
- **Active Projects**: Projects currently funding
- **Completed Projects**: Finished projects
- **Pending Projects**: Projects awaiting approval
- **Approved Projects**: Approved projects
- **Projects By Category**: Filter projects by category
- **Project By ID**: Get specific project
- **User Investments**: Get user's investments
- **Total Invested**: Sum of user investments
- **Funding Progress**: Project funding percentage

#### Actions
- **Fetch Projects**: Load all projects
- **Invest In Project**: Make investment in project
- **Add Expert Evaluation**: Add expert evaluation
- **Approve Project**: Approve project
- **Reject Project**: Reject project

### Coupons Store

#### State
- **Coupons**: Available coupons
- **Is Loading**: Loading state for operations
- **Error**: Error message for failed operations

#### Getters
- **Active Coupons**: Currently active coupons
- **Coupons By Category**: Filter coupons by category
- **Coupon By ID**: Get specific coupon

#### Actions
- **Fetch Coupons**: Load all coupons
- **Get Coupon**: Get specific coupon details

---

## Accessibility Features

### Keyboard Navigation
- **Tab Order**: Logical tab sequence through interactive elements
- **Focus Indicators**: Clear visual focus indicators
- **Skip Links**: Skip to main content link
- **Keyboard Shortcuts**: Common keyboard shortcuts

### Screen Reader Support
- **ARIA Labels**: Descriptive labels for screen readers
- **Role Attributes**: Proper role attributes for elements
- **Alt Text**: Descriptive alt text for images
- **Semantic HTML**: Proper HTML semantics

### Touch Accessibility
- **Touch Targets**: Minimum 44px touch targets
- **Touch Feedback**: Visual feedback for touch interactions
- **Gesture Support**: Swipe and pinch gestures where appropriate

### Visual Accessibility
- **Color Contrast**: WCAG AA compliant color contrast
- **Text Size**: Scalable text sizes
- **Focus Indicators**: High contrast focus indicators
- **Error States**: Clear error state indicators

---

## Internationalization

### Language Support
- **Persian (RTL)**: Right-to-left text direction
- **English (LTR)**: Left-to-right text direction
- **Font Selection**: Persian fonts for Persian text
- **Layout Mirroring**: RTL layout adjustments

### RTL Adaptations
- **Text Alignment**: Right-aligned text for Persian
- **Icon Mirroring**: Horizontal flip for directional icons
- **Layout Direction**: Reversed flex directions
- **Padding/Margins**: Adjusted spacing for RTL

### Translation Keys
- **Common**: Shared translations across components
- **Pages**: Page-specific translations
- **Components**: Component-specific translations
- **Forms**: Form field translations
- **Messages**: Success/error message translations

### Date/Number Formatting
- **Persian**: Persian calendar and number formatting
- **English**: Gregorian calendar and number formatting
- **Currency**: Iranian Rial (IRR) formatting
- **Numbers**: Locale-specific number formatting

---

## Technical Implementation Notes

### Framework
- **Nuxt.js**: Vue.js framework with SSR support
- **Vue 3**: Composition API with TypeScript
- **Pinia**: State management
- **Tailwind CSS**: Utility-first CSS framework
- **Nuxt UI**: Component library

### Styling
- **CSS Variables**: Design token system
- **Glass Morphism**: Backdrop blur effects
- **Responsive Design**: Mobile-first approach
- **Animation**: CSS transitions and keyframes

### Performance
- **Lazy Loading**: Component and image lazy loading
- **Code Splitting**: Route-based code splitting
- **PWA**: Progressive Web App features
- **Caching**: Service worker caching

### Development
- **TypeScript**: Type safety throughout
- **ESLint**: Code linting and formatting
- **Hot Reload**: Development hot reload
- **Build Optimization**: Production build optimization

---

This documentation provides a comprehensive guide for recreating the NeoMaskan PWA interface. Every visual element, interaction pattern, and user flow has been detailed to ensure an identical recreation of the original application.
