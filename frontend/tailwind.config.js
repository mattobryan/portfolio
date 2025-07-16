// frontend/tailwind.config.js
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
// This file configures Tailwind CSS for the project, specifying where to look for class names.
// It extends the default theme and includes no additional plugins. 
// Ensure that the paths in the content array match your project's structure.
// This is essential for Tailwind to purge unused styles in production builds.