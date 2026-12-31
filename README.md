# Queen Devanshi 👑 — New Year 2027 Surprise

Ek single-file website: **13 chapters + ek secret** 🖤
Sab kuch ek hi `index.html` me hai (HTML + CSS + JS + photos + music engine inline) — koi build, install ya external asset nahi chahiye.

**Live:** https://shubhammfg18-lgtm.github.io/queen-devanshi/

## Package me kya hai
- `index.html` — poori website (offline bhi chalati hai)
- `og-cover.jpg` — WhatsApp / social share preview cover
- `.github/workflows/deploy.yml` — GitHub Pages auto-deploy workflow
- `.nojekyll` — Jekyll processing off rakhne ke liye
- `README.md` — ye file

## Local pe dekhna
Bas `index.html` ko kisi bhi browser me double-click karo — chal jaayega.
Music start karne ke liye lifafa kholo / tap karo (browser autoplay policy ke liye zaroori hai).

## Apne GitHub par live karna
1. Naya **Public** repo banao (jaise `queen-devanshi`) aur is package ki saari files (dotfiles including `.github/` aur `.nojekyll`) `main` branch par push karo.
2. Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. **Actions** tab → *Deploy to GitHub Pages* → **Run workflow** (ya koi bhi push auto-deploy karega).
4. Live URL: `https://<tumhara-username>.github.io/queen-devanshi/`

## Andar kya hai
01 Jashn · 02 Kahani · 03 Wajah (6 flip-cards) · 04 Wish · 05 Lifafe · 06 Pyaar · 07 Yaadein
· 08 Touhou (Queen Devanshi 👑) · 09 Quiz (12 sawaal) · 10 Chitthi · 11 Tohfa (WhatsApp)
· 12 Aasmaan (Firework Show 🎆) · 13 2028 ka Lifafa (Time Capsule 💌) · 🖤 secret

## 3D & Visuals ✨
- Inline **WebGL 3D engine** (zero external libraries): 3D depth-parallax starfield + rotating **3D Royal Crown 👑** with gold/fresnel shading, jo music ke saath react karta hai (`AnalyserNode`)
- Wajah flip-cards par **3D pointer tilt** (pointer: fine + reduced-motion aware)
- Open Graph share card + gold "D" favicon

## Music 🎧
- 16-bar lyrical composition: warm pad, harp arpeggio, celesta melody, soft flute counter-melody, halka groove, stereo reverb + ping-pong delay
- **Auto / Din ☀️ / Raat 🌙** mood switch aur volume slider (bottom-right ⚙ button), dono settings browser me save hote hain
- Har tap, card flip, quiz aur firework ke saath custom sound effects

— banaya gaya, sirf Devanshi ke liye
