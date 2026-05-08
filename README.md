<<<<<<< HEAD
# paperclipTest
=======
<<<<<<< HEAD
# zero-human-sandbox-two

## Backend routes

This repository now includes a minimal Node.js backend server with health-check and ping endpoints.

### Install

```bash
npm install
```

### Run

```bash
npm start
```

### Development mode

```bash
npm run dev
```

### Quick validation

```bash
npm test
```

### Health-check endpoint

```bash
curl http://localhost:3000/health
```

Expected response:

```json
{
  "status": "ok"
}
```

### Ping endpoint

```bash
curl http://localhost:3000/ping
```

Expected response:

```json
{
  "pong": true
}
```

### Port note

If port `3000` is already busy in your environment, you can run the server on another port:

```bash
PORT=3100 npm start
```
=======
<<<<<<< HEAD
# testing_2
=======
# paperclipTest
>>>>>>> a15ee190 (Initial commit)
>>>>>>> aafd653c (feat: Implement React vehicle service booking app with key features)
>>>>>>> 1f7f8c4f (feat: Develop React restaurant reservation app with key features)
