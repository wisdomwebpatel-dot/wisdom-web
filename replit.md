# WisdomWeb IT Services Platform

## Overview

WisdomWeb is a professional IT services website built with Flask that showcases comprehensive technology solutions including web development, mobile app development, SEO optimization, and UI/UX design services. The platform serves as both a company portfolio and client acquisition tool, featuring service descriptions, blog content, project showcases, and contact functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Template Engine**: Jinja2 templating with Flask for server-side rendering
- **CSS Framework**: Bootstrap 5 with dark theme for responsive design
- **JavaScript**: Vanilla JavaScript for client-side interactions and animations
- **UI Components**: Custom CSS animations, intersection observers for scroll effects, and form validation
- **Styling**: Custom CSS variables for theming with Font Awesome icons for visual elements

### Backend Architecture
- **Web Framework**: Flask (Python) as the main web application framework
- **Application Structure**: Single-file application (app.py) with route handlers for all pages
- **Data Management**: In-memory data structures for blog posts and portfolio content (no database)
- **Session Management**: Flask sessions with configurable secret key from environment variables
- **Logging**: Python logging configured at DEBUG level for development

### Content Management
- **Static Content**: Hardcoded blog posts and portfolio data within the application
- **Template Inheritance**: Base template pattern for consistent layout across all pages
- **SEO Optimization**: Meta tags, Open Graph tags, and structured navigation implemented in templates
- **Responsive Design**: Mobile-first approach with Bootstrap grid system

### Navigation Structure
- **Main Pages**: Home, Services overview, About, Portfolio, Blog, Contact
- **Service Pages**: Dedicated pages for Web Development, Mobile App Development, SEO, and UI/UX Design
- **Blog System**: Individual blog post pages with social sharing functionality
- **Contact Form**: Form handling with Flash messages for user feedback

## External Dependencies

### CSS and JavaScript Libraries
- **Bootstrap 5**: Frontend framework loaded from CDN with dark theme support
- **Font Awesome 6**: Icon library for UI elements
- **Custom CSS**: Local stylesheet for animations and custom styling

### Image Resources
- **Pixabay**: External image hosting for all visual content including hero images, service illustrations, and blog post images

### Development Environment
- **Flask**: Python web framework for application structure
- **Environment Variables**: SESSION_SECRET for Flask session management
- **Python Logging**: Built-in logging module for debugging and monitoring

### Potential Future Integrations
- Database system (currently using in-memory data)
- Email service for contact form processing
- Content Management System for dynamic blog and portfolio management
- Analytics platform for user behavior tracking