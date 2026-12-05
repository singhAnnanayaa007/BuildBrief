# BuildBrief

**From Idea to Project.**

BuildBrief is a web application designed for engineering students that transforms rough project ideas into structured, actionable project blueprints.

It helps students turn an initial idea into a development plan with recommended technologies, features, tools, and a step-by-step roadmap.

## Live Demo

**[Visit BuildBrief](YOUR_VERCEL_URL_HERE)**

## Screenshots

### Homepage
![BuildBrief Homepage](screenshots/homepage.png)

### Idea Generator
![Idea Generator](screenshots/generator.png)

### Generated Blueprint
![Generated Blueprint](screenshots/blueprint.png)

### Project Roadmap
![Project Roadmap](screenshots/roadmap.png)

## Features

- Generate structured project blueprints from project ideas.
- Select your engineering branch.
- Choose your experience level: Beginner, Intermediate, or Advanced.
- Get recommended technology stacks and tools.
- Generate project descriptions and feature lists.
- Get a step-by-step development roadmap.
- Track roadmap completion progress.
- Download generated blueprints as text files.
- Save generated blueprints using browser Local Storage.
- Responsive user interface with dark theme.

## Tech Stack

- **Frontend:** React
- **Build Tool:** Vite
- **Programming Language:** JavaScript
- **Styling:** CSS
- **Icons:** Lucide React
- **Storage:** Browser Local Storage
- **Deployment:** Vercel
- **Version Control:** Git and GitHub

## Getting Started

Follow these steps to run BuildBrief locally.

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/singhAnnanayaa007/BuildBrief.git
   ```

2. Navigate to the project directory:

   ```bash
   cd BuildBrief
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal, usually:

   ```text
   http://localhost:5173/
   ```

## Production Build

To generate an optimized production build:

```bash
npm run build
```

The production files will be generated in the `dist` directory.

## How It Works

1. Enter a project idea.
2. Select your engineering branch and experience level.
3. Generate a project blueprint.
4. Explore the recommended technologies, features, and roadmap.
5. Track your progress and download your blueprint.

## Data Storage

BuildBrief uses browser Local Storage to retain generated project blueprints locally. No backend database is required.

## License

This project is available for educational and learning purposes.