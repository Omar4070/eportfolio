# Omar Ben Tkhayat — ePortfolio

A simple website: plain HTML, CSS and a little JavaScript. No installation and no build step.
**All your text lives in one file, `content.js`.** You never need to edit the HTML pages.

```
eportfolio/
├── index.html            Home page (photo, name, "View CV" and "Contact" buttons)
├── content.js            ← THE ONLY FILE YOU EDIT: all text, events, testimonials, links
├── pages/                The 20 sub-pages (filled in automatically from content.js)
├── css/style.css         Design
├── js/app.js             Builds the menu, cards and footer from content.js
├── assets/
│   ├── images/           Your photo and event photos
│   ├── certificates/     Certificates and attestations (as .jpg images)
│   ├── cv/               Your CV (PDF) + a picture of page 1 for phones
│   └── video/            Your video resume, if you don't use YouTube
├── 404.html              "Page not found" page for GitHub Pages
└── README.md             This guide
```

---

## A. Add or edit an event (or any entry)

1. Open `content.js` in a text editor. **VS Code** is best (it colours the text and shows mistakes in red), but Notepad works too.
2. Find the section you want (use **Ctrl + F**). The names in `content.js` match the menu:

   | Menu page | Name in `content.js` | Minimum |
   |---|---|---|
   | Career Development → Job Fair | `jobFair` | 1 |
   | Career Development → Conferences & Seminars | `conferences` | 6 |
   | Career Development → Inspirational Talks | `inspirationalTalks` | 3 |
   | Career Development → Community Engagement Events | `communityEngagement` | 3 |
   | Career Development → Workshops | `workshops` | 3 |
   | Accomplishments → Extracurricular Activities | `extracurricular` | – |
   | Accomplishments → Professional Certificates | `certificates` | – |
   | Accomplishments → Rewards | `rewards` | – |
   | Accomplishments → Competitions | `competitions` | – |
   | Testimonials → Professors / Employers | `testimonialsProfessors` / `testimonialsEmployers` | – |
   | Academic Journey → Internships | `internships` | – |
   | Academic Journey → Projects | `projects` (with a `category`) | – |
   | Academic Journey → Interesting Courses | `courses` | – |
   | Academic Journey → Company Visits | `companyVisits` | – |
   | About → Biography | `biography` | – |
   | CV → CV / Video Resume | `cv` / `videoResume` | – |

3. **Copy an existing entry**: everything from its `{` to its `},` (including the comma). Paste it just below, then change the text:

   ```js
   {
     title: "SMU Career Fair 2027",
     date: "2027-03-10",
     organizer: "SMU Career Center",
     location: "SMU campus, Tunis",
     image: "assets/images/2027-03-10-smu-career-fair.jpg",
     imageAlt: "Me talking with a recruiter at the Vermeg stand",
     learned: "Two or three sentences about what you learned.",
   },
   ```

4. Save the file and refresh the page in your browser (**Ctrl + F5**).

**Good to know**
- **Dates** are written `"2026-11-12"` (a day), `"2026-11"` (a month) or `"2026"` (a year). For a period, add `endDate: "2026-08-29"`, or `endDate: "present"` for something that is still going on. The site writes the date out nicely ("12 November 2026") and **puts the newest entry first** automatically.
- **Optional extras on a card:** `tags: ["Python", "AWS"]` adds small skill labels, `link: { label: "Verify on Coursera", url: "https://…" }` adds a link, and `role: "Attended"` shows a green flag on the card and on the home page highlights. Every event in the portfolio is marked `"Attended"`, or `"Attended · organizing team"` for the IEEE chapter events you helped organize. Do the same for each new event; competitions use `"Participant"`.
- **More than one picture on a card:** add `gallery: [{ image: "assets/images/x.jpg", alt: "What the photo shows" }]`. The card shows a small "2" badge, and the extra pictures open in the image viewer with arrows.
- **How a picture fits its frame:** the site shows tall documents, posters and very wide screenshots whole, and crops ordinary photos to fill the card. To choose yourself, add `fit: "contain"` (always show the whole picture) or `fit: "cover"` (always fill the frame).
- **Projects** need a `category`, one of: `"Course"`, `"EOF"`, `"SDBB"`, `"Business Game"`, `"Consultancy"`.
- **Testimonials** use `quote`, `name`, `role`, `organization` and an optional `photo`. Only use the person's real words, with their permission.
- **Empty fields:** if you leave something as `""` the site shows a dashed `[Add …]` box, so you can see what is missing. Once a section has its minimum number of entries, the placeholder boxes disappear by themselves.
- **Hide all placeholders** (for a clean version): set `showPlaceholders: false` at the top of `content.js`.
- **Home page:** the photos that take turns beside your badge are listed in `home.heroPhotos` (3–4 is ideal). Each needs an `image`, a `caption` and an `alt` description, plus an optional `link` and an optional `video`, a short muted `.mp4` loop under about 2 MB in `assets/video/` with the photo as its still frame. They change every 3 seconds through a short "signal glitch" (red and cyan split, a few slipped lines), which never plays for visitors who asked for reduced motion; the Pause button under the screen stops it. The "What's inside" receipt counts your entries by itself, and the sign-off on the footer postcard is `home.signoff` and `home.message`.
- **Animations:** titles rise, photos open, cards arrive as you scroll, and the underline slides between tabs when you change page. To get a completely still site, set `animations: false` at the top of `content.js`. Visitors whose computer is set to "reduce motion" always get the still version automatically. The page-to-page slide only works once the site is online or served by Live Server, not when you double-click `index.html`.
- **Background animation:** a green "code rain" of letters, numbers and symbols falls behind the pages, like in hacker films. A blurred far layer sits behind a sharp near layer, and the rain is a little dimmer down the middle where you read. Visitors can switch it off with the button at the bottom of every page, and it never runs for people whose computer asks for reduced motion. To remove it completely, set `backgroundCode: false` at the top of `content.js`.
- **Theme:** the site is styled as a dark terminal. JetBrains Mono is used for headings and interface, and Hanken Grotesk for reading text.
- **Section colours:** each menu section has its own terminal colour: About is blue, CV magenta, Career Development orange, Accomplishments yellow, Testimonials cyan and Academic Journey coral. They are set at the top of `css/style.css` (`--chapter-about-deep` and the lines after it). Change one there and it updates everywhere: the prompts, the tabs, the menus, the folder tree and the portfolio map.
- **Change the action colour** (buttons, links, the cursor): set `accentColor` at the top of `content.js` (for example `"#0F766E"` for teal). Choose a dark colour, because white text has to stay readable on it.
- Text goes between `"double quotes"`. If your text itself contains a double quote, write it as `\"`. Apostrophes (`I'm`) are fine.

**If the page shows "The content file could not be read"**, there is a typo in `content.js`. The message tells you the line number. It is almost always a **missing comma** after a `}` or after a line, or a missing closing `"`.

---

## B. Add photos and certificates

1. **Put the file in the right folder:**
   - event, visit, project and internship photos → `assets/images/`
   - certificates and attestations → `assets/certificates/`
   - CV → `assets/cv/`
2. **Name it like this:** `YYYY-MM-DD-short-description.jpg`. Use lowercase letters, hyphens instead of spaces, and no accents:
   - ✅ `2027-03-10-smu-career-fair.jpg`
   - ✅ `2026-12-ccna-certificate.jpg`
   - ❌ `Photo Career Fair (1).JPG`, because of the spaces, brackets and capital letters
   > On the internet, file names are **case-sensitive**: `Photo.JPG` and `photo.jpg` count as different files. Keep everything lowercase to avoid broken images.
3. **Keep images light:** about 1200 px wide and under 500 KB. In Windows, open the photo in the **Photos** app → **⋯** → **Resize image** → pick a smaller size.
4. **A certificate that is a PDF:** open the PDF, press **Win + Shift + S**, select the certificate, then paste it in Paint and save it as a `.jpg`. Do the same for a certificate that is only on a website.
5. **Write the path in `content.js`:** `image: "assets/images/2027-03-10-smu-career-fair.jpg"`.
6. **Describe the picture** in `imageAlt` (for blind visitors and for accessibility marks), for example `"Me presenting our prototype to the jury"`.
7. **Hide personal numbers** (national ID, passport, member numbers) before you publish a document. The BIAT and Cloudd attestations and the baccalaureate diploma already have their ID details covered.

**Profile photo:** replace `assets/images/profile.jpg`, keeping the same name.
**CV:** replace `assets/cv/cv-omar-ben-tkhayat.pdf` (English only), keeping the same name. If page 1 changes, also update `cv-omar-ben-tkhayat-preview.jpg` (a picture of page 1). Phones show that picture, because they can't display a PDF inside a page. Then change `cv.updated` in `content.js`.
**Video resume:** upload it to YouTube as **Unlisted** and paste the link in `content.js` → `videoResume.youtube`. Alternatively, put an `.mp4` under 50 MB in `assets/video/` and write its path in `videoResume.file`.

---

## C. Preview the site on your computer

**Simplest:** double-click `index.html`. It opens in your browser. After each change to `content.js`, save and press **Ctrl + F5**.

**Better (needed to test a YouTube video):** use VS Code with the free **Live Server** extension:
1. In VS Code: **File → Open Folder…** → choose the `eportfolio` folder.
2. **Extensions** (Ctrl + Shift + X) → search **Live Server** → **Install**.
3. Right-click `index.html` → **Open with Live Server**. The page refreshes by itself every time you save.

Check it at phone size too: in Chrome press **F12**, then **Ctrl + Shift + M**, and pick "iPhone SE" (375 px) or "iPad Mini" (768 px).

---

## D. Publish it for free on GitHub Pages (and get the link for Moodle)

1. Go to **github.com** and sign in (or create a free account).
2. Click **+** (top right) → **New repository**.
   - Repository name: `eportfolio`
   - Choose **Public** (required for free GitHub Pages)
   - Click **Create repository**.
3. On the new page, click **uploading an existing file**.
4. Open the `eportfolio` folder on your computer, select **everything inside it** (Ctrl + A), and drag it into the browser window.
   Drag the folder's *contents*, not the folder itself, so that `index.html` ends up at the top level of the repository.
   > Windows hides files that start with a dot, such as `.nojekyll`. That is fine: the site works without it.
5. Wait for all files to upload, then click **Commit changes**.
6. Open **Settings** → **Pages** (left menu).
   - Source: **Deploy from a branch**
   - Branch: **main**, folder **/ (root)** → **Save**.
7. Wait 1–2 minutes and refresh. GitHub shows **"Your site is live at …"**. The address looks like:
   **`https://<your-username>.github.io/eportfolio/`**
   (if your GitHub username is `Omar4070`, it will be `https://omar4070.github.io/eportfolio/`).
8. Open the link, click through a few pages to check them, then **paste the link on Moodle**.

**To update the site later:** in your repository, click **Add file → Upload files**, drag in the files you changed (for example `content.js` and new photos, dragged into the right folder), then click **Commit changes**. Files with the same name are replaced. The live site updates within 1–2 minutes (press Ctrl + F5 to see the new version).
*Tip:* the free **GitHub Desktop** app makes this easier. Edit files on your computer, then click **Commit** and **Push**.

**Privacy:** everything you publish is public. Your CV PDF includes your phone number. If you'd rather not share it, remove it from the CV before uploading.

---

## Status checklist (1 December 2026)

✅ = filled · ⚠️ = placeholder or incomplete

| Page | Status | What's there / missing |
|---|---|---|
| About → Biography | ✅ | Draft written from your CV and reports. Reread it and change anything that doesn't sound like you |
| About → LinkedIn | ✅ | |
| About → Email | ✅ | |
| CV → CV | ✅ | English CV (updated December 2026) shown on the page, with a download button |
| CV → Video Resume | ⚠️ | No video yet |
| Career → Job Fair (min 1) | ⚠️ | 0 of 1 |
| Career → Conferences & Seminars (min 6) | ⚠️ | 3 of 6 |
| Career → Inspirational Talks (min 3) | ⚠️ | 1 of 3 |
| Career → Community Engagement Events (min 3) | ✅ | 3 of 3 |
| Career → Workshops (min 3) | ✅ | 5 of 3 |
| Accomplishments → Extracurricular Activities | ✅ | 7 entries, including the IEEE board (website and election photos), the chapter board app (4 screenshots, link to the live app) and the 4 IEEE society certificates. Every entry has a picture and a reflection. Piano & guitar uses a free (CC0) stock photo. Reread the drafted reflections for Radio Libertad, Interact, martial arts and piano & guitar |
| Accomplishments → Professional Certificates | ✅ | 5 certificates |
| Accomplishments → Rewards | ✅ | 3 entries, all with a picture: elected to the IEEE board, ESILV exchange (campus photo), baccalaureate with honours (scanned diploma, ID details hidden) |
| Accomplishments → Competitions | ✅ | 3 entries: TSYP14 NEXUS challenge (logo and team photo), CR4CKOUT 3.0 CTF and IEEEXtreme 20.0 (photos). Check the CR4CKOUT date (set to November 2026), and add rankings and whether the NEXUS team reached the final |
| Testimonials → Professors | ✅ | 1 testimonial, from Mrs Chiraz Hamza (high-school English teacher, 2023 letter). Add one from a MedTech professor |
| Testimonials → Employers | ⚠️ | Empty |
| Academic Journey → Internships | ✅ | 3 internships, all with a picture. BIAT shows its scanned attestation, and the Cloudd attestation is the second picture on that card (ID numbers hidden) |
| Academic Journey → Projects | ⚠️ | 4 course projects with photos (SmartTrash Bin, Wake Up, Auto Brightness, TrackMove). All dated. EOF, SDBB, Business Game and Consultancy are empty |
| Academic Journey → Interesting Courses | ✅ | 4 courses |
| Academic Journey → Company Visits | ✅ | 1 visit (Safran) |
