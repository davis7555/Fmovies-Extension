let storage = chrome.storage.sync;

let ul = document.querySelector('ul.header_menu-list');
let li = document.createElement('li');
let anchor = document.createElement('a');
anchor.innerText = 'Watched';
anchor.href = '#';
li.classList.add('nav-item');
li.appendChild(anchor);
ul.appendChild(li);

let currentPlay = document.querySelectorAll('li.breadcrumb-item');

let play = document.querySelector('iframe');

play.addEventListener('load', () => {
    if (currentPlay[1].innerText == 'Movies') {
        addMovies();
    }
    else if (currentPlay[1].innerText == 'TV Shows') {
        addTvShows();
    }
})

async function addMovies() {
    try {
        let heading = document.querySelector('h2.heading-name');

        let tvAnchor = heading.querySelector('a').href;

        let movie = document.querySelector('li.breadcrumb-item.active').innerText;

        let link = tvAnchor;

        let result = await storage.get('selectedMovie');
        let movies = result.selectedMovie || [];


        movies.unshift({
            movie: movie,
            link: link
        });

        movies = movies.filter((item, index, self) =>
            index === self.findIndex((m) => m.movie === item.movie &&
                m.link === item.link)
        );


        await storage.set({
            selectedMovie: movies
        })
        alert('Movie added to watched list: ' + movie);
    }

    catch (error) {
        alert('Error: ' + error.message);
    }
}

async function addTvShows() {
    try {
        let heading = document.querySelector('h2.heading-name');

        let movieAnchor = heading.querySelector('a').href;

        let tvShow = document.querySelector('li.breadcrumb-item.active').innerText;

        let link = movieAnchor;

        let season = document.querySelector('a.dropdown-item.ss-item.active').textContent;

        let episode = document.querySelector('a.nav-link.btn.btn-sm.btn-secondary.eps-item.active').title;

        let result = await storage.get('selectedTvShow');
        let tvShows = result.selectedTvShow || [];

        tvShows.unshift({
            tvShow: tvShow,
            link: link,
            season: season,
            episode: episode
        });

        tvShows = tvShows.filter((item, index, self) =>
            index === self.findIndex((t) =>
                t.tvShow === item.tvShow &&
                t.link === item.link &&
                t.season === item.season &&
                t.episode === item.episode
            )
        );

        await storage.set({
            selectedTvShow: tvShows
        })
        alert('Tv Show added to watched list: ' + tvShow + '-Link' + link + ' - season: ' + season);

    }
    catch (error) {
        alert('Error: ' + error.message);
    }

}