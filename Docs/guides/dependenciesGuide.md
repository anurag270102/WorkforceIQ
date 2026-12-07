# Frontend and Backend Dependencies

Dependencies for the WorkforceIQ frontend and backend applications. Each application manages its dependencies independently in its own `package.json` and npm lockfile.

## Frontend

| Dependency | Purpose |
| --- | --- |
| React (`react`, `react-dom`) | Build the user interface and render it in the browser. |
| TypeScript (`typescript`) | Add static typing to frontend code. |
| Vite (`vite`) | Run the development server and build the frontend for production. |
| React Router (`react-router-dom`) | Handle client-side page routing. |
| Axios (`axios`) | Make HTTP requests to the backend API. |
| React Hot Toast (`react-hot-toast`) | Display application and API notifications. |
| Tailwind CSS (`tailwindcss`, `@tailwindcss/vite`) | Style the interface with utility classes and integrate styling with Vite. |

## Backend

| Dependency | Purpose |
| --- | --- |
| Express (`express`) | Create the HTTP server and API routes. |
| Express JSON middleware (`express.json()`) | Parse JSON request bodies; this is built into Express and needs no separate package. |
| CORS (`cors`) | Allow credentialed browser requests from the configured frontend origins. |
| Swagger UI (`swagger-ui-express`) | Serve interactive API documentation in development. |
| dotenv (`dotenv`) | Load environment variables for local development. |
| PostgreSQL driver (`pg`) | Connect the backend to PostgreSQL, which runs in Docker Compose. |
| TypeScript (`typescript`) | Add static typing to backend code. |
| tsx (`tsx`) | Run and watch TypeScript during backend development. |
| `@types/cors`, `@types/express`, `@types/node`, `@types/pg`, `@types/swagger-ui-express` | Provide TypeScript definitions for the backend dependencies. |

The backend currently uses the PostgreSQL driver directly. Joi validates request bodies, and CORS allows credentialed requests only from origins listed in `CORS_ORIGINS` (default: `http://localhost:5173`). Modular OpenAPI YAML files live in `backend/api-docs`; run `npm run api-docs:build` from `backend` to bundle them as JSON. Swagger UI is available at `/api-docs` only in development.

## Development and quality tools

| Dependency | Purpose |
| --- | --- |
| ESLint (`eslint`, `@eslint/js`, `typescript-eslint`) | Find code-quality issues and enforce JavaScript and TypeScript lint rules. |
| ESLint React plugins (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`) | Check React Hooks usage and React Fast Refresh compatibility in the frontend. |
| ESLint globals (`globals`) | Define browser and Node.js global variables for linting. |
| Prettier (`prettier`) | Format code consistently. |
| ESLint Prettier compatibility (`eslint-config-prettier`) | Disable ESLint formatting rules that conflict with Prettier. |
| Husky (`husky`, installed by the backend package) | Run repository-wide checks through Git hooks. |
| lint-staged (`lint-staged`) | Run frontend ESLint and Prettier checks on staged files before commits. |
| `@apidevtools/swagger-parser`, `cross-env` | Bundle OpenAPI references and set the development environment consistently across platforms. |

## Authentication (when implemented)

| Dependency | Purpose |
| --- | --- |
| bcrypt (`bcrypt`) | Hash passwords securely. |
| JSON Web Token (`jsonwebtoken`) | Create and verify signed JWTs. |
