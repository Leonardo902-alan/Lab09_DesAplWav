'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import MovieModal from './MovieModal'

interface Movie {
  imdbID: string
  Title: string
  Year: string
  Poster: string
}

export default function MovieSearch() {

  const [query, setQuery] = useState('batman')

  const [movies, setMovies] = useState<Movie[]>([])

  const [selectedMovie, setSelectedMovie] = useState<string | null>(null)

  useEffect(() => {

    const fetchMovies = async () => {

      const response = await axios.get(
        `https://www.omdbapi.com/?apikey=f1def80d&s=${query}`
      )

      setMovies(response.data.Search || [])
    }

    fetchMovies()

  }, [query])

  return (

    <div>

      {/* TITLE */}

      <div className="flex items-center gap-3 mb-8">

        <div className="w-4 h-4 bg-cyan-400 rounded-full animate-pulse"></div>

        <h2 className="text-4xl font-bold text-cyan-400 drop-shadow-lg">

          🔍 Búsqueda Dinámica - CSR

        </h2>

      </div>

      {/* SEARCH INPUT */}

      <input
        type="text"
        placeholder="🔎 Buscar películas o series..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="
          w-full
          p-5
          rounded-3xl
          mb-12
          bg-gradient-to-r
          from-cyan-500/20
          to-purple-500/20
          backdrop-blur-md
          border-2
          border-cyan-400
          text-white
          placeholder-white/80
          text-xl
          font-semibold
          shadow-2xl
          shadow-cyan-500/20
          outline-none
          focus:scale-[1.01]
          focus:border-pink-400
          focus:shadow-pink-500/30
          transition
          duration-300
        "
      />

      {/* MOVIES GRID */}

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {movies.map((movie) => (

          <div
            key={movie.imdbID}
            onClick={() => setSelectedMovie(movie.imdbID)}
            className="
              bg-gradient-to-b
              from-gray-900
              to-black
              border
              border-cyan-500/30
              rounded-3xl
              overflow-hidden
              cursor-pointer
              shadow-2xl
              hover:scale-105
              hover:border-pink-500
              hover:shadow-pink-500/30
              transition
              duration-300
            "
          >

            {/* IMAGE */}

            <div className="overflow-hidden">

              <img
                src={movie.Poster}
                alt={movie.Title}
                className="
                  w-full
                  h-96
                  object-cover
                  hover:scale-110
                  transition
                  duration-500
                "
              />

            </div>

            {/* CONTENT */}

            <div className="p-5">

              <h3 className="font-bold text-xl text-white mb-3">

                {movie.Title}

              </h3>

              <div className="flex items-center justify-between">

                <p className="text-gray-300 text-lg">

                  {movie.Year}

                </p>

                <span className="
                  bg-gradient-to-r
                  from-yellow-400
                  to-orange-500
                  text-black
                  text-sm
                  font-extrabold
                  px-4
                  py-1
                  rounded-full
                  shadow-lg
                ">

                  IMDb

                </span>

              </div>

            </div>

          </div>

        ))}

      </div>

      {/* MODAL */}

      {selectedMovie && (

        <MovieModal
          imdbID={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />

      )}

    </div>

  )
}