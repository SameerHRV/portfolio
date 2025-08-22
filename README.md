# Professional Web Developer Portfolio

A modern, responsive portfolio website built with Next.js 15, TypeScript, and Tailwind CSS. Features a clean design with dark/light theme support, smooth animations, and optimized performance.

## 🚀 Features

- **Modern Design**: Clean, professional layout with gradient accents
- **Responsive**: Fully responsive design that works on all devices
- **Dark/Light Theme**: Toggle between dark and light modes with system preference detection
- **Smooth Animations**: Framer Motion animations and smooth scrolling
- **SEO Optimized**: Proper meta tags, sitemap, and structured data
- **Performance Optimized**: Fast loading with Next.js 15 and optimized images
- **Contact Form**: Functional contact form with email integration ready
- **Resume Download**: Downloadable PDF resume functionality
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **UI Components**: Radix UI
- **Theme**: next-themes
- **Icons**: Lucide React, Radix Icons
- **Email**: EmailJS (ready for integration)
- **Deployment**: Vercel (recommended)

## 📁 Project Structure

```
├── app/
│   ├── _sections/          # Reusable page sections
│   │   ├── hero/           # Hero section with introduction
│   │   ├── skills/         # Skills showcase with progress bars
│   │   ├── projects/       # Featured projects gallery
│   │   ├── experience/     # Work experience timeline
│   │   ├── testimonials/   # Client testimonials carousel
│   │   └── contact/        # Contact form section
│   ├── about/              # About page
│   ├── projects/           # Projects showcase page
│   ├── experience/         # Experience page
│   ├── contact/            # Contact page
│   ├── globals.css         # Global styles and CSS variables
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Homepage
│   └── sitemap.ts          # SEO sitemap
├── components/             # Reusable UI components
│   ├── header.tsx          # Navigation header
│   ├── footer.tsx          # Footer with social links
│   ├── navigation-menu.tsx # Responsive navigation
│   └── theme-switcher.tsx  # Dark/light theme toggle
├── common/                 # Common UI components
├── context/                # React context providers
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions
├── public/                 # Static assets
│   ├── resume.pdf          # Downloadable resume
│   └── placeholder-*.jpg   # Placeholder images
└── styles/                 # Additional stylesheets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd portfolio-website
```

2. Install dependencies:

```bash
npm install
# or
pnpm install
```

3. Set up environment variables:

```bash
cp .env.local.example .env.local
```

4. Update the environment variables in `.env.local`:

```env
# Email Service Configuration (for contact form)
EMAILJS_SERVICE_ID=your_service_id
EMAILJS_TEMPLATE_ID=your_template_id
EMAILJS_PUBLIC_KEY=your_public_key

# Optional: Analytics
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

5. Run the development server:

```bash
npm run dev
# or
pnpm dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Customization

### Personal Information

Update the following files with your personal information:

1. **Hero Section** (`app/_sections/hero/index.tsx`):

   - Name and title
   - Professional description
   - Social media links

2. **About Page** (`app/about/page.tsx`):

   - Personal story
   - Profile image
   - Quick facts

3. **Skills** (`app/_sections/skills/index.tsx`):

   - Technology skills and proficiency levels
   - Statistics

4. **Projects** (`app/_sections/projects/index.tsx` and `app/projects/page.tsx`):

   - Project details, images, and links
   - Technologies used

5. **Experience** (`app/_sections/experience/index.tsx`):

   - Work history
   - Job descriptions and achievements

6. **Contact Information** (`app/_sections/contact/index.tsx`):
   - Email, phone, and location
   - Social media links

### Styling

- **Colors**: Update the gradient colors in Tailwind classes (from-blue-600 to-purple-600)
- **Fonts**: Modify font imports in `app/layout.tsx`
- **Theme**: Customize theme colors in `context/portfolio-theme-provider.tsx`

### Images

Replace placeholder images in the `public/` directory:

- `placeholder-user.jpg` - Your profile photo
- `placeholder.jpg` - Project screenshots
- `resume.pdf` - Your actual resume

## 📧 Email Integration

To enable the contact form:

1. Sign up for [EmailJS](https://www.emailjs.com/)
2. Create an email service and template
3. Update the environment variables
4. Uncomment the EmailJS integration code in `app/_sections/contact/index.tsx`

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy automatically on every push

### Other Platforms

The portfolio can be deployed on any platform that supports Next.js:

- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 🔧 Performance Optimizations

- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Automatic code splitting with Next.js
- **CSS Optimization**: Tailwind CSS purging unused styles
- **Bundle Analysis**: Use `npm run build` to analyze bundle size
- **Caching**: Proper caching headers for static assets

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Radix UI](https://www.radix-ui.com/) - Unstyled UI components
- [Lucide](https://lucide.dev/) - Beautiful icons

---

**Note**: Remember to update all placeholder content with your actual information before deploying to production.
