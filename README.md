# CineSmart - Movie Booking Demo

CineSmart is a responsive, front-end movie discovery and booking demo. Browse movies and nearby theatres, choose seats for a show, and keep a list of bookings on your device.

## Features

- Browse now-showing and upcoming movies
- Search movies and filter by genre or favorites
- Choose a city and search theatres
- View a date-by-date showtime page for each movie, with theatres and available showtimes
- Open a theatre-specific page with its address, movies, and showtimes
- Select up to eight seats and view the ticket total
- Save or remove bookings in browser `localStorage`
- Demo sign-in modal with a show/hide password control
- Responsive layout for desktop and mobile

## Run locally

No package installation or build step is required.

1. Download or clone this project.
2. Open `frontend/index.html` in a modern browser.

For a local development server, run this from the project root if Python is installed:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000/frontend/>.

## Project structure

```text
.
|-- README.md
`-- frontend/
    |-- index.html
    |-- css/
    |   `-- style.css
    `-- js/
        `-- app.js
```

`index.html` contains the page structure, `css/style.css` defines the responsive appearance, and `js/app.js` provides the interactive behavior and sample catalogue data.

## Demo limitations

- Movie and theatre listings are sample data in `app.js`.
- Bookings and favorites are stored in the current browser using `localStorage`; they are not synced to an account or server.
- Sign-in is a visual demo and does not authenticate users.
- Booking confirmation does not reserve real seats or collect payment.
- Movie posters load from TMDB image URLs, with placeholder images as a fallback. Google Fonts are also loaded online, so these assets may need an internet connection.

## Customizing the catalogue

Edit the `movies` and `theatres` arrays near the top of `frontend/js/app.js` to change the demo listings. Movie records include a name, genre, rating, duration, language, image URL, release status, ticket price, and certificate. Theatre records include a city, location, name, address, screens, showtimes, rating, and formats.
