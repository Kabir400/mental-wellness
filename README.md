# Ambiance AI - Chill Vibes & Smart Insights 🌿

Welcome! Ambiance AI is a little corner of the web designed to help you unwind and understand your mind. After you finish an immersive nature session (like listening to rain in a forest or waves at the beach), you can write down how you're feeling. 

Then, we use the **Gemini AI** to read between the lines and give you cool insights about your mood, key themes, and patterns over time.

---

## 🚀 Get it Running (The Easy Way)

If you have Docker, you're literally one command away from seeing the magic:

```bash
docker compose up --build
```
- **The App**: `http://localhost:3000`
- **The Brain (API)**: `http://localhost:8000`

---

## 🛠️ Setting it up locally

If you'd rather do it manually, here’s the game plan:

### 1. The Backend (`/server`)
1. Pop into the folder: `cd server`
2. Grab the dependencies: `npm install`
3. Set up your `.env` file (details below).
4. Fire it up: `npm start`

### 2. The Frontend (`/client`)
1. Flip over to the frontend: `cd client`
2. Install things: `npm install`
3. Set up `.env.local`
4. Spin it up: `npm run dev`

---

## 🔑 What you'll need in your `.env`

### For the Backend (`server/.env`)
```env
PORT=8000
MONGO_URI=your_mongo_database_link
REDIS_URL=your_redis_cloud_link
TOKEN_SECRET_KEY=any_random_secret_string
GEMINI_API_KEY=your_google_ai_key
```

### For the Frontend (`client/.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

---

## 🛣️ A few notes on the API

I changed a few things from the original assignment to make the app actually work like a real-world product:

### Why I refactored the "Get Journals" route
The assignment asked for `GET /api/journal/:userId`, but that doesn't really make sense in a secure app. Why? Because if I know your ID, I could just type it in and read your private thoughts! 

**What I did instead**: I removed the `:userId` from the URL. Now, the server just looks at your **Login Token**. If you're logged in, it knows exactly who you are and only shows *your* journals. It's much safer this way.

### Why no "Streaming" responses?
Streaming AI responses is cool for chatbots, but for this app, we need a clean JSON object so we can show you those nice emotion badges and keyword tags. 
- If we "stream" the result, there's a big chance the JSON gets chopped up and breaks the UI. 
- Plus, waiting for the full response lets us save it to the database instantly so you don't have to wait for the AI to "think" twice for the same entry.

---

## ✨ Extra stuff I added
- ✅ **Dockerized**: It works on any machine without "it works on my computer" excuses.
- ✅ **Rate Limiting**: To make sure nobody spams the API and runs up the AI bill!
- ✅ **Smart Caching**: If you view a journal you've already analyzed, we skip the AI and grab it instantly from the DB.
- ✅ **Premium UI**: I spent some time making it look sleek and modern because mental wellness shouldn't look like a 90s spreadsheet.
