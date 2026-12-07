# Tech With GenZ — YouTube Shorts Publisher (`publisher/`)

Local YouTube Shorts uploader & server-side scheduler using the official **YouTube Data API v3** (`videos.insert` resumable upload + `publishAt`).

## 1. Setup (Zero Dependencies)
- Node.js `>= 18` chahiye. Koi `npm install` nahi karna.
- Server start karne ke liye:
  ```bash
  cd publisher
  npm start
  ```
- Browser mein kholo: `http://127.0.0.1:3055`

## 2. Google OAuth Credentials (Live Mode ke liye)
1. Google Cloud Console mein **YouTube Data API v3** enable karo.
2. **OAuth 2.0 Client ID** banao (Application type: **Desktop app**).
3. JSON download karke `publisher/credentials/client_secret.json` par save karo.
4. UI mein **"Google se connect karo"** dabao. Account chooser mein brand channel **"Tech With GenZ"** chuno, personal nahi.
5. Agar `client_secret.json` nahi hai, toh tool automatically **MOCK MODE** mein chalega.

## 3. Schedule Kaise Karein
1. Dropdown se `.mp4` reel chuno (ya drag-and-drop karo).
2. `social.json` milne par Title, Description, aur Tags auto-fill ho jayenge.
3. IST time chuno (kam se kam 20 minute aage).
4. Compliance Lint green hone par checkbox tick karo aur **"YouTube par Schedule karo"** dabao.
5. Schedule hone ke baad aap computer band kar sakte ho — YouTube khud `publishAt` time par video public kar dega.
