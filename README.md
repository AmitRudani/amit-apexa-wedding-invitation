# Royal Hindu Indian Wedding Invitation Website

A luxury, interactive Hindu Indian wedding invitation website designed to replicate the visual aesthetic, typography hierarchy, proportions, and stationery feel of an authentic handcrafted navy-and-gold royal wedding invitation folio.

Features:
- **Interactive 3D Physical Opening Experience**: Gatefold folio doors with realistic perspective, antique gold foil borders, central "K N" monogram wax seal, realistic paper unfolding sound (Web Audio API), and floating gold dust / rose petals.
- **Reference-Accurate Design**: 1:1 reproduction of the reference wedding invitation featuring Mughal scalloped arch, gold Om symbol (ॐ), Ganesh mantra, two-column parents layout, antique gold serif typography, illustrated bridal couple scene, and triple-column event bar.
- **Multi-Language Support (English & Gujarati)**: Real-time dynamic language toggle (`EN | ગુજરાતી`) in the top navigation bar with proper Unicode Gujarati typography (`Noto Serif Gujarati`), smooth state transitions, and persistent storage in `localStorage`.
- **Single Source of Truth**: All wedding content (couple names, parents, mantras, events, dates, venues, story milestones, RSVP labels, gallery captions) is maintained in ONE central file: `src/data/weddingContent.json`. No hardcoded strings in components.
- **Full Interactive Suite**:
  - **Hero Invitation**: Exact digital replica of the printed card.
  - **Live Countdown Timer**: Days, hours, minutes, seconds to the auspicious Muhurat.
  - **Our Story**: Royal timeline with gold line flourishes.
  - **Wedding Events**: 5 miniature stationery cards (Haldi, Mehendi, Sangeet, Wedding, Reception) with Google Calendar & `.ics` integration.
  - **Venue & Hospitality**: The Grand Taj, Jaipur with interactive directions and airport transit details.
  - **Editorial Photo Gallery**: Sharp printed photography layout with category filters and full-screen lightbox modal.
  - **Stationery RSVP Form**: Antique stationery card with guest count, meal preferences (Pure Veg, Jain, Swaminarayan), attendance status, and wax-seal confirmation.
  - **Traditional Blessings**: Culturally respectful gifts note.
  - **Ambient Soundscape**: Synthesized Indian classical Tanpura drone and Raag Yaman temple chimes via Web Audio API.

---

## 📖 How to Customize the Wedding Invitation

To customize the wedding invitation for another couple, dates, or venue, **you only need to edit one single file**:

### 📍 File: `src/data/weddingContent.json`

You **do NOT need to touch any React code or components**. Simply update the fields in `src/data/weddingContent.json`:

```json
{
  "meta": {
    "weddingDateISO": "2025-05-25T18:16:00+05:30",
    "coupleInitials": "K N"
  },
  "en": {
    "couple": {
      "bride": "KAJAL",
      "groom": "NITESH"
    },
    "parents": {
      "brideFather": "MR. RAJESH SHARMA",
      "brideMother": "MRS. SUNITA SHARMA",
      "groomFather": "MR. SURESH AGARWAL",
      "groomMother": "MRS. POONAM AGARWAL"
    },
    "eventDetails": {
      "day": "SUNDAY",
      "date": "25",
      "monthYear": "MAY, 2025",
      "muhurat": "MUHURAT",
      "time": "06:16 PM",
      "timeSuffix": "ONWARDS",
      "venue": "THE GRAND TAJ",
      "location": "JAIPUR, RAJASTHAN"
    }
  },
  "gu": {
    "couple": {
      "bride": "કાજલ",
      "groom": "નિતેશ"
    }
  }
}
```

---

## 🚀 How to Host on Vercel

This project is pre-configured and ready for zero-config deployment on Vercel.

### Method 1: Deploy via GitHub (Recommended)
1. Push this project to your GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial royal wedding invitation commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Vercel will automatically detect **Vite**:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**. Your luxury wedding invitation website will be live worldwide in seconds!

### Method 2: Deploy via Vercel CLI
1. Install Vercel CLI globally (if not already installed):
   ```bash
   npm install -g vercel
   ```
2. In the project root directory, run:
   ```bash
   vercel
   ```
3. Follow the interactive prompts, accept defaults, and deploy to production:
   ```bash
   vercel --prod
   ```

---

## 🛠 Local Development

To run the project locally on your machine:

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open your browser at `http://localhost:3000`.

---

## 📱 Mobile & Tablet Optimization
This website is crafted mobile-first:
- Tap-to-open gesture smoothly supported on iOS and Android.
- Touch-friendly navigation drawer.
- High-contrast accessible typography.
- Offline-resilient Web Audio synthesizer (no broken MP3 loading errors).
