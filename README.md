# Prisha Foundation - Speech Therapy Clinic Website

A modern, responsive React web application for Prisha Foundation, a speech therapy clinic specializing in helping children with autism communicate better.

## Features

### 🏠 **Home Page**
- Hero section with compelling tagline
- Quick "Book an Appointment" button
- Introduction to clinic services
- Call-to-action sections

### 👥 **About Us Page**
- Clinic mission and values
- Founder's story and credentials
- Team member profiles
- Professional background information

### 🎯 **Services Page**
- Speech Therapy for Autism
- Language Therapy
- Social Skills Therapy
- Detailed service descriptions
- Therapy process overview

### 💬 **Testimonials Page**
- Parent testimonials and reviews
- Success stories with milestones
- Progress highlights
- Real family experiences

### 📚 **Resources/Blog Page**
- Educational articles and tips
- Video content for parents
- Downloadable guides and checklists
- Newsletter subscription

### 📞 **Contact Us Page**
- Contact information and office hours
- Interactive contact form
- Map placeholder for location
- Multiple contact methods

### 📅 **Booking Page**
- Interactive time slot selection
- 45-minute session slots (9 AM - 5 PM)
- Real-time availability display
- Complete booking form with validation
- Date picker for appointment scheduling

### 🎨 **Design Features**
- Clean, modern UI with Tailwind CSS
- Fully responsive design (mobile-first)
- Accessible color scheme and typography
- Professional clinic branding
- Smooth transitions and hover effects

## Technology Stack

- **React 18** with TypeScript
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Create React App** for build tooling

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd prisha-foundation
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

```bash
npm run build
```

This builds the app for production to the `build` folder.

## Project Structure

```
src/
├── components/
│   ├── Header.tsx          # Navigation header
│   └── Footer.tsx          # Site footer
├── pages/
│   ├── Home.tsx            # Landing page
│   ├── About.tsx           # About us page
│   ├── Services.tsx        # Services overview
│   ├── Testimonials.tsx    # Client testimonials
│   ├── Resources.tsx       # Blog and resources
│   ├── Contact.tsx         # Contact information
│   └── Booking.tsx         # Appointment booking
├── App.tsx                 # Main app component with routing
├── index.tsx               # App entry point
└── index.css               # Global styles with Tailwind
```

## Key Features

### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Touch-friendly interface elements
- Optimized for all screen sizes

### Accessibility
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- High contrast color scheme

### Performance
- Optimized bundle size
- Lazy loading for images
- Efficient state management
- Fast page transitions

## Customization

### Colors
The app uses a custom color palette defined in `tailwind.config.js`:
- Primary: Blue tones for trust and professionalism
- Secondary: Yellow tones for warmth and energy
- Gray: Neutral tones for text and backgrounds

### Content
All content is easily customizable through the component files. Simply edit the text, images, and data arrays in each page component.

### Styling
Tailwind CSS classes are used throughout for consistent styling. The design system can be extended by modifying the Tailwind configuration.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for Prisha Foundation. All rights reserved.

## Support

For technical support or questions about this website, please contact the development team or reach out to Prisha Foundation directly.

---

**Prisha Foundation** - Helping Children with Autism Communicate Better