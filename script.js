// prepare data
const API_KEY = "3fd2be6f0c70a2a598f084ddfb75487c";
const API_URL_MOVIE = 'https://api.themoviedb.org/3';
const IMG_MOVIE_PATH = 'https://image.tmdb.org/t/p/w1280';
const PAGE_NUMBER = 1;

// list api data
const API_URL_HOME = `${API_URL_MOVIE}/discover/movie?sort_by=popularity.desc&api_key=${API_KEY}&page=${PAGE_NUMBER}`;
const API_URL_SEARCH = `${API_URL_MOVIE}/search/movie?api_key=${API_KEY}&query=`;
const API_URL_NOW_PLAYING = `${API_URL_MOVIE}/movie/now_playing?api_key=${API_KEY}&page=${PAGE_NUMBER}`;
const API_URL_POPULAR = `${API_URL_MOVIE}/movie/popular?api_key=${API_KEY}&page=${PAGE_NUMBER}`;
const API_URL_TOPRATED = `${API_URL_MOVIE}/movie/top_rated?api_key=${API_KEY}&page=${PAGE_NUMBER}`;
const API_URL_TRENDING = `${API_URL_MOVIE}/trending/movie/week?api_key=${API_KEY}`;

const main = document.getElementById('main');
const form = document.getElementById('form');
const search = document.getElementById('search');

getMovies(API_URL_HOME);

async function getMovies(url) {
    const res = await fetch(url);
    const data = await res.json();

    showMovies(data.results);
}

function showMovies(movies) {
    main.innerHTML = "";

    movies.forEach((movie) => {
        const { title, release_date, poster_path, vote_average, overview } = movie;

        const movieEl = document.createElement('div');
        movieEl.classList.add('movie');

        // build card using DOM APIs so we can attach robust handlers
        const img = document.createElement('img');
        const placeholder = 'https://via.placeholder.com/300x450?text=No+Image';
        img.alt = title;
        img.loading = 'lazy';
        img.src = poster_path ? IMG_MOVIE_PATH + poster_path : placeholder;
        img.addEventListener('error', () => { img.src = placeholder; });

        const info = document.createElement('div');
        info.className = 'movie-info';
        const h3 = document.createElement('h3');
        h3.textContent = title;
        
        const released = document.createElement('span');
        released.className = 'release-date';
        released.textContent = release_date || 'N/A';
        info.appendChild(released);
        const span = document.createElement('span');
        span.className = getClassByRate(vote_average);
        span.textContent = vote_average ? vote_average.toFixed(1) : 'N/A';
        info.appendChild(h3);
        info.appendChild(span);

        const ov = document.createElement('div');
        ov.className = 'overview';
        ov.innerHTML = `<h3>Overview</h3><p>${overview || 'No description available.'}</p>`;

        movieEl.appendChild(img);
        movieEl.appendChild(info);
        movieEl.appendChild(ov);
        main.appendChild(movieEl);
    });
}

function getClassByRate(vote) {
    if (vote >= 8) {
        return "green";
    } else if (vote >= 5) {
        return "orange";
    } else {
        return "red";
    }
}

function setActiveMenu(clickedElement, filter) {
    var Listitems = document.querySelectorAll("li a");
    Listitems.forEach(function(item) {
        item.classList.remove("active");
    })

    clickedElement.classList.add("active");

    switch (filter) {
        case 'home':
            getMovies(API_URL_HOME);
            break;
        case 'now-playing':
            getMovies(API_URL_NOW_PLAYING);
            break;
        case 'popular':
            getMovies(API_URL_POPULAR);
            break;
        case 'top-rated':
            getMovies(API_URL_TOPRATED);
            break;
        case 'trending':
            getMovies(API_URL_TRENDING);
            break;
    }
}

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const searchTerm = search.value;
    if (searchTerm && searchTerm !== '') {
        getMovies(API_URL_SEARCH + searchTerm);
        search.value = '';
    } else {
        window.location.reload();
    }
})
