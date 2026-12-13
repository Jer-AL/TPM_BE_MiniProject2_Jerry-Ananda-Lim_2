# Model Register — Week 2

Week 2 continues the Week 1 Model Register catalog. The browser UI now reads and writes catalog data through an Express REST API backed by MySQL and Prisma, so entries persist in the database instead of local storage.

## Stack and structure

- Express.js REST API with validation, controllers, routes, and centralized error handling.
- Prisma ORM with a MySQL one-to-many relationship: one `Category` has many `ModelEntry` records.
- `frontend/` contains the Week 1 interface, updated to fetch categories and catalog entries from the API.
- `postman_collection.json` contains requests for testing CRUD operations on models and categories.

## Run with MAMP

1. Start the MAMP servers and confirm the MySQL port in **MAMP → Settings/Preferences → Ports**. The default MAMP MySQL port is `8889`.
2. Create a database named `tpm_week2` in phpMyAdmin (or another MySQL client).
3. From this project folder, copy `.env.example` to `.env`. Set `DATABASE_URL` to your MAMP connection details:

   ```env
   DATABASE_URL="mysql://YOUR_MAMP_USER:YOUR_MAMP_PASSWORD@127.0.0.1:8889/tpm_week2"
   ```

   Replace the port and credentials if your MAMP configuration differs. A default MAMP installation commonly uses `root` for both the username and password.
4. Install dependencies and create the database schema:

   ```sh
   npm install
   npm run db:generate
   npm run db:migrate -- --name init
   npm run db:seed
   ```

   The seed creates the `General`, `Reference`, and `Historical` categories. It is safe to rerun.
5. Start the API:

   ```sh
   npm run dev
   ```

6. Serve `frontend/index.html` with VS Code Live Server. Its default origins (`http://127.0.0.1:5500` and `http://localhost:5500`) are allowed by the API. For a different frontend origin, add it to comma-separated `CORS_ORIGIN` values in `.env`.

The API base URL is `http://localhost:3000/api`. The frontend uses this URL in `frontend/src/data/api.js`.

## REST endpoints

All successful JSON responses use `{ "success": true, "message": "...", "data": ... }`. Validation and API errors return a useful HTTP status and `{ "success": false, "message": "...", "errors": [...] }` where applicable. Deletes return `204 No Content`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/models` | List models; optional `search` and `categoryId` query filters |
| GET | `/api/models/:id` | Get one model |
| POST | `/api/models` | Create a model |
| PUT / PATCH | `/api/models/:id` | Replace all fields / partially update a model |
| DELETE | `/api/models/:id` | Delete a model |
| GET | `/api/categories` | List categories and model counts |
| GET | `/api/categories/:id` | Get one category and its models |
| POST | `/api/categories` | Create a category |
| PUT | `/api/categories/:id` | Rename a category |
| DELETE | `/api/categories/:id` | Delete an unused category |

Model JSON fields: `contributor` (string, max 60), `name` (string, max 80), `description` (string, max 500), and `categoryId` (positive integer).

## API testing

Import `postman_collection.json` into Postman. Set the collection variable `baseUrl` to `http://localhost:3000`, then run the category requests before model requests. The collection includes list, detail, create, update, validation/error, and delete requests.

## Validation

Run `npm run check` for JavaScript syntax checks. Database commands require MAMP MySQL to be running and a valid `.env` connection string.
