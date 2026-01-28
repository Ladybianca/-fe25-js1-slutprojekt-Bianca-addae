//---------------------------------------- Display rated --------------------
export function displayratedImages(rimg){

    const imgResult = document.querySelector('#imgResult');
    imgResult.innerHTML = '';
   
    console.log('display rated img top 10');
    
    rimg.splice(10);
    console.log('rimg', rimg);
    

    for(const ratedimg of rimg){

        const resultCard = document.createElement('div');
        resultCard.classList.add('result-card');
        resultCard.innerHTML = `
            <p>Title: ${ratedimg.title} </>
            <p> Relese date : ${ratedimg.release_date} </> 
       `;

        const imgEl = document.createElement('img');
        imgEl.src = 'https://image.tmdb.org/t/p/w500/'+ ratedimg.poster_path;
        resultCard.prepend(imgEl);

        const ratedimginfo = document.createElement('h3');
        resultCard.append(ratedimginfo);
   
        imgResult.appendChild(resultCard);

    }

};
//-----------------Display popular---------------------------

export function displaypopularImages(pimg){

    const imgResult = document.querySelector('#imgResult');
    imgResult.innerHTML = '';
    console.log('display popular img top 10');
    pimg.splice(10);
    console.log(pimg);

    for(const popularimg of pimg){
        console.log('pimg',popularimg.poster_path);

        const resultCard = document.createElement('div');
        resultCard.classList.add('result-card');
        
        resultCard.innerHTML = `
             <p>Title: ${popularimg.title} </>
             <p> Relese date : ${popularimg.release_date} </> 
        `;

        const imgEl = document.createElement('img');
        imgEl.src = 'https://image.tmdb.org/t/p/w500/'+popularimg.poster_path;
        resultCard.prepend(imgEl);

        const popularimginfo = document.createElement('h3');
        resultCard.append(popularimginfo);
   
        imgResult.appendChild(resultCard);

    }

}

//--------------------Display movies ----------------------

export function displayMovieImages(value){

    const imgResult = document.querySelector('#imgResult');
    imgResult.innerHTML = '';
    console.log('display movies');
    console.log(value);

    for(const movie of value.results){

        const resultCard = document.createElement('div');
        resultCard.classList.add('result-card');

        resultCard.innerHTML = `
             <img.src = 'https://image.tmdb.org/t/p/w500/'+ ${movie.poster_path}</>
             <p>Name: ${movie.title} </>
             <p> Relese date : ${movie.release_date} </>
             <p>Overview: ${movie.overview}</>
        `;

        const imgEl = document.createElement('img');
        imgEl.src = 'https://image.tmdb.org/t/p/w500/'+ movie.poster_path;

        imgEl.onerror = () => {
            imgEl.src = "./image/movieplaceholder.jpg";
        };

        resultCard.append(imgEl);
        console.log(movie.poster_path);
        
        const movieinfo = document.createElement('h3');
        resultCard.append(movieinfo);
   
        imgResult.appendChild(resultCard);
    }

};

//---------------------------------Display people------------

export function displayPeopleImages(value){

    const imgResult = document.querySelector('#imgResult');
    imgResult.innerHTML = '';
    console.log('display people');

    for(const person of value.results){

        const resultCard = document.createElement('div');
        resultCard.classList.add('result-card');
        
        resultCard.innerHTML = `
             <p>${person.name} </>
             <p>knonw for: ${person.known_for_department}</>
        `;

        const imgEl = document.createElement('img');
        imgEl.src = 'https://image.tmdb.org/t/p/w500/'+ person.profile_path;
        imgEl.onerror = () => {
            imgEl.src = "./image/placeholderimg.png";
        };
        resultCard.append(imgEl);

       
        console.log(person.name);
        console.log(person.known_for_department);

        const personinfo = document.createElement('h3');
        resultCard.append(personinfo);
      

        for (const personMovie of person.known_for){
            console.log(' known_for: ');
            console.log(personMovie.media_type);
            console.log(personMovie);

            if(personMovie.media_type == 'tv'){
                const pel = document.createElement('p');
                resultCard.append(pel);
                pel.innerText = ' Tv show: ' + personMovie.name;
               
            }

            else if (personMovie.media_type == 'movie'){
                const pel = document.createElement('p');
                resultCard.append(pel);
                pel.innerText = ' Movie title : ' + personMovie.title; 

            }
            
        }

      imgResult.appendChild(resultCard);
    }

};

