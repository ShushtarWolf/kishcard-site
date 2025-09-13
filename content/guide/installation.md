---
title: "Installation and Setup Guide"
description: "Complete guide for setting up and running the NeoMaskan PWA locally"
category: "development"
difficulty: "beginner"
estimatedTime: "15 minutes"
prerequisites: ["Node.js 18+", "Git", "Modern browser"]
---

# Installation and Setup Guide

This guide will help you set up and run the NeoMaskan PWA locally for development and testing.

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (version 18 or higher) or **Bun** (recommended)
- **Git** for version control
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code recommended)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd neomaskan-pwa
```

### 2. Install Dependencies

Using Bun (recommended):
```bash
bun install
```

Or using npm:
```bash
npm install
```

### 3. Start Development Server

Using Bun:
```bash
bun run dev
```

Or using npm:
```bash
npm run dev
```

### 4. Open in Browser

Navigate to `http://localhost:3000` in your web browser.

## 🔧 Development Commands

### Available Scripts

```bash
# Development
bun run dev          # Start development server with hot reload
bun run build        # Build the application for production
bun run preview      # Preview the production build locally
bun run generate     # Generate static site

# Code Quality
bun run lint         # Run ESLint to check code quality
bun run type-check   # Run TypeScript type checking

# PWA Testing
bun run dev:pwa      # Start dev server with PWA features
```

### Build for Production

```bash
# Build the application
bun run build

# Preview the production build
bun run preview
```

## 🌐 Environment Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# App Configuration
NUXT_PUBLIC_APP_NAME=NeoMaskan
NUXT_PUBLIC_APP_VERSION=1.0.0
NUXT_PUBLIC_APP_DESCRIPTION=All-in-one platform for Kish Island residents and visitors

# API Configuration (for future backend integration)
NUXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
NUXT_PUBLIC_API_TIMEOUT=10000

# PWA Configuration
NUXT_PUBLIC_PWA_NAME=NeoMaskan
NUXT_PUBLIC_PWA_SHORT_NAME=NeoMaskan
NUXT_PUBLIC_PWA_DESCRIPTION=Kish Citizen Card Platform

# Feature Flags
NUXT_PUBLIC_ENABLE_ANALYTICS=false
NUXT_PUBLIC_ENABLE_DEBUG=true
```

### Development vs Production

The application automatically detects the environment:
- **Development**: Hot reload, debug mode, detailed error messages
- **Production**: Optimized builds, minified code, PWA features enabled

## 📱 PWA Testing

### Install as PWA

1. Open the application in Chrome or Edge
2. Look for the "Install" button in the address bar
3. Click "Install" to add to home screen
4. Test offline functionality

### PWA Features to Test

- **Installation**: App can be installed on device
- **Offline Mode**: Core features work without internet
- **Push Notifications**: Notifications work when app is closed
- **Responsive Design**: Works on mobile and desktop
- **Fast Loading**: App loads quickly and efficiently

## 🧪 Testing the Application

### Demo Credentials

Use these credentials to test different user roles:

#### Kish Resident
- **Identifier**: `demo`
- **Password**: `demo`
- **Role**: Resident

#### Tourist
- **Identifier**: `demo`
- **Password**: `demo`
- **Role**: Tourist

#### Administrator
- **Identifier**: `demo`
- **Password**: `demo`
- **Role**: Admin

### Test Scenarios

1. **User Registration**: Test the registration flow for residents and tourists
2. **Authentication**: Verify login works for all user roles
3. **Investment Flow**: Complete a full investment process
4. **Wallet Operations**: Test adding funds, withdrawals, and transactions
5. **Reservations**: Book attractions and services
6. **Coupons**: Claim and use city coupons
7. **Admin Functions**: Test project approval and user management

### Browser Testing

Test the application in multiple browsers:
- **Chrome**: Full PWA support
- **Firefox**: Good PWA support
- **Safari**: iOS PWA support
- **Edge**: Windows PWA support

### Mobile Testing

1. **Responsive Design**: Test on various screen sizes
2. **Touch Interactions**: Verify touch gestures work properly
3. **Mobile PWA**: Install and test on mobile devices
4. **Performance**: Check loading times on mobile networks

## 🔍 Debugging

### Development Tools

- **Vue DevTools**: Install browser extension for Vue debugging
- **Nuxt DevTools**: Built-in development tools
- **Network Tab**: Monitor API calls and performance
- **Console**: Check for JavaScript errors

### Common Issues

#### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules .nuxt
bun install
bun run dev
```

#### PWA Issues
```bash
# Clear service worker cache
# In browser: DevTools > Application > Storage > Clear storage
```

#### TypeScript Errors
```bash
# Run type checking
bun run type-check
```

### Debug Mode

Enable debug mode by setting:
```env
NUXT_PUBLIC_ENABLE_DEBUG=true
```

This will show:
- Detailed error messages
- Performance metrics
- Debug information in console

## 📊 Performance Monitoring

### Lighthouse Audit

Run Lighthouse audit to check:
- Performance score
- Accessibility compliance
- Best practices
- SEO optimization
- PWA compliance

### Performance Metrics

Monitor these key metrics:
- **First Contentful Paint (FCP)**: < 1.5s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Cumulative Layout Shift (CLS)**: < 0.1
- **First Input Delay (FID)**: < 100ms

## 🚀 Deployment

### Static Site Generation

```bash
# Generate static site
bun run generate

# Files will be in dist/ directory
```

### Docker Deployment

```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "run", "preview"]
```

### Platform Deployment

#### Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

#### Netlify
```bash
# Build command
bun run generate

# Publish directory
dist
```

## 🔧 Customization

### Branding

Update the following files to customize branding:
- `public/icon-*.png`: App icons
- `assets/css/main.css`: Color scheme and styles
- `nuxt.config.ts`: App metadata
- `locales/*.json`: App name and descriptions

### Features

Enable/disable features in `nuxt.config.ts`:
```typescript
export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      enableAnalytics: false,
      enableDebug: true,
      enablePWA: true
    }
  }
})
```

## 📚 Additional Resources

- [Nuxt 4 Documentation](https://nuxt.com/)
- [Nuxt UI Documentation](https://ui.nuxt.com/)
- [PWA Documentation](https://web.dev/progressive-web-apps/)
- [Vue 3 Documentation](https://vuejs.org/)

## 🆘 Troubleshooting

### Common Problems

1. **Port Already in Use**
   ```bash
   # Use different port
   bun run dev --port 3001
   ```

2. **Module Not Found**
   ```bash
   # Clear cache and reinstall
   rm -rf node_modules .nuxt
   bun install
   ```

3. **Build Fails**
   ```bash
   # Check Node.js version
   node --version
   # Should be 18 or higher
   ```

### Getting Help

- Check the [README.md](./README.md) for general information
- Review [user scenarios](./user-scenarios.md) for testing guidance
- Create an issue in the repository for bugs
- Check Nuxt and Vue documentation for framework-specific issues

---

Happy coding! 🚀
