# BANGLA TV WORLD — GitHub + JSON + M3U

এই সংস্করণে চ্যানেলের কেন্দ্রীয় তালিকা `channels.json` থেকে লোড হয়। M3U playlist `playlists/` ফোল্ডারে যোগ করলে GitHub Actions স্বয়ংক্রিয়ভাবে `channels.json` তৈরি করে এবং GitHub Pages-এ সাইট deploy করে। কোনো GitHub token ওয়েবসাইটের JavaScript-এ রাখা হয় না।

## ১) Repository-তে ফাইল যোগ

আপনার Repository: `https://github.com/POREMOL/bangla-tv-world`

ZIP-এর ফাইলগুলো Repository-এর root-এ একই folder structure-এ upload/commit করুন:

- `index.html` (পুরোনোটি replace)
- `sw.js` (পুরোনোটি replace)
- `channels.json` (নতুন)
- `.github/workflows/build-playlists.yml` (নতুন; hidden `.github` folder তৈরি করুন)
- `scripts/build_playlists.py` (নতুন)
- `playlists/README.txt` (নতুন)

আগের `manifest.webmanifest`, `icon-192.png`, `icon-512.png` ফাইল থাকলে সেগুলো রেখে দিন। এই ZIP-এ সেগুলো replace করা হয়নি।

## ২) GitHub Pages ও Actions সেটিং

1. GitHub Repository খুলুন → **Settings → Pages**।
2. **Build and deployment → Source** থেকে **GitHub Actions** নির্বাচন করুন।
3. Repository → **Settings → Actions → General → Workflow permissions**-এ **Read and write permissions** দিন এবং Save করুন।
4. **Actions** tab-এ workflow চালানোর অনুমতি/প্রথম run চাইলে Allow করুন।
5. ZIP-এর ফাইলগুলো `main` branch-এ commit করুন (আপনার default branch অন্য নাম হলে সেই branch ব্যবহার করুন)।

## ৩) M3U দিয়ে চ্যানেল প্রকাশ

1. ওয়েবসাইটে Admin → PIN `1234` দিয়ে প্রবেশ করুন (প্রকাশের আগে index.html-এ `ADMIN_PIN` বদলান)।
2. M3U/M3U8 ফাইল নির্বাচন করুন → **GitHub-এ আপলোডের জন্য M3U তৈরি করুন** চাপুন।
3. ডাউনলোড হওয়া `bangla-tv-world.m3u` ফাইলটি GitHub Repository-এর `playlists/` ফোল্ডারে আপলোড করে Commit করুন।
4. Repository → Actions-এ **Build channel catalogue and deploy site** workflow দেখুন। সফল হলে `channels.json` তৈরি/আপডেট হবে এবং Pages deploy হবে।
5. কয়েক মিনিট পর সাইট refresh করুন। সব ডিভাইস একই `channels.json` থেকে চ্যানেল দেখবে।

বিভাগ নির্ধারণে M3U-এর `group-title` ব্যবহার হয়। সমর্থিত বিভাগ: বাংলাদেশ, আন্তর্জাতিক, সংবাদ, খেলাধুলা, বিনোদন, শিক্ষা, ইসলামিক, অন্যান্য। অন্য group-title হলে `অন্যান্য` হিসেবে রাখা হবে।

## ৪) গুরুত্বপূর্ণ সীমাবদ্ধতা ও নিরাপত্তা

- GitHub Pages static hosting; ওয়েবসাইট থেকে সরাসরি GitHub-এ নিরাপদে লিখতে token লাগে। তাই token browser-এ রাখা হয়নি। Playlist file GitHub-এ commit করাই এই বিনামূল্যের নিরাপদ workflow।
- Admin PIN front-end-এর সাধারণ UI lock মাত্র; এটি প্রকৃত authentication নয়। Repository-তে write access আছে এমন GitHub account-ই প্রকাশ করতে পারবে।
- M3U playlist-এর প্রতিটি stream ও logo URL অবশ্যই HTTP/HTTPS হতে হবে। কেবল নিজের বা অনুমোদিত stream ব্যবহার করুন।
- HLS.js দিয়ে `.m3u8` চালানো হয়; Safari-তে native HLS ব্যবহার হয়। CORS, DRM, referer/token expiry, codec বা provider restriction থাকলে stream চলবে না।
- পুরোনো localStorage channel list আর কেন্দ্রীয় তালিকার উৎস নয়। প্রিয় চ্যানেল ও থিম শুধু নিজ ডিভাইসে থাকবে।
- `channels.json` cache bypass করা হয়েছে; Service Worker shell cache version `btw-shell-v2` করা হয়েছে।

## ৫) সাধারণ সমস্যা

- Actions workflow দেখা না গেলে Settings → Actions-এ workflow permissions পরীক্ষা করুন।
- Pages deploy ব্যর্থ হলে Settings → Pages-এ Source = GitHub Actions নিশ্চিত করুন।
- নতুন তালিকা না এলে Actions-এর শেষ run সফল কি না দেখুন; তারপর browser refresh করুন।
- `.m3u8` ভিডিও না চললে stream URL-টি অনুমোদিত এবং ব্রাউজার থেকে CORS-সহ playable কি না পরীক্ষা করুন।
