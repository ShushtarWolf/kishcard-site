# NeoMaskan PWA - Kish Citizen Card Platform

A comprehensive Progressive Web Application (PWA) for Kish Island residents and visitors, combining real estate investment, financial services, and smart city amenities.

## 🏝️ About NeoMaskan

NeoMaskan is an all-in-one platform that transforms the traditional Kish citizen card into a gateway for diverse smart services. The platform combines innovative housing finance features with everyday city services, providing a seamless bilingual experience (English and Persian) for users.

## ✨ Features

### 🏠 Real Estate Investment
- **Project Browsing**: Discover carefully vetted real estate development projects
- **NeoSanj Evaluation**: Decentralized expert evaluation system for transparent project assessment
- **Micro-Sukuk Crowdfunding**: Invest in projects through Islamic bond (sukuk) crowdfunding
- **Secondary Market Trading**: Trade sukuk units for liquidity
- **Affiliate Marketing**: Earn commissions through the ForushYar referral system

### 💰 Financial Services
- **Digital Wallet**: Integrated wallet connected to Kish citizen card
- **Installment Management**: Track and manage payment schedules
- **Smart Notifications**: Real-time alerts for payments, returns, and updates
- **Loyalty Rewards**: Gamified system with points and badges

### 🏙️ City Life & Tourism
- **Reservations**: Book attractions, restaurants, hotels, and transport
- **City Coupons**: Access municipal discounts and offers
- **Job Board**: Find employment opportunities on Kish Island
- **Local Services**: Access to city utilities and information

### 👥 User Management
- **Role-Based Access**: Separate experiences for residents, tourists, and admins
- **Kish Card Integration**: Seamless authentication using citizen card
- **Bilingual Support**: Full Persian and English language support
- **PWA Features**: Installable app with offline capabilities

## 🛠️ Technology Stack

- **Framework**: Nuxt 4 (Vue 3)
- **UI Library**: Nuxt UI with Tailwind CSS
- **State Management**: Pinia
- **Internationalization**: Nuxt i18n
- **PWA**: Vite PWA with service workers
- **Content Management**: Nuxt Content
- **Package Manager**: Bun

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or Bun
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd neomaskan-pwa
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Start development server**
   ```bash
   bun run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

### Demo Credentials

Use these credentials to test different user roles:

- **Kish Resident**: `demo` / `demo`
- **Tourist**: `demo` / `demo`
- **Admin**: `demo` / `demo`

## 📱 PWA Features

- **Installable**: Add to home screen on mobile and desktop
- **Offline Support**: Core features work without internet connection
- **Push Notifications**: Real-time updates and reminders
- **Responsive Design**: Optimized for all device sizes

## 🌐 Internationalization

The app supports both Persian (RTL) and English (LTR) languages:
- Automatic language detection
- RTL layout support for Persian
- Localized content and formatting
- Currency and date formatting

## 🏗️ Project Structure

```
neomaskan-pwa/
├── assets/           # Global styles and assets
├── components/       # Reusable Vue components
├── composables/      # Vue composables
├── content/          # Static content and documentation
├── layouts/          # Page layouts
├── locales/          # Translation files
├── middleware/       # Route middleware
├── pages/            # Application pages
├── public/           # Static assets
├── stores/           # Pinia stores
└── nuxt.config.ts    # Nuxt configuration
```

## 🎯 User Roles

### Kish Resident (کیشوند)
- Access to investment opportunities
- Financial services and wallet
- Local citizen benefits
- Installment management

### Tourist/Visitor
- Tourism services and reservations
- City coupons and offers
- Basic wallet for travel expenses
- Local information and guides

### Administrator
- Project approval and management
- User oversight
- System analytics and reports
- Content management

## 🔧 Development

### Available Scripts

```bash
# Development
bun run dev          # Start development server
bun run build        # Build for production
bun run preview      # Preview production build
bun run generate     # Generate static site

# Code Quality
bun run lint         # Run ESLint
bun run type-check   # Run TypeScript checks
```

### Environment Variables

Create a `.env` file in the root directory:

```env
# App Configuration
NUXT_PUBLIC_APP_NAME=NeoMaskan
NUXT_PUBLIC_APP_VERSION=1.0.0

# API Configuration (for future backend integration)
NUXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
```

## 📊 Mock Data

The application includes comprehensive mock data for demonstration:
- Sample real estate projects
- User transactions and investments
- City coupons and offers
- Job listings
- System notifications

## 🎨 Design System

- **Colors**: Kish Island inspired blue and turquoise palette
- **Typography**: Clean, readable fonts with Persian support
- **Components**: Consistent UI components using Nuxt UI
- **Responsive**: Mobile-first design approach
- **Accessibility**: WCAG compliant components

## 🔒 Security Features

- Role-based access control
- Route protection middleware
- Input validation and sanitization
- Secure authentication flow
- PWA security headers

## 📈 Performance

- **Lazy Loading**: Components and routes loaded on demand
- **Image Optimization**: Automatic image optimization
- **Caching**: Service worker caching strategies
- **Bundle Splitting**: Optimized JavaScript bundles
- **SEO**: Server-side rendering for better SEO

## 🧪 Testing

The application includes:
- Component testing setup
- E2E testing configuration
- Mock data for testing scenarios
- User journey documentation

## 📚 Documentation

Additional documentation is available in the `content/` directory:
- User scenarios and workflows
- API documentation
- Component documentation
- Deployment guides

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation in the `content/` directory
- Review the user scenarios and workflows

## 🚀 Deployment

The application can be deployed to various platforms:
- **Vercel**: Optimized for Nuxt applications
- **Netlify**: Static site generation support
- **Docker**: Containerized deployment
- **Traditional Hosting**: Node.js server deployment

## 🔮 Future Enhancements

- Real backend API integration
- Advanced analytics and reporting
- Mobile app versions
- Blockchain integration for sukuk
- AI-powered project recommendations
- Enhanced offline capabilities

---

Built with ❤️ for the Kish Island community