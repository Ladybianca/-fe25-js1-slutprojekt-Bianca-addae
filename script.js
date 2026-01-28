const rated = document.querySelector('#rated');
const popular = document.querySelector('#popular');
const people = document.querySelector('#people');
const movie = document.querySelector('#movie');
const apikey = '3d16aeda371b04e0a1aca58c7e4ad320';


import {displayError, displayMovieError, displayPeopleError} from "./error.js";
import {displayratedImages,displaypopularImages, displayMovieImages,displayPeopleImages } from "./image.js";

//_______________________________________________________________________ TOP RATED/POPULAR
popular.addEventListener('click',event =>{
    console.log('you clicked popular nr.1')
    event.preventDefault();
    const top10Rated = event.target.innerText;
    console.log(top10Rated);


    getPopularMovies(top10Rated)
    .then(displaypopularImages)
    .catch(displayError);
});

rated.addEventListener('click',event =>{
    console.log('you clicked rated nr.1')
    event.preventDefault();
    const top10popular = event.target.innerText;
    console.log(top10popular);


    getRatedMovies(top10popular)
    .then(displayratedImages)
    .catch(displayError);
});


async function getRatedMovies(top10Rated) {
    const ratedUrl = `https://api.themoviedb.org/3/movie/top_${top10Rated}?api_key=${apikey}`;
    
    console.log(ratedUrl);
    console.log('you get rated 2')
    
    try {
        const response = await fetch (ratedUrl);
        
        if(!response.ok){
            if(response.status === 404)
                throw 'check your spelling.'
            else 
                throw ' Please try again later.'
        }

        const value = await response.json();
        console.log(value);
        return value.results;
    }

    catch(error){
        throw error;
    }
}


async function getPopularMovies(top10popular) {
    const PopularUrl = `https://api.themoviedb.org/3/movie/${top10popular}?api_key=${apikey}`;
    console.log(PopularUrl);
    console.log('get popular 2');
    
    try {
        const response = await fetch (PopularUrl);
        
        if(!response.ok){
            if(response.status === 404)
                throw 'check your spelling.'
            else 
                throw ' Please try again later.'
        }

        const value = await response.json();
        console.log(value);
        return value.results;
    }

    catch(error){
        throw error;
    }
}


//____________________________________________________________________  SEARCH MOVIES


movie.addEventListener('submit', event =>{
    event.preventDefault();
    
    const inputMovieText = document.querySelector('.searchMovie');
    const inputMovie = inputMovieText.value;
    console.log(inputMovie);

    searchMovie(inputMovie)
    .then(displayMovieImages)
    .catch(displayMovieError);


    movie.reset();

})

async function   searchMovie(inputMovie) {
    const urlmovie = `https://api.themoviedb.org/3/search/movie?query=${inputMovie}&include_adult=false&language=en-US&page=1&api_key=${apikey}`;
    console.log('InputMovie: ',inputMovie);
    console.log('Urlmovie: ',urlmovie);
    
    console.log('Your are in nr.2')
    
    try {
        const response = await fetch (urlmovie);
        console.log('response', response);
        
        if(!response.ok){
            if(response.status === 404)
                throw 'Check your spelling.'
            else 
                throw ' Please try again later.'
        }

        const value = await response.json();
        console.log('value: ', value);

        if(value.total_results === 0){

            throw 'Check your spelling'
        }

        console.log(value);
        return value;
    }

    catch(error){
        throw error;
    }
}

//----------------------------------------------------------------------------- SEARCH PEOPLE

people.addEventListener('submit', event =>{
    event.preventDefault(); 

    const inputPeople = document.querySelector('.searchPeople').value;
    console.log(inputPeople);


    searchPeople(inputPeople)
    .then(displayPeopleImages)
    .catch(displayPeopleError);
    
    people.reset();

})

async function searchPeople(inputPeople) {
    const urlpeople = `https://api.themoviedb.org/3/search/person?query=${inputPeople}&include_adult=false&language=en-US&page=1&api_key=${apikey}`;
    console.log('inputpeople: ',inputPeople);
    console.log('urlpeople: ',urlpeople);
    console.log('Your are in nr.2')
    
    try {
        const response = await fetch (urlpeople);
        
        if(!response.ok){
            if(response.status === 404)
                throw 'Check your spelling.'
            else 
                throw ' Please try again later.'
        }

        const value = await response.json();
        console.log('value: ',value);

           if(value.total_results === 0){

            throw 'Check your spelling'
        }
        
        return value;
    }

    catch(error){
        throw error;
    }
}