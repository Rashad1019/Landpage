# Essay Desk

A landing page for publishing essays and short thoughts.

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

Local writing is stored in `.pglite/`. The published app keeps posts in its own Postgres database.

## Pages

- `/` landing page
- `/essays` essay archive
- `/thoughts` thought archive
- `/write` publish or revise a piece
- `/read/[id]` read one piece
