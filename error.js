
export function displayError (error){
    console.log('you are in nr 4 error', error);
    
    const imgResult = document.querySelector('#imgResult');
    imgResult.innerHTML = '';

    const top10error = document.querySelector('#error');
    top10error.innerText = error;
    console.log(error);
}

export function displayMovieError (error){
    const imgResult = document.querySelector('#imgResult');
    imgResult.innerHTML = '';

    const movieError = document.querySelector('#error');
    movieError.innerText = error;

    console.log('you are in nr 4 movie error');
    console.log(error);
};


export function displayPeopleError (error){
    console.log('you are in nr 4 people error');

    const imgResult = document.querySelector('#imgResult');
    imgResult.innerHTML = '';

    const peopleError = document.querySelector('#error');
    peopleError.innerText = error; 
    console.log(error);
};
