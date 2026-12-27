const movies = [
    { name: "Vikram", genre: "Action · Thriller", rating: "8.5", duration: "2h 54m", language: "Tamil", image: "https://image.tmdb.org/t/p/w500/ihjsoa6p8VEr0vIF95SZ0JBEbZ6.jpg", status: "now", price: 180, certificate: "UA 16+" },
    { name: "Leo", genre: "Action · Drama", rating: "8.2", duration: "2h 44m", language: "Tamil", image: "https://image.tmdb.org/t/p/w500/2XUHC4lp3tDsgfFLFygNZ2x2Um9.jpg", status: "now", price: 160, certificate: "UA 16+" },
    { name: "Jailer", genre: "Action · Comedy", rating: "7.1", duration: "2h 48m", language: "Tamil", image: "https://image.tmdb.org/t/p/w500/7mwxYW75lAQrMpYK7NWVcmwyF9T.jpg", status: "now", price: 150, certificate: "UA 16+" },
    { name: "Inception", genre: "Sci-Fi · Thriller", rating: "8.8", duration: "2h 28m", language: "English", image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg", status: "now", price: 220, certificate: "UA 13+" },
    { name: "Interstellar", genre: "Sci-Fi · Drama", rating: "8.7", duration: "2h 49m", language: "English", image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", status: "now", price: 240, certificate: "UA 13+" },
    { name: "Dune: Part Two", genre: "Sci-Fi · Adventure", rating: "8.5", duration: "2h 46m", language: "English", image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg", status: "now", price: 250, certificate: "UA 13+" },
    { name: "Spider-Man: No Way Home", genre: "Action · Adventure", rating: "8.2", duration: "2h 28m", language: "English", image: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg", status: "now", price: 230, certificate: "UA 13+" },
    { name: "Inside Out 2", genre: "Animation · Family", rating: "7.6", duration: "1h 36m", language: "English", image: "https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg", status: "now", price: 170, certificate: "U" },
    { name: "Avengers: Doomsday", genre: "Action · Sci-Fi", rating: "Coming soon", duration: "Coming soon", language: "English", image: "https://placehold.co/600x800/151c2d/f5b941?text=Avengers%3A+Doomsday", status: "upcoming", price: 0, certificate: "Coming soon" },
    { name: "Dune: Part Three", genre: "Sci-Fi · Adventure", rating: "Coming soon", duration: "Coming soon", language: "English", image: "https://placehold.co/600x800/201a16/f5b941?text=Dune%3A+Part+Three", status: "upcoming", price: 0, certificate: "Coming soon" },
    { name: "King", genre: "Action · Thriller", rating: "Coming soon", duration: "Coming soon", language: "Hindi", image: "https://placehold.co/600x800/211719/f5b941?text=King", status: "upcoming", price: 0, certificate: "Coming soon" },
    { name: "Eetha", genre: "Drama · Musical", rating: "Coming soon", duration: "Coming soon", language: "Marathi", image: "https://placehold.co/600x800/18231f/f5b941?text=Eetha", status: "upcoming", price: 0, certificate: "Coming soon" }
];
const theatres = [
    { city: "Chennai", location: "Phoenix Marketcity", name: "INOX: Phoenix Marketcity", address: "Velachery Main Road", screens: "9 screens", shows: "18 showtimes", rating: "4.4", formats: "IMAX · 4DX" },
    { city: "Chennai", location: "Royapettah", name: "PVR: Escape", address: "Express Avenue Mall", screens: "8 screens", shows: "16 showtimes", rating: "4.3", formats: "IMAX · P[XL]" },
    { city: "Chennai", location: "Vadapalani", name: "AGS Cinemas", address: "Arcot Road", screens: "5 screens", shows: "12 showtimes", rating: "4.2", formats: "Dolby Atmos" },
    { city: "Chennai", location: "OMR", name: "CineSmart Grand", address: "Old Mahabalipuram Road", screens: "6 screens", shows: "14 showtimes", rating: "4.1", formats: "Laser · Recliners" },
    { city: "Chennai", location: "Koyambedu", name: "Rohini Silver Screens", address: "Poonamallee High Road", screens: "5 screens", shows: "11 showtimes", rating: "4.5", formats: "Dolby Atmos" },
    { city: "Chennai", location: "Anna Nagar", name: "Sangam Cinemas", address: "Poonamallee High Road", screens: "4 screens", shows: "9 showtimes", rating: "4.0", formats: "Premium seats" },
    { city: "Coimbatore", location: "Race Course", name: "KG Cinemas", address: "No. 3, Bungalow Road", screens: "4 screens", shows: "10 showtimes", rating: "4.4", formats: "Dolby Atmos · Premium" },
    { city: "Coimbatore", location: "Peelamedu", name: "Broadway Cinemas", address: "Broadway Square, Avinashi Road", screens: "5 screens", shows: "12 showtimes", rating: "4.3", formats: "Laser · Recliners" },
    { city: "Coimbatore", location: "Saravanampatti", name: "INOX: Prozone Mall", address: "Sathy Main Road", screens: "6 screens", shows: "14 showtimes", rating: "4.2", formats: "Dolby Atmos · 3D" },
    { city: "Coimbatore", location: "Brookefields", name: "PVR: Brookefields Mall", address: "Krishnaswamy Road", screens: "5 screens", shows: "11 showtimes", rating: "4.1", formats: "Premium seats" },
    { city: "Coimbatore", location: "Peelamedu", name: "Cinepolis: Fun Republic Mall", address: "Avinashi Road", screens: "5 screens", shows: "12 showtimes", rating: "4.2", formats: "3D · Premium" },
    { city: "Bengaluru", location: "Whitefield", name: "PVR: Nexus Shantiniketan", address: "Whitefield Main Road", screens: "8 screens", shows: "16 showtimes", rating: "4.3", formats: "IMAX · 4DX" },
    { city: "Bengaluru", location: "Koramangala", name: "INOX: Nexus Koramangala", address: "Hosur Road", screens: "6 screens", shows: "13 showtimes", rating: "4.2", formats: "Dolby Atmos" },
    { city: "Hyderabad", location: "HITEC City", name: "AMB Cinemas", address: "Sarath City Capital Mall", screens: "7 screens", shows: "15 showtimes", rating: "4.6", formats: "Laser · Dolby Atmos" },
    { city: "Hyderabad", location: "Kukatpally", name: "PVR: Forum Sujana Mall", address: "KPHB Road", screens: "6 screens", shows: "12 showtimes", rating: "4.2", formats: "4DX · Recliners" },
    { city: "Mumbai", location: "Lower Parel", name: "PVR: ICON Phoenix Palladium", address: "High Street Phoenix", screens: "7 screens", shows: "15 showtimes", rating: "4.5", formats: "IMAX · Luxe" },
    { city: "Mumbai", location: "Andheri", name: "INOX: Megaplex", address: "Inorbit Mall, Malad", screens: "8 screens", shows: "17 showtimes", rating: "4.4", formats: "IMAX · 4DX" }
];
const movieContainer = document.getElementById("movieContainer");
const theatreContainer = document.getElementById("theatreContainer");
const bookingOverlay = document.getElementById("bookingOverlay");
const showSelectionPage = document.getElementById("showSelectionPage");
const showDateOptions = document.getElementById("showDateOptions");
const showSelectionList = document.getElementById("showSelectionList");
const bookingDate = document.getElementById("showDate");
const bookingTime = document.getElementById("showTime");
const seatMap = document.getElementById("seatMap");
let ticketPrice = 180;
let currentMovie = null;
let currentTheatre = theatres[0].name;
let selectedShowDate = localDateValue();
let showReturnTarget = "movies";
let selectedSeats = [];
let activeGenre = "All";
let activeStatus = "now";

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

function renderMovies() {
    const query = document.getElementById("movieSearch").value.trim().toLowerCase();
    const favorites = getFavorites();
    const visible = movies.filter(movie => movie.status === activeStatus && (activeGenre === "All" || (activeGenre === "Favorites" ? favorites.includes(movie.name) : movie.genre.toLowerCase().includes(activeGenre.toLowerCase()))) && `${movie.name} ${movie.genre} ${movie.language}`.toLowerCase().includes(query));
    movieContainer.replaceChildren();
    visible.forEach(movie => {
        const card = document.createElement("article");
        card.className = "movie-card";
        card.innerHTML = `<div class="poster-wrap"><img src="${movie.image}" alt="${escapeHtml(movie.name)} movie poster" loading="lazy" onerror="this.src='https://placehold.co/600x800/111b2b/f5b941?text=${encodeURIComponent(movie.name)}'"><span class="poster-badge">${movie.status === "upcoming" ? "COMING SOON" : escapeHtml(movie.certificate)}</span><button class="favorite-button${favorites.includes(movie.name) ? " saved" : ""}" type="button" aria-label="${favorites.includes(movie.name) ? "Remove" : "Save"} ${escapeHtml(movie.name)} ${favorites.includes(movie.name) ? "from" : "to"} favorites" aria-pressed="${favorites.includes(movie.name)}">${favorites.includes(movie.name) ? "♥" : "♡"}</button></div><div class="movie-info"><div class="movie-title-row"><h3>${escapeHtml(movie.name)}</h3>${movie.status === "now" ? `<span class="rating">★ ${movie.rating}</span>` : ""}</div><p>${escapeHtml(movie.genre)} <span class="movie-meta">· ${escapeHtml(movie.duration)} · ${escapeHtml(movie.language)}</span></p><div class="movie-card-footer"><span class="starting-price">${movie.status === "now" ? `From ₹${movie.price}` : "Get release updates"}</span><button class="showtimes-btn book-movie" type="button">${movie.status === "now" ? "Book tickets" : "Notify me"}</button></div></div>`;
        card.querySelector(".favorite-button").addEventListener("click", () => {
            const saved = getFavorites();
            const next = saved.includes(movie.name) ? saved.filter(name => name !== movie.name) : [...saved, movie.name];
            localStorage.setItem("cinesmart-favorites", JSON.stringify(next));
            renderGenreFilters();
            renderMovies();
        });
        card.querySelector(".book-movie").addEventListener("click", () => movie.status === "now" ? openShowSelection(movie) : showToast(`${movie.name} is coming soon. Release alerts will be available when accounts are connected.`));
        movieContainer.appendChild(card);
    });
    if (!visible.length) movieContainer.innerHTML = `<div class="no-results">No movies match your search. Try another title, genre, or language.</div>`;
    document.getElementById("movieResultCount").textContent = visible.length ? `${visible.length} ${visible.length === 1 ? "title" : "titles"} · Handpicked for movie night` : "No movies match those filters. Try another search.";
    document.getElementById("movieSectionTitle").textContent = activeStatus === "now" ? "Recommended Movies" : "Coming Soon";
}

function localDateValue(date = new Date()) {
    return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function renderShowDates() {
    showDateOptions.replaceChildren();
    for (let offset = 0; offset < 7; offset += 1) {
        const date = new Date();
        date.setDate(date.getDate() + offset);
        const value = localDateValue(date);
        const button = document.createElement("button");
        button.type = "button";
        button.className = `show-date-button${offset === 0 ? " active" : ""}`;
        button.setAttribute("aria-pressed", String(offset === 0));
        button.innerHTML = `${offset === 0 ? "TODAY" : escapeHtml(date.toLocaleDateString("en-IN", { weekday: "short" }).toUpperCase())}<span>${escapeHtml(date.toLocaleDateString("en-IN", { day: "2-digit", month: "short" }).toUpperCase())}</span>`;
        button.addEventListener("click", () => {
            selectedShowDate = value;
            showDateOptions.querySelectorAll(".show-date-button").forEach(dateButton => {
                const active = dateButton === button;
                dateButton.classList.toggle("active", active);
                dateButton.setAttribute("aria-pressed", String(active));
            });
        });
        showDateOptions.appendChild(button);
    }
}

function showShowtimesPage() {
    document.getElementById("homeContent").hidden = true;
    showSelectionPage.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function openShowSelection(movie) {
    const city = document.getElementById("citySelect").value;
    const cityTheatres = theatres.filter(theatre => theatre.city === city);
    showReturnTarget = "movies";
    document.getElementById("backToMovies").textContent = "← Back to movies";
    selectedShowDate = localDateValue();
    document.getElementById("showSelectionTitle").textContent = `Choose a show for ${movie.name}`;
    document.getElementById("showSelectionSubtitle").textContent = `Cinemas in ${city} · ${movie.duration} · ${movie.language}`;
    renderShowDates();
    showSelectionList.replaceChildren();

    const showTimes = ["10:30 AM", "1:45 PM", "4:30 PM", "7:15 PM", "10:00 PM"];
    cityTheatres.forEach(theatre => {
        const option = document.createElement("article");
        option.className = "show-option";
        option.innerHTML = `<div class="show-option-heading"><div><h3>${escapeHtml(theatre.name)}</h3><p>${escapeHtml(theatre.location)} · ${escapeHtml(theatre.address)}</p></div><span class="show-option-rating">★ ${escapeHtml(theatre.rating)}</span></div><div class="show-time-list" aria-label="Showtimes at ${escapeHtml(theatre.name)}"></div>`;
        const timeList = option.querySelector(".show-time-list");
        showTimes.forEach(time => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "show-time-button";
            button.innerHTML = `${time}<span>${escapeHtml(movie.language)} · From ₹${Number(movie.price).toLocaleString("en-IN")}</span>`;
            button.addEventListener("click", () => {
                closeShowSelection();
                openBooking(movie, theatre.name, selectedShowDate, time);
            });
            timeList.appendChild(button);
        });
        showSelectionList.appendChild(option);
    });

    if (!cityTheatres.length) showSelectionList.innerHTML = `<p class="no-results">No theatres are listed for this city yet.</p>`;
    showShowtimesPage();
}

function openTheatreShows(theatre) {
    showReturnTarget = "theatres";
    document.getElementById("backToMovies").textContent = "← Back to theatres";
    selectedShowDate = localDateValue();
    document.getElementById("showSelectionTitle").textContent = theatre.name;
    document.getElementById("showSelectionSubtitle").textContent = `${theatre.address} · ${theatre.location}, ${theatre.city} · ${theatre.formats}`;
    renderShowDates();
    showSelectionList.replaceChildren();

    const showTimes = ["1:15 PM", "4:20 PM", "7:40 PM", "11:00 PM"];
    movies.filter(movie => movie.status === "now").forEach((movie, index) => {
        const option = document.createElement("article");
        option.className = "show-option theatre-movie-option";
        option.innerHTML = `<div class="show-option-heading"><div><h3>${escapeHtml(movie.name)}</h3><p>${escapeHtml(movie.genre)} · ${escapeHtml(movie.language)} · ${escapeHtml(movie.duration)}</p></div><span class="show-option-rating">★ ${escapeHtml(movie.rating)}</span></div><div class="show-time-list" aria-label="Showtimes for ${escapeHtml(movie.name)}"></div>`;
        const timeList = option.querySelector(".show-time-list");
        const movieTimes = showTimes.slice(index % 2, (index % 2) + (index % 3 === 0 ? 3 : 2));
        movieTimes.forEach(time => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "show-time-button";
            button.innerHTML = `${time}<span>${escapeHtml(theatre.formats)} · From ₹${movie.price.toLocaleString("en-IN")}</span>`;
            button.addEventListener("click", () => {
                closeShowSelection();
                openBooking(movie, theatre.name, selectedShowDate, time);
            });
            timeList.appendChild(button);
        });
        showSelectionList.appendChild(option);
    });

    showShowtimesPage();
}

function closeShowSelection() {
    showSelectionPage.hidden = true;
    document.getElementById("homeContent").hidden = false;
    document.getElementById(showReturnTarget).scrollIntoView({ behavior: "smooth" });
}

document.querySelectorAll("header nav a").forEach(link => link.addEventListener("click", event => {
    const destination = link.getAttribute("href");
    const target = destination === "#top" ? document.getElementById("top") : document.querySelector(destination);
    if (!target) return;
    event.preventDefault();
    if (!showSelectionPage.hidden) {
        showSelectionPage.hidden = true;
        document.getElementById("homeContent").hidden = false;
    }
    history.replaceState(null, "", destination);
    target.scrollIntoView({ behavior: "smooth" });
}));

function renderGenreFilters() {
    const allGenres = [...new Set(movies.filter(movie => movie.status === activeStatus).flatMap(movie => movie.genre.split(" · ")))];
    const genres = ["All", "Favorites", ...allGenres];
    const parent = document.getElementById("genreFilters");
    parent.innerHTML = genres.map(genre => `<button type="button" class="filter-chip${genre === activeGenre ? " active" : ""}" aria-pressed="${genre === activeGenre}">${escapeHtml(genre)}</button>`).join("");
    parent.querySelectorAll("button").forEach(button => button.addEventListener("click", () => { activeGenre = button.textContent; renderGenreFilters(); renderMovies(); }));
}

function getFavorites() {
    try { return JSON.parse(localStorage.getItem("cinesmart-favorites") || "[]"); }
    catch { return []; }
}

function renderTheatres() {
    const city = document.getElementById("citySelect").value;
    const query = document.getElementById("theatreSearch").value.trim().toLowerCase();
    const visible = theatres.filter(theatre => theatre.city === city && `${theatre.name} ${theatre.location} ${theatre.address} ${theatre.formats}`.toLowerCase().includes(query));
    theatreContainer.replaceChildren();
    visible.forEach(theatre => {
        const card = document.createElement("article");
        card.className = "theatre-card";
        card.innerHTML = `<div><span class="theatre-location">${escapeHtml(theatre.location)} · ${escapeHtml(theatre.city)}</span><h3>${escapeHtml(theatre.name)}</h3><p>${escapeHtml(theatre.address)} · ${escapeHtml(theatre.screens)}</p><p class="theatre-formats">${escapeHtml(theatre.formats)}</p></div><div class="theatre-footer"><span class="theatre-count"><b>★ ${escapeHtml(theatre.rating)}</b> · ${escapeHtml(theatre.shows)}</span><button class="showtimes-btn" type="button">View Shows</button></div>`;
        card.querySelector("button").addEventListener("click", () => openTheatreShows(theatre));
        theatreContainer.appendChild(card);
    });
    if (!visible.length) theatreContainer.innerHTML = `<p class="no-results">No cinemas found. Try a different search.</p>`;
}

renderGenreFilters();
renderMovies();
renderTheatres();
document.getElementById("movieSearch").addEventListener("input", renderMovies);
document.getElementById("theatreSearch").addEventListener("input", renderTheatres);
document.getElementById("citySelect").addEventListener("change", () => { renderTheatres(); renderMovies(); });
document.querySelectorAll(".movie-tabs button").forEach(button => button.addEventListener("click", () => {
    activeStatus = button.dataset.status;
    activeGenre = "All";
    document.querySelectorAll(".movie-tabs button").forEach(tab => { tab.classList.toggle("active", tab === button); tab.setAttribute("aria-selected", String(tab === button)); });
    renderGenreFilters();
    renderMovies();
}));

document.querySelector(".explore-btn").addEventListener("click", () => document.getElementById("movies").scrollIntoView({ behavior: "smooth" }));

function buildSeats() {
    seatMap.replaceChildren();
    const taken = new Set(["A4", "A5", "B7", "C2", "C3", "D9", "E6", "F1", "F2"]);
    "ABCDEF".split("").forEach(row => {
        const rowEl = document.createElement("div");
        rowEl.className = "seat-row";
        rowEl.innerHTML = `<span class="row-label">${row}</span>`;
        for (let number = 1; number <= 10; number += 1) {
            const seatId = `${row}${number}`;
            const seat = document.createElement("button");
            seat.type = "button";
            seat.className = "seat";
            seat.textContent = number;
            seat.setAttribute("aria-label", `Row ${row}, seat ${number}${taken.has(seatId) ? ", taken" : ", available"}`);
            if (taken.has(seatId)) { seat.disabled = true; seat.classList.add("occupied"); }
            else seat.addEventListener("click", () => toggleSeat(seatId, seat));
            rowEl.appendChild(seat);
        }
        const rowEnd = document.createElement("span");
        rowEnd.className = "row-label";
        rowEnd.textContent = row;
        rowEl.appendChild(rowEnd);
        seatMap.appendChild(rowEl);
    });
}

function toggleSeat(seatId, button) {
    if (selectedSeats.includes(seatId)) {
        selectedSeats = selectedSeats.filter(seat => seat !== seatId);
        button.classList.remove("selected");
        button.setAttribute("aria-pressed", "false");
    } else if (selectedSeats.length < 8) {
        selectedSeats.push(seatId);
        button.classList.add("selected");
        button.setAttribute("aria-pressed", "true");
    } else {
        showToast("You can book up to 8 seats at a time.");
    }
    updateBookingTotal();
}

function updateBookingTotal() {
    document.getElementById("selectedSummary").textContent = selectedSeats.length ? `${selectedSeats.length} ${selectedSeats.length === 1 ? "seat" : "seats"}: ${selectedSeats.join(", ")}` : "Select your seats";
    document.getElementById("bookingTotal").textContent = `₹${(selectedSeats.length * ticketPrice).toLocaleString("en-IN")}`;
    document.getElementById("confirmBooking").disabled = !selectedSeats.length;
    document.getElementById("seatHint").textContent = `${selectedSeats.length}/8 selected`;
}

function openBooking(movie, theatreName, selectedDate = localDateValue(), selectedTime = bookingTime.value) {
    currentMovie = movie;
    ticketPrice = movie.price || 180;
    currentTheatre = theatreName;
    selectedSeats = [];
    bookingDate.min = localDateValue();
    bookingDate.value = selectedDate;
    const availableTimes = [selectedTime, "10:30 AM", "1:45 PM", "4:30 PM", "7:15 PM", "10:00 PM"];
    bookingTime.replaceChildren(...[...new Set(availableTimes)].map(time => {
        const option = document.createElement("option");
        option.value = time;
        option.textContent = time;
        return option;
    }));
    bookingTime.value = selectedTime;
    document.getElementById("bookingTitle").textContent = `Book ${movie.name}`;
    document.getElementById("bookingSubtitle").textContent = `${theatreName} · ${movie.duration} · ${movie.language}`;
    buildSeats();
    updateBookingTotal();
    bookingOverlay.classList.add("active");
    bookingOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("closeBooking").focus();
}

function closeBooking() {
    bookingOverlay.classList.remove("active");
    bookingOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

document.getElementById("closeBooking").addEventListener("click", closeBooking);
bookingOverlay.addEventListener("click", event => { if (event.target === bookingOverlay) closeBooking(); });
document.getElementById("backToMovies").addEventListener("click", closeShowSelection);
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        if (!showSelectionPage.hidden) closeShowSelection();
        if (bookingOverlay.classList.contains("active")) closeBooking();
        if (document.getElementById("loginOverlay").classList.contains("active")) closeLogin();
    }
});

function getBookings() {
    try { return JSON.parse(localStorage.getItem("cinesmart-bookings") || "[]"); }
    catch { return []; }
}

document.getElementById("confirmBooking").addEventListener("click", () => {
    if (!currentMovie || !selectedSeats.length) return;
    const booking = { id: `CS${Date.now().toString().slice(-8)}`, movie: currentMovie.name, theatre: currentTheatre, date: bookingDate.value, time: bookingTime.value, seats: [...selectedSeats], total: selectedSeats.length * ticketPrice };
    const bookings = getBookings();
    bookings.unshift(booking);
    localStorage.setItem("cinesmart-bookings", JSON.stringify(bookings));
    closeBooking();
    renderBookings();
    showToast(`Booking confirmed! Reference ${booking.id}`);
    document.getElementById("bookings").scrollIntoView({ behavior: "smooth" });
});

function renderBookings() {
    const list = document.getElementById("bookingList");
    const bookings = getBookings();
    if (!bookings.length) {
        list.innerHTML = `<div class="empty-bookings"><span>🎟</span><h3>No bookings yet</h3><p>Choose a movie and showtime to see your tickets here.</p><button class="showtimes-btn" type="button">Explore movies</button></div>`;
        list.querySelector("button").addEventListener("click", () => document.getElementById("movies").scrollIntoView({ behavior: "smooth" }));
        return;
    }
    list.innerHTML = bookings.map(booking => `<article class="booking-card"><div class="ticket-icon">🎬</div><div class="booking-details"><h3>${escapeHtml(booking.movie)}</h3><p>${escapeHtml(booking.theatre)}</p><p>${escapeHtml(new Date(`${booking.date}T00:00:00`).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }))} · ${escapeHtml(booking.time)}</p><span>Seats ${escapeHtml(booking.seats.join(", "))} · Ref ${escapeHtml(booking.id)}</span></div><strong class="booking-price">₹${Number(booking.total).toLocaleString("en-IN")}</strong><button class="cancel-booking" type="button" data-id="${escapeHtml(booking.id)}" aria-label="Cancel booking ${escapeHtml(booking.id)}">Cancel</button></article>`).join("");
    list.querySelectorAll(".cancel-booking").forEach(button => button.addEventListener("click", () => {
        localStorage.setItem("cinesmart-bookings", JSON.stringify(getBookings().filter(booking => booking.id !== button.dataset.id)));
        renderBookings();
        showToast("Booking removed from this device.");
    }));
}

let toastTimer;
function showToast(message) {
    let toast = document.getElementById("siteToast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "siteToast";
        toast.className = "site-toast";
        toast.setAttribute("role", "status");
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 3200);
}
renderBookings();

const loginButton = document.querySelector(".login-btn");
const loginOverlay = document.getElementById("loginOverlay");
const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const togglePasswordButton = document.getElementById("togglePassword");
function openLogin() {
    loginOverlay.classList.add("active");
    loginOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("email").focus();
}
function closeLogin() {
    loginOverlay.classList.remove("active");
    loginOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    loginButton.focus();
}
loginButton.addEventListener("click", openLogin);
document.getElementById("closeLogin").addEventListener("click", closeLogin);
loginOverlay.addEventListener("click", event => { if (event.target === loginOverlay) closeLogin(); });
togglePasswordButton.addEventListener("click", () => {
    const showPassword = passwordInput.type === "password";
    passwordInput.type = showPassword ? "text" : "password";
    togglePasswordButton.textContent = showPassword ? "Hide" : "Show";
    togglePasswordButton.setAttribute("aria-label", showPassword ? "Hide password" : "Show password");
});
loginForm.addEventListener("submit", event => {
    event.preventDefault();
    closeLogin();
    showToast("Demo sign-in complete. Connect an authentication service for real accounts.");
});
