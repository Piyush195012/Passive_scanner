# TraceDrill Web Application

## Project Overview
TraceDrill is a modern cybersecurity company specializing in advanced threat detection, vulnerability management, and 24/7 security monitoring. This web application serves as the digital front for TraceDrill, showcasing its services, expertise, and commitment to protecting global clients. Built with Next.js, the app delivers a fast, secure, and engaging user experience.

## Features
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices
- **Lottie Animations:** Engaging, lightweight animations for a modern look
- **Dynamic Stats:** Animated statistics highlighting company achievements
- **Performance Optimizations:** Fast load times and efficient resource usage
- **Security Best Practices:** Regularly audited dependencies and secure coding standards
- **Contact & About Sections:** Easy access to company information and communication

## Tech Stack
- **Framework:** [Next.js](https://nextjs.org/) (v14.2.30)
- **Language:** JavaScript (React)
- **Styling:** CSS Modules
- **Animations:** [Lottie](https://airbnb.io/lottie/)
- **Package Management:** npm

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm (v9 or higher)

### Installation
1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-org/tracedrill-app.git
   cd tracedrill-app
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Run the development server:**
   ```bash
   npm run dev
   ```
   The app will be available at [http://localhost:3000](http://localhost:3000).

### Build for Production
```bash
npm run build
npm start
```

## Scripts
- `npm run dev` – Start the development server
- `npm run build` – Build the app for production
- `npm start` – Start the production server
- `npm run lint` – Run linter

## Folder Structure
```
tracedrill-app/
├── public/
│   ├── animation_json/      # Lottie animation JSON files
│   └── assets/             # Images, videos, and other static assets
├── src/
│   ├── app/
│   │   ├── components/     # React components (Header, Footer, Hero, etc.)
│   │   ├── layout.jsx      # Main layout
│   │   └── page.jsx        # Main page
│   └── styles/             # CSS files
├── package.json
└── README.md
```

## Lottie Animations
Lottie animations are stored in `public/animation_json/` and used in key sections (e.g., Hero). To add or update animations:
1. Export your animation as a `.json` file from [LottieFiles](https://lottiefiles.com/).
2. Place it in `public/animation_json/`.
3. Import and use it in the relevant component.

## Security
- All dependencies are regularly audited (`npm audit fix`)
- Next.js security features (e.g., SSR, XSS protection) are enabled
- Sensitive data should not be committed to the repository

## Contributing
Contributions are welcome! Please open issues or submit pull requests for improvements, bug fixes, or new features.

1. Fork the repository
2. Create a new branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a pull request

## License
This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

## Contact
For business inquiries or support, contact:
- **Email:** info@tracedrill.com
- **Website:** [https://tracedrill.com](https://tracedrill.com) 