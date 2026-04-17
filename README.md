I've transformed the Nexora application into a horizontal, circular 3D presentation website.
Key Features Implemented:
Horizontal Circular Navigation:
The website is now organized into a multi-page horizontal slider.
Navigation wraps around (circular), so moving past the last page brings you back to the first.
Navigation Methods: Use the side arrow buttons, drag with your cursor/touch, or use the indicator dots.
Slide Content:
Slide 1 (The Collective): Displaying the Team Name and major Team Members (Lead, Creative, Architecture, UX).
Slide 2 (Problem Space): A cinematic breakdown of the challenges in current clinical AI interfaces.
Slide 3 (Technology Stack): A grid showcase of the modern technologies powering the project (React 19, Spline, Motion, Gemini).
Slide 4 (Solution Approach): Highlighting the Nexora Framework and its unique spatially-aware 3D persona.
3D Animated Transitions:
Used Framer Motion to create a "depth" effect during transitions.
Pages don't just slide; they scale and rotate in 3D space (rotateY) for a high-end feel.
The persistent 3D Robot background rotates dynamically as you navigate between slides, creating an immersive connected experience.
Premium Aesthetic:
Adhered to polished design principles with high-contrast typography (Inter & Playfair Display).
Included a subtle noise texture overlay for cinematic texture.
Responsive design that adapts from large desktop views to mobile devices.
Files Created/Modified:
src/components/blocks/horizontal-showcase.tsx: The core logic and UI for the new horizontal presentation.
src/App.tsx: Updated to serve the new showcase.
src/index.css: Added 3D perspective utilities.
metadata.json: Updated project identity.
You can now explore the "Team", "Problem", "Tech", and "Solution" by simply dragging left or right on the screen.
flag
Checkpoint
I made some changes.
summarize_auto
Manual edit
edit
Edited 1 file
metadata.json
check_circle
flag
Checkpoint
how to run this in my local system
Gemini 3 Flash Preview
Ran for 14s
lightbulb
Thought for 5 seconds
description
Read file
To run this presentation website on your local machine, follow these steps:
1. Prerequisites
Ensure you have Node.js (version 18 or higher) installed on your system. You can download it from nodejs.org.
2. Download and Extract
Download the source code from AI Studio (via the Export or GitHub options in the settings menu) and extract it to a folder on your computer.
3. Install Dependencies
Open your terminal (or Command Prompt) and navigate to the project folder. Run the following command to install all the necessary libraries:
code
Bash
npm install
4. Setup Environment Variables
Create a file named .env in the root directory (the same place as package.json). You can copy the contents of .env.example into it.
If you plan to use any AI features, you should add your Gemini API Key to this file:
code
Env
GEMINI_API_KEY=your_actual_api_key_here
5. Run the Project
Start the development server with this command:
code
Bash
npm run dev
The terminal will provide a local URL (usually http://localhost:3000). Open this in your browser to view your 3D presentation.
Key Commands for your Local Flow:
npm run dev: Starts the interactive development environment.
npm run build: Creates a production-ready version in the dist/ folder.
npm run lint: Checks your code for TypeScript errors.
Note: Since the 3D robot uses Spline, you will need an active internet connection for the 3D model to load successfully on your local machine.
