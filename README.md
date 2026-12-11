# Space Tourism Website

A fully responsive, multi-page website built as a solution to the [Space Tourism challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gRWj1URZ3).

This project was built using **React** and **Vite**, focusing on state management, dynamic data rendering, and responsive CSS layouts.

## Features

- **Multi-Page Navigation:** Smoothly switch between four distinct pages (Home, Destination, Crew, Technology) without page reloads using React state.
- **Interactive Data Swapping:**
  - _Destination:_ Click planet tabs to view dynamically updating images, descriptions, and travel stats.
  - _Crew:_ Use the dot navigation to slide between different crew members.
  - _Technology:_ Vertical numbered navigation to swap out tech specs and imagery.
- **Fully Responsive Layouts:** Custom breakpoints for Desktop, Tablet, and Mobile devices.
- **Dynamic Backgrounds:** Seamless background image transitions based on the active page and screen size.
- **Mobile Menu:** A custom hamburger menu with a blurred glassmorphism effect for smaller screens.
- **Custom CSS Modules:** Scoped styling for each component to prevent class name collisions.

## Tech Stack

- **Framework:** [React.js](https://reactjs.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** Vanilla CSS (CSS Modules)
- **Data:** Local `data.json` file

## Getting Started

To run this project locally, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/space-tourism-website.git
   ```
2. **Navigate to the project directory:**
   cd space-tourism-website
3. **Install dependencies:**
   npm install
4. **Start the development server:**
   npm run dev
5. **Open http://localhost:5173 in your browser.**

**Deployment (Netlify)**
This project is configured to be easily deployed on Netlify.
To deploy this on your own Netlify account:

Log in to Netlify and click "Add new site" -> "Import an existing project".

Connect your GitHub account and select this repository.

Netlify will automatically detect that this is a Vite project. Double-check that the settings match:

Build Command: npm run build

Publish directory: dist

Click Deploy site.

**What I Learned**
Building this project was a massive learning experience. Here are the key takeaways:

State Management (useState): I learned how to use React state to conditionally render entire pages (page === "home") and swap out UI elements (like tracking activeIndex to change planets or crew members).

Data Rendering (.map()): I practiced mapping over JSON data to dynamically generate navigation links, dots, and numbered buttons instead of hardcoding them.

CSS Modules: I learned how to keep CSS scoped to individual components using .module.css files, which prevented styles from leaking across pages.

Responsive Design: I mastered creating complex layouts using Flexbox (flex-direction: column-reverse), CSS clamp() for fluid typography, and media queries to completely restructure the UI for mobile and tablet.

Handling Local Assets: I learned how to organize assets in the public folder to ensure that background images and JSON image paths resolve correctly in the browser.

**Acknowledgements**
Challenge by Frontend Mentor.

Fonts provided by Google Fonts (Bellefair, Barlow, Barlow Condensed).

text
