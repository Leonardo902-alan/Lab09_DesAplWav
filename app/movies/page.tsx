import axios from 'axios'
import MovieSearch from './MovieSearch'

interface Movie {
  imdbID: string
  Title: string
  Year: string
  Poster: string
}

async function getPopularMovies(): Promise<Movie[]> {

  const response = await axios.get(
    'https://www.omdbapi.com/?apikey=f1def80d&s=marvel'
  )

  return response.data.Search || []
}

export default async function MoviesPage() {

  const movies = await getPopularMovies()

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-black to-red-950 p-8">

      {/* HEADER */}

      <div className="mb-14">

        <h1 className="text-6xl md:text-7xl font-extrabold text-center text-white drop-shadow-2xl tracking-wide">

          🎬 CineVerse

        </h1>

        <p className="text-center text-gray-300 text-xl mt-4 max-w-3xl mx-auto">

          Explora películas y series utilizando SSR + CSR con Next.js y la API de OMDb

        </p>

      </div>

      {/* SSR SECTION */}

      <div className="mb-16">

        <div className="flex items-center gap-3 mb-8">

          <div className="w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>

          <h2 className="text-4xl font-bold text-yellow-400">

            Películas Populares - SSR

          </h2>

        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {movies.map((movie) => (

            <div
              key={movie.imdbID}
              className="bg-gray-900 border border-gray-700 rounded-3xl overflow-hidden shadow-2xl hover:scale-105 hover:shadow-red-500/40 transition duration-300"
            >

              <div className="overflow-hidden">

                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="w-full h-96 object-cover hover:scale-110 transition duration-500"
                />

              </div>

              <div className="p-5">

                <h3 className="font-bold text-xl text-white mb-2">

                  {movie.Title}

                </h3>

                <div className="flex items-center justify-between">

                  <p className="text-gray-300">

                    {movie.Year}

                  </p>

                  <span className="bg-yellow-400 text-black text-sm font-bold px-3 py-1 rounded-full">

                    IMDb

                  </span>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* CSR */}

      <MovieSearch />

    </div>

  )
}