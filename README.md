# Pharmacy Encourager

A Chrome extension that pops up every 15 minutes with a photo and an encouraging message. Built for someone grinding through pharmacy school who deserves a reminder that people are cheering for them.

![A small card appears in the top-right corner of the browser with a photo and a message]

---

## What it does

- Shows a popup in the top-right corner of whatever tab is open
- Fires every 15 minutes automatically
- Picks a random photo and message each time
- Auto-dismisses after 8 seconds (or click ✕ to close early)
- Has a beige floral card design with a progress bar

---

## Setup

### 1. Clone the repo

```bash
git clone https://github.com/Parker-Story/HypeMachine.git
cd HypeMachine/pharmacy-encourager
```

### 2. Add your photos

Create an `images/` folder inside `pharmacy-encourager/` and drop in your photos:

```
pharmacy-encourager/
  images/
    photo.jpg
    photo2.jpg
    photo3.jpg
    ...
```

Any common image format works (jpg, jpeg, png). You can add as many as you want.

### 3. Set up your personal data

Copy the example file:

```bash
cp data.example.js data.js
```

Then open `data.js` and customize:

- **MESSAGES** — add as many encouraging messages as you want, one per line
- **PHOTOS** — list the filenames of the photos you added, matching the exact filename and extension

```js
const MESSAGES = [
  "You're doing amazing!",
  "So proud of you every single day.",
  // add more...
];

const PHOTOS = [
  "images/photo.jpg",
  "images/photo2.jpg",
  // add more...
];
```

> `data.js` and the `images/` folder are gitignored — your personal content stays local and will never be committed.

### 4. Load the extension in Chrome

1. Open Chrome and go to `chrome://extensions`
2. Enable **Developer mode** (toggle in the top right)
3. Click **Load unpacked**
4. Select the `pharmacy-encourager` folder

The extension is now running. You'll see it in your toolbar.

### 5. Test it

Click the extension icon in your toolbar and hit **"Get Some Love Button!"** to trigger the popup immediately without waiting 15 minutes.

---

## Customization

| What | Where |
|------|-------|
| Messages | `data.js` → `MESSAGES` array |
| Photos | `images/` folder + `data.js` → `PHOTOS` array |
| Popup interval | `background.js` → `INTERVAL_MINUTES` |
| Dismiss time | `content.js` → `DISMISS_MS` |
| Styling | `content.css` |

After any change, go to `chrome://extensions` and click the **refresh icon** on the extension card.

---

## Installing on another computer

1. Copy the entire `pharmacy-encourager/` folder to the new machine
2. Add your `images/` folder and `data.js` (these aren't in the repo)
3. Load it unpacked in Chrome the same way as above

Chrome may occasionally show a banner saying *"You're using an extension in developer mode"* — that's normal for unpublished extensions and can be dismissed.
