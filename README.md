# PrivateCinema Server

Node.js API for Private Cinema, built with [Express](https://expressjs.com/).

## Setup

```bash
yarn
cp .env.example .env
```

## Development

```bash
yarn dev
```

The API listens on `http://localhost:5000` by default. Routes are mounted under `/api`.

## Production

```bash
yarn start
```

## Endpoints

| Method | Path            | Description        |
|--------|-----------------|--------------------|
| GET    | `/api/movies`   | List all movies    |
| GET    | `/api/movies/:id` | Get a single movie |
