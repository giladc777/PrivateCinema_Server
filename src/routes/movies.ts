import { Router } from 'express'
import { movies } from '../data/movies.js'

const router = Router()

router.get('/', (_req, res) => {
  res.json(movies)
})

router.get('/:id', (req, res) => {
  const movie = movies.find((m) => m.id === req.params.id)

  if (!movie) {
    res.status(404).json({ error: 'Movie not found' })
    return
  }

  res.json(movie)
})

export default router
