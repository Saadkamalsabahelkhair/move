
const API_KEY = "cebf9ff2cb794c6d3d7f74a35ddca142";
const movesContainer = document.getElementById("moves");
const heroContainer = document.getElementById("hero-section")
let _id = 0;

const getMove = (id) => {
    // Navigate to movie.html with the movie ID
    window.location.href = `move.html?id=${id}`;
};

    fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`)
        
      .then(response => response.json())
      .then(data => {
        const movies = data.results;
        // Loop through movies
        movies.forEach(movie => {
          // Create a movie card
          const movieDiv = document.createElement("div");
          movieDiv.classList.add("movie");
    
          movieDiv.innerHTML = `
            <img src="https://image.tmdb.org/t/p/w200${movie.poster_path}" alt="${movie.title}" onClick="getMove(${movie.id})" ">
            <p>Rating: ${movie.vote_average}</p>
          `;
    
          // Add to container
            movesContainer.appendChild(movieDiv);
        });
      })
      .catch(error => console.error("Error fetching data:", error));
