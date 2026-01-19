# BE Week1

A simple REST API built with Express.js for managing items.

## Installation

1. Clone the repository.
2. Install dependencies:
   ```
   npm install
   ```

## Usage

Start the server:
```
npm start
```

For development with auto-restart:
```
npm run dev
```

The server will run on port 3000 by default, or use the PORT environment variable.

## API Endpoints

- `GET /items` - Get all items
- `GET /items/:id` - Get a single item by ID
- `POST /items` - Create a new item (requires `name` in body)
- `PUT /items/:id` - Update an item by ID (requires `name` in body)
- `DELETE /items/:id` - Delete an item by ID

## Simulated Errors

- Deleting item with ID 999 will return a 500 error
- Updating item with ID 888 will return a 500 error

## License

ISC