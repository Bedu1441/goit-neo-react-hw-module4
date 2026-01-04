# Image Search App (Unsplash)

React application for searching images by keyword using the Unsplash API.

## Tech Stack

- React (Vite)
- Axios
- CSS Modules
- React Modal
- React Hot Toast

## Features

- Search images by keyword
- Responsive image gallery (CSS Grid)
- Load more images with pagination
- Image modal with detailed info (author, likes, description)
- Loader during async requests
- Error handling for failed HTTP requests
- Notifications for empty search queries

## Project Structure

Each component is placed in a separate folder and includes:

- JSX file
- CSS module file

Example:
src/components/ImageGallery/
ImageGallery.jsx
ImageGallery.module.css

livecodeserver
Copy code

## Environment Variables

The project uses an environment variable for Unsplash API access.

Create a `.env` file in the project root:
VITE_UNSPLASH_ACCESS_KEY=your_access_key_here

applescript
Copy code

> The `.env` file is ignored by Git and is not committed to the repository.

## Getting Started Locally

1. Install dependencies:

```bash
npm install
Run development server:

bash
Copy code
npm run dev
Open in browser:

dts
Copy code
http://localhost:5173
Build for Production
bash
Copy code
npm run build
Live Demo
Deployed on Vercel.
(See the submission for the live link.)

Notes
Modal window closes on ESC or overlay click
Loader does not replace existing gallery content
Load More button appears only when more pages are available
Console has no runtime errors or warnings

Developed as part of GoIT React Homework (Module 4).
```
