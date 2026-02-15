# Dr. Maya Reynolds - Clinical Psychologist (Redesign)

This project is a redesign of a therapist's portfolio website as part of the **Grow My Therapy Internship Assignment**. The redesign focuses on creating a serene, professional, and accessible web presence tailored for high-achieving professionals.

## Features

- **Redesigned UI/UX:** A "Serene Coastal Forest" theme utilizing a custom color palette (Forest Green, Sage, Cream).
- **Smooth Animations:** Implemented scroll-triggered animations using `framer-motion` for a dynamic and engaging user experience.
- **Responsive Navigation:** A fully responsive navbar with a mobile-friendly hamburger menu overlay.
- **Components:** Modular section components (`Hero`, `About`, `Specialties`, `ProfessionalBackground`, `FAQ`, `Contact`) for clean code organization.
- **Typography:** Uses `Libre Baskerville` for headings and `Montserrat` for body text, ensuring readability and elegance.

## Technologies Used

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Language:** TypeScript

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `src/app/page.tsx`: Main landing page assembling all sections.
- `src/components/sections/`: Individual section components (Hero, About, Specialties, etc.).
- `src/components/layout/`: Global layout components (Navbar, Footer).
- `src/app/globals.css`: Global styles and Tailwind directives.

## Design Decisions

- **Color Palette:** Chosen to evoke calmness and professionalism. Deep greens represent growth and stability, while sage/cream offer a soothing background.
- **Round Elements:** Used circular imagery in the `Specialties` section to soften the design and make it more approachable.
- **Performance:** Optimized images using `next/image` and efficient component structures.

## License

This project is for educational purposes as part of an internship assignment.

