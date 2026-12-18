# Dispatch Box Counter

## Chalane ka tarika
1. MongoDB chalu rakho (local ya Atlas).
2. Server:
   cd server
   cp .env.example .env   (PORT 5055 rakho; Atlas ho to MONGO_URI badlo)
   npm install
   npm start
3. Client (naya terminal):
   cd client
   npm install
   npm run dev
4. Laptop pe http://localhost:5180 kholo. Phone pe terminal ka "Network" link (same WiFi).

## Kya kahan badalna hai
- Area ke naam / gadi ka limit: client/src/config.js
- Naya project: app me "Total dekho" -> neeche "Project add karo"
- Design: client/src/components/ ki files
