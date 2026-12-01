# Frontend and Backend Dependencies

Recommended dependencies for the planned WorkforceIQ applications. These are suggestions; the application manifests have not been created yet.

## Frontend

| Dependency | Purpose |
| --- | --- |
| React (`react`, `react-dom`) | Build the user interface and render it in the browser. |
| TypeScript (`typescript`) | Add static typing to frontend code. |
| Vite (`vite`) | Run the development server and build the frontend for production. |
| React Router (`react-router-dom`) | Handle client-side page routing. |
| React Hot Toast (`react-hot-toast`) | Display toast notifications. |
| React Icons (`react-icons`) | Provide reusable icons from multiple icon sets. |
| Tailwind CSS (`tailwindcss`, `@tailwindcss/vite`) | Style the interface with utility classes and integrate styling with Vite. |

## Backend

| Dependency | Purpose |
| --- | --- |
| Express (`express`) | Create the HTTP server and API routes. |
| CORS (`cors`) | Control which browser origins can access the API. |
| Express JSON middleware (`express.json()`) | Parse JSON request bodies; this is built into Express and needs no separate package. |
| dotenv (`dotenv`) | Load environment variables for local development. |
| Joi (`joi`) | Validate request data and application configuration. |
| TypeORM (`typeorm`) | Map application entities to relational database records. |
| PostgreSQL driver (`pg`) | Connect the backend to PostgreSQL. PostgreSQL itself is installed or hosted separately. |
| `reflect-metadata` | Provide runtime metadata required by TypeORM entities. |
| Swagger JSDoc (`swagger-jsdoc`) | Generate an OpenAPI specification from API documentation comments. |
| Swagger UI Express (`swagger-ui-express`) | Serve interactive API documentation. |
| TypeScript (`typescript`) | Add static typing to backend code. |
| tsx (`tsx`) | Run TypeScript during backend development. |
| `@types/*` packages | Provide TypeScript definitions for dependencies that do not include them. |

## Development and quality tools

| Dependency | Purpose |
| --- | --- |
| ESLint (`eslint`, `@eslint/js`, `typescript-eslint`) | Find code-quality issues and enforce JavaScript and TypeScript lint rules. |
| ESLint React plugins (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`) | Check React Hooks usage and React Fast Refresh compatibility in the frontend. |
| ESLint globals (`globals`) | Define browser and Node.js global variables for linting. |
| Prettier (`prettier`) | Format code consistently. |
| ESLint Prettier compatibility (`eslint-config-prettier`) | Disable ESLint formatting rules that conflict with Prettier. |
| Husky (`husky`) | Run configured checks through Git hooks. |
| lint-staged (`lint-staged`) | Run checks on staged files before commits. |

## Authentication (when implemented)

| Dependency | Purpose |
| --- | --- |
| bcrypt (`bcrypt`) | Hash passwords securely. |
| JSON Web Token (`jsonwebtoken`) | Create and verify signed JWTs. |
