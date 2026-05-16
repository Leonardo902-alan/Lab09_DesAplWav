'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'

interface Props {
  imdbID: string
  onClose: () => void
}

export default function MovieModal({ imdbID, onClose }: Props) {

  const [movie, setMovie] = useState<any>(null)

  useEffect(() => {

    const fetchMovie = async () => {

      const response = await axios.get(
        `https://www.omdbapi.com/?apikey=f1def80d&i=${imdbID}`
      )

      setMovie(response.data)
    }

    fetchMovie()

  }, [imdbID])

  if (!movie) return null

  return (

    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-6 z-50">

      <div className="bg-white max-w-2xl rounded-2xl overflow-hidden shadow-2xl">

        <img
          src={movie.Poster}
          alt={movie.Title}
          className="w-full h-96 object-cover"
        />

        <div className="p-6">

          <h2 className="text-3xl font-bold text-gray-700 mb-4">

            {movie.Title}

          </h2>

          <p className="text-gray-600 mb-2">

            📅 Año: {movie.Year}

          </p>

          <p className="text-gray-600 mb-2">

            🎭 Género: {movie.Genre}

          </p>

          <p className="text-gray-600 mb-2">

            ⭐ IMDb: {movie.imdbRating}

          </p>

          <p className="text-gray-600 mt-4">

            {movie.Plot}

          </p>

          <button
            onClick={onClose}
            className="mt-6 bg-red-500 text-white px-6 py-3 rounded-xl hover:bg-red-700 transition"
          >

            Cerrar

          </button>

        </div>

      </div>

    </div>

  )
}