
# Job Dashboard — React Mini Project

A responsive job listing dashboard built using React,
Vite, and CSS. This project demonstrates fundamental
React concepts through an interactive job browsing
experience.


## Live Demo

[View Live Job Dashboard](https://job-dashboard-delta-eosin.vercel.app/)

Deployed on Vercel with automatic GitHub integration.



## Features

- Browse job listings from sample companies.
- Search jobs by company name or job title.
- Save and unsave job listings.
- Filter saved jobs.
- Dynamic saved jobs counter.
- Dynamic search results counter.
- Persistent saved jobs using LocalStorage.
- Interactive job details modal.
- Keyboard navigation and accessibility support.
- Responsive layout for desktop, tablet, and mobile.
- Empty state handling.

## Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- Lucide React
- LocalStorage
- ESLint

## React Concepts Implemented

- Functional components
- Props and props destructuring
- Component reusability
- State management using useState
- Side effects using useEffect
- DOM references using useRef
- Lifting state up
- Conditional rendering
- Event handling
- Controlled inputs
- Array mapping and filtering
- Error handling

## Project Structure

```text
mini-project-using-props/
├── public/
├── src/
│   ├── assets/
│   │   └── logos/
│   ├── components/
│   │   ├── DashboardHeader.jsx
│   │   ├── EmptyState.jsx
│   │   ├── FilterButtons.jsx
│   │   ├── JobCard.jsx
│   │   ├── JobCard.css
│   │   ├── JobModal.jsx
│   │   ├── JobModal.css
│   │   └── SearchBar.jsx
│   ├── data/
│   │   └── jobs.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Installation and Setup

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Code Quality

Run ESLint:

```bash
npm run lint
```

## Production Build

Generate the production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Future Improvements

- Integration with a real job listing API.
- Advanced job filters and sorting.
- User authentication.
- Backend and database integration.
- Pagination.
- Dark mode.

## Disclaimer

This project is created for educational and portfolio
purposes. All job listings are demonstration data and
do not represent actual job vacancies. The project is
not affiliated with the displayed companies.
