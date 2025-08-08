let storage  = chrome.storage.sync;

let alertOpen = false;

function showAlertOnce(message) {
    if (alertOpen) return;
    alertOpen = true;
    alert(message);
    alertOpen = false;
}

function showMovies() {
const addDiv = document.querySelector('.add');
addDiv.innerHTML = '';

storage.get('selectedMovie').then((result) => {

if (result.selectedMovie) {
for (watched of result.selectedMovie) {
    let div = document.querySelector('.add');
    let ul = document.createElement('ul');
    let li = document.createElement('li');

    let a = document.createElement('a');
    a.innerText = watched.movie;
    li.appendChild(a);
    ul.appendChild(li);
    div.appendChild(ul);

    if (result.selectedMovie.length > 0) {
        document.querySelector('.movie').style.display = 'block'; // Show the button
    }
}

}
else {
    let div = document.querySelector('.add');
    let p = document.createElement('p');
    p.innerText = 'No movies watched yet.';
    div.appendChild(p);

}
})

}

function showTvShows() {

    const addDiv = document.querySelector('.add');
    addDiv.innerHTML = '';

storage.get('selectedTvShow').then((result) => {
if (result.selectedTvShow) {
for (watched of result.selectedTvShow) {
    let div = document.querySelector('.add');
    let ul = document.createElement('ul');
    let li = document.createElement('li');

    let a = document.createElement('a');
    a.innerText = watched.tvShow + '-' + watched.season + '-' + watched.episode;
    li.appendChild(a);
    ul.appendChild(li);
    div.appendChild(ul);
    if (result.selectedTvShow.length > 0) {
        document.querySelector('.show').style.display = 'block'; // Show the button
    }

}

}
else {
    let div = document.querySelector('.add');
    let p = document.createElement('p');
    p.innerText = 'No Tv shows watched yet.';
    div.appendChild(p);

}
})
}

document.querySelector('.movies').addEventListener('click', () => {

    let button = document.querySelector('.movie');
    button.innerText = 'Clear Movies';
    document.querySelector('.show').style.display = 'none';
    document.querySelector('.preview').innerText = '';

    showMovies()
});

 document.querySelector('.movie').addEventListener('click', () => {
    storage.remove('selectedMovie').then(() => {
        showAlertOnce('All watched movies will be cleared.');
        return showMovies();
    })
});

document.querySelector('.shows').addEventListener('click', () => {

    let button = document.querySelector('.show');
    button.innerText = 'Clear Tv Shows';
   document.querySelector('.movie').style.display = 'none';
   document.querySelector('.preview').innerText = '';

    showTvShows()
});

 document.querySelector('.show').addEventListener('click', () => {
    storage.remove('selectedTvShow').then(() => {
        showAlertOnce('All watched tv shows will be cleared.');
        return showTvShows();
    })
});
