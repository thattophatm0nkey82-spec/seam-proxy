# Seam Proxy

A proxy site with Ultraviolet backend.

## Setup

1. Install dependencies:
```
npm install
```

2. Copy all your game files (cl*.html) into the `public/` folder

3. Run locally:
```
npm start
```
Then open http://localhost:8080

## Deploy to Render.com (free)

1. Push this whole folder to a GitHub repo
2. Go to render.com → New → Web Service
3. Connect your GitHub repo
4. Set:
   - Build command: `npm install`
   - Start command: `npm start`
5. Deploy — you get a free URL like `seam.onrender.com`

## File structure
```
seam-proxy/
├── package.json
├── server.js
├── public/
│   ├── index.html      ← Seam homepage
│   ├── uv/
│   │   └── uv.config.js
│   ├── cl*.html        ← Put all your game files here
```
