# Exercise Tracker (FCC style) - MongoDB implementation

This is an Express API implementing the FreeCodeCamp Exercise Tracker project requirements using MongoDB.

Quick features:

- POST /api/users - create user (body: username)
- GET /api/users - list users
- POST /api/users/:\_id/exercises - add exercise (body: description, duration, date optional)
- GET /api/users/:\_id/logs - get exercise log with optional query from, to (yyyy-mm-dd) and limit

Prerequisites:

- MongoDB installed and running locally, or
- MongoDB Atlas URI configured in .env file

Date fields in responses use Date.prototype.toDateString() to match FCC expected output.

Setup & Run

1. Install dependencies:

```bash
npm install
```

2. Configure MongoDB:

- Create a `.env` file with your MongoDB URI:

```
MONGO_URI=mongodb://localhost:27017/exercise-tracker
PORT=3000
```

- For MongoDB Atlas, use your connection string:

```
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/exercise-tracker
```

3. Start server:

```bash
npm start
```

Examples

Create user:

```bash
curl -X POST -d "username=test_user" http://localhost:3000/api/users
```

Add exercise (date optional):

```bash
curl -X POST -d "description=run&duration=30&date=2020-01-01" http://localhost:3000/api/users/<USER_ID>/exercises
```

Get logs (with optional query params):

```bash
curl "http://localhost:3000/api/users/<USER_ID>/logs?from=2020-01-01&to=2021-01-01&limit=5"
```
