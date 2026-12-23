# Personal Portfolio Management System

**Name:** Dias Turdaly  
**Group:** SE-2511

## Objective

This project is a REST API for managing portfolio profiles. It is built with Node.js and Express and follows the MVC pattern. There is no frontend: all endpoints return JSON and were tested in Postman.

## How to run

```bash
npm install
npm start
```

The server runs on http://localhost:3000.

## Project structure

```
portfolio-api/
├── app.js                        middleware and routes
├── server.js                     starts the server on port 3000
├── routes/
│   └── profileRoutes.js          connects endpoints to the controller
├── controllers/
│   └── profileController.js      reads requests and sends responses
├── models/
│   └── profileModel.js           stores profiles in an array
├── middleware/
│   ├── validateProfile.js        checks required fields
│   └── errors.js                 404 and error handlers
└── screenshots/
```

A request goes through the route, then the controller, then the model. The controller sends the JSON response.

## API endpoints

| Method | Endpoint | Description | Success | Errors |
|---|---|---|---|---|
| GET | `/api/profiles` | Get all profiles | 200 | |
| GET | `/api/profiles/:id` | Get one profile | 200 | 404 |
| POST | `/api/profiles` | Create a profile | 201 | 400 |
| PUT | `/api/profiles/:id` | Update a profile | 200 | 400, 404 |
| DELETE | `/api/profiles/:id` | Delete a profile | 200 | 404 |

POST and PUT need all four fields:

```json
{
  "name": "Arman Bek",
  "email": "arman@example.com",
  "professionalTitle": "Data Analyst",
  "biography": "Works with data."
}
```

The server creates the `id`.

## Steps

### Step 1. Project setup

The project was created with `npm init -y`. Express is a dependency and nodemon is a development dependency.

### Step 2. Express server

`app.js` creates the Express application and uses `express.json()` to read JSON bodies. `server.js` starts it on port 3000.

### Step 3. Model

`profileModel.js` keeps the profiles in an array and has functions to find, create, update and remove them. It does not use `req` or `res`. The data is in memory, so it resets when the server restarts.

### Step 4. Controller and routes

`profileRoutes.js` uses `express.Router()` and is mounted at `/api/profiles`. Each route calls one controller function.

**Get all profiles (200)**

![Get all profiles](screenshots/1-get-all.png)

**Get one profile (200)**

![Get one profile](screenshots/2-get-one.png)

### Step 5. Create, update and delete

**Create a profile (201)**

![Create a profile](screenshots/3-post.png)

**Update a profile (200)**

![Update a profile](screenshots/4-put.png)

**Delete a profile (200)**

![Delete a profile](screenshots/5-delete.png)

### Step 6. Validation and error handling

`validateProfile` runs before the controller on POST and PUT. If a field is missing or empty, or the email has no `@`, it returns 400. `notFound` returns 404 for unknown routes. `errorHandler` is registered last in `app.js` and returns 500 for unexpected errors.

**Profile does not exist: GET (404)**

![GET 404](screenshots/6-get-404.png)

**Empty body: POST (400)**

![POST 400](screenshots/7-post-400.png)

**Missing fields: PUT (400)**

![PUT 400](screenshots/8-put-400.png)

**Profile does not exist: PUT (404)**

![PUT 404](screenshots/9-put-404.png)

**Profile does not exist: DELETE (404)**

![DELETE 404](screenshots/10-delete-404.png)

**Unknown route (404)**

![Unknown route](screenshots/11-route-404.png)

## Use of AI tools

I used Claude in this project:

- it explained the lecture topics and planned the steps;

## Summary

The project was built in small steps, with a commit after each one. While adding the routes, the server stopped with "Cannot find module" because the file was named `profileRutes.js` instead of `profileRoutes.js`. There was also a typo in `require` in the controller. Reading the error message showed which file to check.
