# ✦ ReflectConnect — Q&A WhatsApp Survey

A premium, modern, responsive Question & Answer web app that sends all responses directly to WhatsApp. No backend, no server, no database required.

---

## 📁 Folder Structure

```
qa-whatsapp-form/
├── index.html    ← Main HTML file (open this in a browser)
├── style.css     ← All styling (blue theme, animations, responsive)
├── script.js     ← Validation, form logic, WhatsApp redirect
└── README.md     ← This file
```

---

## ▶ How to Use

1. **Open `script.js`** in any text editor.
2. Find this line near the top (line 13):
   ```js
   const WHATSAPP_NUMBER = "2348012345678";
   ```
3. **Replace `"2348012345678"`** with your own WhatsApp number in full international format:
   - No spaces, no dashes, no `+` sign.
   - Examples:
     - Nigeria: `+234 801 234 5678` → `"2348012345678"`
     - UK: `+44 7911 123456` → `"447911123456"`
     - USA: `+1 555 123 4567` → `"15551234567"`

4. **Save `script.js`** and open `index.html` in your browser. That's it!

---

## 🌐 Hosting (Optional)

To share the survey online, upload all three files to any free host:
- **GitHub Pages** — free and simple
- **Netlify** — drag-and-drop deployment at netlify.com
- **Vercel** — vercel.com
- **Firebase Hosting**

All three files (`index.html`, `style.css`, `script.js`) must be in the same folder.

---

## 📱 WhatsApp Redirect Flow

1. User fills the form across 4 steps.
2. On submit, all responses are formatted into a clean message.
3. A success overlay appears with a 3-second countdown.
4. WhatsApp opens automatically with the pre-filled message.
5. The user just taps **Send** in WhatsApp.

---

## 🛡 Privacy Notes

- **No data is stored anywhere.** Nothing is sent to any server.
- All data lives only in the browser until WhatsApp opens.
- The form resets after each successful submission.

---

## 🎨 Customisation Tips

| What to change | Where |
|---|---|
| WhatsApp phone number | `script.js` line 13 |
| App title / subtitle | `index.html` hero section |
| Form questions | `index.html` fieldsets |
| Colors | `style.css` `:root` CSS variables |
| Number of steps | `index.html` fieldsets + `script.js` `TOTAL_STEPS` |
| Message format | `script.js` `buildWhatsAppMessage()` function |

---

## ✅ Browser Support

Works in all modern browsers: Chrome, Firefox, Safari, Edge, and mobile browsers.

---

*Built with pure HTML, CSS & JavaScript — no frameworks, no dependencies.*
# questa
