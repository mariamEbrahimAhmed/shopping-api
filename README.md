# Shopping API

A NestJS backend API for shopping applications.

## Project Setup

```bash
# Install dependencies
yarn install
```

## Compiling and running the app

```bash
# development
yarn start

# watch mode
yarn start:dev

# production mode
yarn build
yarn start:prod
```

## Test

```bash
# unit tests
yarn test

# e2e tests
yarn test:e2e

# test coverage
yarn test:cov
```

## Environment Variables

Copy `.env.example` to `.env` and fill in your database configuration:

```bash
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=
DB_NAME=shopping_api
```

## Project Structure

```
src/
├── common/              # Shared utilities, filters, DTOs, entities
│   ├── dto/            # Data Transfer Objects
│   ├── entities/       # Base entity classes
│   ├── filters/        # Global exception filters
│   └── utils/          # Helper functions
├── modules/            # Feature modules
├── app.module.ts       # Root module
├── app.service.ts      # Root service
├── app.controller.ts   # Root controller
└── main.ts            # Application entry point
```
