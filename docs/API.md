# API Reference

Small Express + Prisma API for learning Node.js backend basics.
The server listens on `PORT` from the environment, or `3999` by default.

## Run locally

```bash
npm install
npm start
```

`npm start` runs `nodemon app.js`, so the server restarts on file changes.

## Endpoints

### `GET /health`

Health check — confirms the server is up without touching the database.

Response `200`:

```json
{ "status": "ok" }
```

### `GET /select`

Returns all products from the database.

Response `200`:

```json
{ "message": "success", "products": [] }
```

Response `500` if the database query fails:

```json
{ "message": "Error fetching products" }
```

### `POST /registerApi`

Creates a new registration. All three fields are required, are trimmed,
and `email` must be a valid email address.

Request body:

```json
{
  "name": "Ziad Amin",
  "email": "ziad@example.com",
  "phone": "+218900000000"
}
```

Responses:

| Status | Body | When |
| --- | --- | --- |
| `201` | `{ "message": "success" }` | Registration created |
| `400` | `{ "message": "name, email and phone are required" }` | A field is missing or empty |
| `400` | `{ "message": "Invalid email address" }` | Email format is invalid |
| `500` | `{ "message": "Error adding registration" }` | Database error |

Example with curl:

```bash
curl -X POST http://localhost:3999/registerApi \
  -H "Content-Type: application/json" \
  -d '{"name":"Ziad Amin","email":"ziad@example.com","phone":"+218900000000"}'
```

### Unknown routes

Any other route returns JSON instead of Express's default HTML page:

Response `404`:

```json
{ "message": "Route not found" }
```
