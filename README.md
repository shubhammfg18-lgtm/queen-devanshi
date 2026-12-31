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
+ **👑 Shastra Bhandar** — neeche-left gold button se khulta hai: 3D gift box → 6 weapons, ek ke baad ek!

## 3D & Visuals ✨
- Inline **WebGL 3D engine** (zero external libraries): 3D depth-parallax starfield + rotating **3D Royal Crown 👑** with gold/fresnel shading, jo music ke saath react karta hai (`AnalyserNode`)
- Wajah flip-cards par **3D pointer tilt** (pointer: fine + reduced-motion aware)
- Open Graph share card + gold "D" favicon

## Music 🎧
- 16-bar lyrical composition: warm pad, harp arpeggio, celesta melody, soft flute counter-melody, halka groove, stereo reverb + ping-pong delay
- **Auto / Din ☀️ / Raat 🌙** mood switch aur volume slider (bottom-right ⚙ button), dono settings browser me save hote hain
- Har tap, card flip, quiz aur firework ke saath custom sound effects

— banaya gaya, sirf Devanshi ke liye

## 👑 Shastra Bhandar (naya ✨)
- Website ke **neeche-left gold "🎁 Shastra Bhandar" button** se fullscreen experience khulta hai
- **Themed queen image 👑** — website ke purple-gold theme wali queen-throne image (`queen-theme.jpg`) hero me upar golden arch-frame portrait me aur Shastra Bhandar finale ke background me
- **3D rotating gift box** (CSS 3D + golden ribbon + 🎀) — "Box Kholo" dabane par lid udti hai, light-burst, shockwave, screen-shake aur particle blast 💥
- Ek ke baad ek **11 shastra**, har reveal par short mazaak line (bilkul doston wale tone me), weapon par golden crown 👑 + pink "D" badge:
  1. **AK-47 🔥** — "Pehla hi itna shor, aage socho" — Devanshi Rani ek baar shuru ho jaye toh AK-47 bhi break maang le 🤣
  2. **BrahMos** — "Itna tez, rasta bhool gaya" 🚀
  3. **Agni-5** — "Aag se zyada garam mood" 🌶️
  4. **Akash** — "Upar se sab bounce back" ☔
  5. **Rafale** — "Jet bhi line me ruk gaya" ✈️
  6. **S-400** — "Door se hi no entry" 🚫
  7. **Pinaka** — "12 dhamake ek saath" 💥
  8. **Tejas** — "Chhota pack, bada scene" ✨
  9. **Arjun Tank** — "Tank bhi side ho gaya" 🫡
  10. **Nag Missile** — "Ek nazar, seedha lock" 👁️
  11. **👑 Devanshi Rani Astra** — "Sabse khatarnak wala hmmm" 😱 (sunglasses wali pink secret missile, aakhri box me!)
- Har box ka title/hint bhi short funny badalta hai 😂
- **Grand Finale 👑** — Devanshi Rani, saare 11 shastra grid me, confetti + fireworks 🎆, phir se khelne ka button
- Saath me cosmic starfield particles, synth SFX (🔇 mute), 11 progress dots, ESC/X se band
- Theme: Devanshi Rani Bharat ko **Akhand Bharat** banayengi — isliye ye shastra unhi ko mil rahe hain 🇮🇳 (poori tarah majak/fun ke liye 😄)
