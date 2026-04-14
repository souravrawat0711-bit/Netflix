const API_KEY = "YOUR_TMDB_API_KEY"; // 🔥 replace this

const requests = {
    trending: `https://api.themoviedb.org/3/trending/all/week?api_key=${API_KEY}`,
    topRated: `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`,
    action: `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=28`
};

const rowsContainer = document.getElementById("rows");
const banner = document.getElementById("banner");
const bannerTitle = document.getElementById("banner-title");
const bannerDesc = document.getElementById("banner-desc");
const trailerDiv = document.getElementById("trailer");

// Fetch movies
async function fetchMovies(url, title) {
    const res = await fetch(url);
    const data = await res.json();

    createRow(data.results, title);

    // Set banner with first movie
    if (!bannerTitle.innerText) {
        const movie = data.results[0];
        banner.style.backgroundImage = `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`;
        bannerTitle.innerText = movie.title || movie.name;
        bannerDesc.innerText = movie.overview;
    }
}

// Create row
function createRow(movies, title) {
    const row = document.createElement("div");
    row.className = "row";

    const heading = document.createElement("h2");
    heading.innerText = title;

    const posters = document.createElement("div");
    posters.className = "row-posters";

    movies.forEach(movie => {
        if (!movie.poster_path) return;

        const img = document.createElement("img");
        img.src = `https://image.tmdb.org/t/p/w300${movie.poster_path}`;

        img.onclick = () => playTrailer(movie);

        posters.appendChild(img);
    });

    row.appendChild(heading);
    row.appendChild(posters);
    rowsContainer.appendChild(row);
}

// Play trailer
async function playTrailer(movie) {
    trailerDiv.innerHTML = "";

    const res = await fetch(
        `https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=${API_KEY}`
    );
    const data = await res.json();

    const trailer = data.results.find(v => v.type === "Trailer");

    if (trailer) {
        trailerDiv.innerHTML = `
            <iframe width="100%" height="400"
            src="https://www.youtube.com/embed/${trailer.key}"
            frameborder="0" allowfullscreen></iframe>
        `;
    }
}

// Load all rows
fetchMovies(requests.trending, "Trending Now");
fetchMovies(requests.topRated, "Top Rated");
fetchMovies(requests.action, "Action Movies");