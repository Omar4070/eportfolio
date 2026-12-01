/* ============================================================================
   CONTENT.JS — ALL THE TEXT OF YOUR PORTFOLIO LIVES HERE
   ----------------------------------------------------------------------------
   This is the only file you need to edit. The pages read everything from it.

   Quick rules (see README.md for step-by-step help):
   • Text goes between "double quotes". If your text contains a double quote,
     write it as \"  — apostrophes (') are fine as they are.
   • Every entry { ... } is followed by a comma, except it doesn't matter for
     the very last one. When in doubt, add the comma.
   • Dates: "2026-11-12" (day), "2026-11" (month) or "2026" (year).
     For a period, add  endDate: "2026-08-29".
   • Images: put the file in assets/images or assets/certificates and write
     its path, e.g. "assets/images/2026-11-12-safran-visit.jpg".
   • Leave a field as "" (empty) and the site shows a visible [placeholder].
   • Events are sorted automatically, newest first.
   ========================================================================= */

window.PORTFOLIO = {

  /* --------------------------------------------------------------------------
     SETTINGS
     ------------------------------------------------------------------------ */
  settings: {
    // The action colour: buttons, links, the cursor and the current page.
    // The site is dark, so pick a bright colour; button text on it is near-black.
    // e.g. "#3FB950" (terminal green), "#39C5CF" (cyan), "#E3B341" (amber).
    // (Each menu section's own colour is set in css/style.css, "--chapter-...".)
    accentColor: "#3FB950",

    // true  = show the dashed [Add …] cards for missing content (while editing)
    // false = hide them (e.g. for a clean version before you submit)
    showPlaceholders: true,

    // true  = gentle animations (titles rising, photos opening, cards arriving as you scroll)
    // false = a completely still site. Visitors whose computer asks for "reduced motion"
    //         always get the still version automatically.
    animations: true,

    // true  = faint "code rain" drifting in the background (visitors can switch it off
    //         in the footer; it never runs for visitors who ask for reduced motion)
    // false = no background animation
    backgroundCode: true,
  },

  /* --------------------------------------------------------------------------
     PROFILE — used on the home page, in the menu and in the footer
     ------------------------------------------------------------------------ */
  profile: {
    name: "Omar Ben Tkhayat",
    title: "Aspiring Cybersecurity Engineer",
    tagline: "Building reliable, secure systems, from embedded hardware to the cloud.",
    program: "Computer Systems Engineering",
    year: "Senior (final-year) student",
    school: "MedTech — Mediterranean Institute of Technology",
    schoolShort: "MedTech, SMU",                 // short version for the home page and footer
    university: "South Mediterranean University (SMU)",
    initials: "OBT",                             // shown in the logo square, top left
    location: "Tunis, Tunisia",
    email: "bentkhayatomar1@gmail.com",
    linkedin: "https://www.linkedin.com/in/omar-ben-tkhayat-097756338",
    photo: "assets/images/profile.jpg",
    photoAlt: "Portrait of Omar Ben Tkhayat",
  },

  /* --------------------------------------------------------------------------
     HOME PAGE
     ------------------------------------------------------------------------ */
  home: {
    // Photos that slowly take turns beside your badge on the first screen (3–4 is ideal).
    // link = the page the caption opens. Optional  video: "assets/video/clip.mp4"  plays a short
    // muted loop instead of the photo (keep clips under about 2 MB); the photo is its still frame.
    heroPhotos: [
      { image: "assets/images/2026-11-03-python-workshop.jpg", video: "assets/video/2026-11-03-python-workshop-loop.mp4", alt: "Python workshop: the speaker at the whiteboard and students solving coding challenges", caption: "Python workshop for beginners · November 2026", link: "pages/career-workshops.html" },
      { image: "assets/images/2026-10-ieeextreme-20.jpg", alt: "Omar solving a problem during IEEEXtreme 20.0", caption: "IEEEXtreme 20.0 · 24-hour programming competition", link: "pages/accomplishments-competitions.html" },
      { image: "assets/images/2026-11-12-safran-industrial-visit.jpg", alt: "IEEE chapter members and Safran staff in front of the Safran building", caption: "Industrial visit to Safran Tunisia · November 2026", link: "pages/academic-company-visits.html" },
      { image: "assets/images/2026-09-17-clubs-fair.jpg", alt: "Students at the IEEE Joint Chapter booth during the clubs fair", caption: "Clubs Fair 2026 · IEEE Joint Chapter booth", link: "pages/career-community-engagement.html" },
      { image: "assets/images/2026-10-27-build-sprint.jpg", alt: "Four teammates holding up the balloon-powered cart they built", caption: "Build Sprint team-building workshop · October 2026", link: "pages/career-workshops.html" },
    ],
    receiptTitle: "What's inside",
    receiptNote: "Every entry in this portfolio, counted by section.",
    mapWord: "Portfolio",
    signoff: "Thanks for reading.",
    message: "This portfolio follows my path through MedTech: the internships, projects, events and courses that are shaping me as an engineer. The quickest way to reach me is by email.",
  },

  /* --------------------------------------------------------------------------
     ABOUT → BIOGRAPHY
     ------------------------------------------------------------------------ */
  biography: {
    paragraphs: [
      "I'm Omar Ben Tkhayat, a senior Computer Systems Engineering student at MedTech, the Mediterranean Institute of Technology of South Mediterranean University in Tunis. My goal is to become a cybersecurity engineer: someone who understands systems well enough, from the hardware up to the cloud, to keep them safe.",
      "My engineering path started with embedded systems. In course projects I built a line-follower robot, an IoT smart trash bin and a smart alarm pillow, and I completed short courses in Linux shell scripting, PCB design and systems architecture. During my summer 2026 internship at Cloudd Assessments, I designed and built a read-only cloud cost analysis application in Python and FastAPI, covered by 139 automated tests. Building a tool that can observe a cloud environment without ever being able to change it taught me how much good engineering depends on limiting access and earning trust — ideas at the heart of security.",
      "Outside class, I'm a board member and the webmaster of the IEEE SMU Student Branch Joint Chapter (Industry Applications, Industrial Electronics and Power & Energy societies). Since September 2026 I have been part of the organizing team of every chapter event, from hands-on workshops to an industrial visit to Safran Tunisia, and I manage the chapter's website and digital communications. In January 2027 I will start an exchange semester at ESILV, the École Supérieure d'Ingénieurs Léonard-de-Vinci in Paris. I speak Arabic, French, English and German, and I've lived and travelled in France, England, Germany, Belgium, the Netherlands and Japan.",
    ],
    facts: [
      { label: "Program", value: "Computer Systems Engineering, MedTech (Sept 2023 – present)" },
      { label: "Focus", value: "Cybersecurity · Cloud · Embedded systems" },
      { label: "Leadership", value: "Board member & webmaster, IEEE SMU Joint Chapter (since Sept 2026): organizing team of every chapter event" },
      { label: "Next", value: "Exchange semester at ESILV, Paris (Jan – Apr 2027)" },
      { label: "Languages", value: "Arabic (native) · French (C1) · English (B2) · German (intermediate)" },
      { label: "Based in", value: "Tunis, Tunisia" },
    ],
    skills: [
      "C", "Python", "Java (OOP)", "Linux & Bash", "FastAPI", "AWS (Cost Explorer, EC2, CloudWatch)",
      "Docker", "PostgreSQL", "Verilog / FPGA", "Embedded systems & IoT", "Altium (PCB)", "MATLAB System Composer",
    ],
  },

  /* --------------------------------------------------------------------------
     ABOUT → LINKEDIN and EMAIL pages
     ------------------------------------------------------------------------ */
  linkedinPage: {
    intro: "Follow my latest experience, projects and activities, or send me a connection request.",
  },
  emailPage: {
    intro: "The best way to reach me about internships, projects or collaborations. I usually reply within a few days.",
  },

  /* --------------------------------------------------------------------------
     CV → CV and VIDEO RESUME
     ------------------------------------------------------------------------ */
  cv: {
    file: "assets/cv/cv-omar-ben-tkhayat.pdf",                  // shown on the page
    preview: "assets/cv/cv-omar-ben-tkhayat-preview.jpg",       // picture of page 1, shown on phones
    updated: "December 2026",
    downloads: [
      { label: "Download CV (PDF)", file: "assets/cv/cv-omar-ben-tkhayat.pdf" },
    ],
  },

  videoResume: {
    // EITHER paste a YouTube link (upload as "Unlisted"), e.g. "https://youtu.be/AbC123xyz"
    youtube: "",
    // OR put an .mp4 file in assets/video and write its path, e.g. "assets/video/video-resume.mp4"
    file: "",
    intro: "A two-minute introduction: who I am, what I've built and where I'm heading.",
  },

  /* --------------------------------------------------------------------------
     SHORT INTRO SENTENCE AT THE TOP OF EACH PAGE (optional — "" to hide)
     ------------------------------------------------------------------------ */
  pageIntros: {
    jobFair: "Career fairs I attended, where I met recruiters and explored opportunities.",
    conferences: "Conferences and seminars I attended, which widened my view of engineering and research.",
    inspirationalTalks: "Talks I attended, by people whose journeys changed how I think about my own.",
    communityEngagement: "Community events I attended, where I gave time to the student and wider community.",
    workshops: "Hands-on workshops I attended, where I learned by building.",
    extracurricular: "Clubs, volunteering and activities beyond the classroom.",
    certificates: "Courses and certifications I completed alongside my degree.",
    rewards: "Selections and recognitions I received.",
    competitions: "Challenges and hackathons I took part in.",
    professors: "What my teachers and professors say about working with me.",
    employers: "What supervisors and employers say about working with me.",
    internships: "Professional experience in banking, cloud and retail.",
    projects: "Things I designed and built — in courses and beyond.",
    courses: "Courses that shaped how I think as an engineer.",
    companyVisits: "Industrial sites I visited to see engineering in practice.",
  },

  /* ==========================================================================
     CAREER DEVELOPMENT
     Each event:  title, date (endDate), organizer, location, image, imageAlt,
                  learned (2–3 sentences "What I learned"), link (optional),
                  role (shown on the card: "Attended", or "Attended · organizing team"
                        for chapter events you helped organize),
                  gallery (optional: more photos, e.g. [{ image: "assets/images/x.jpg", alt: "…" }]),
                  fit (optional: "contain" shows the whole picture, "cover" always fills the frame)
     ======================================================================== */

  // ---- JOB FAIR (minimum 1) ------------------------------------------------
  jobFair: [
    // Example — copy, paste and fill in:
    // {
    //   title: "SMU Career Fair 2027",
    //   date: "2027-03-10",
    //   organizer: "SMU Career Center",
    //   location: "SMU campus, Tunis",
    //   image: "assets/images/2027-03-smu-career-fair.jpg",
    //   imageAlt: "Me talking with a recruiter at a company stand",
    //   role: "Attended",
    //   learned: "Two or three sentences about what you learned.",
    // },
  ],

  // ---- CONFERENCES & SEMINARS (minimum 6) ----------------------------------
  conferences: [
    {
      title: "Powerverse — IEEE PES Tunisia General Meeting 7.0",
      date: "2026-10-03",
      endDate: "2026-10-04",
      organizer: "IEEE Power & Energy Society, Tunisia Section",
      location: "Tunisia",
      image: "assets/images/2026-10-03-powerverse.jpg",
      imageAlt: "Panel discussion on stage at the Powerverse general meeting",
      role: "Attended",
      learned: "Two days of workshops and panel discussions showed me how the IEEE community in Tunisia connects students with energy professionals. Listening to the panels, I saw how much modern power infrastructure depends on software and data, and why protecting it matters as much as building it.",
    },
    {
      title: "AI in vertical-axis wind turbines",
      date: "2026-01-29",
      organizer: "IEEE SMU Student Branch — Power & Energy Society chapter · Speaker: Dr. Hassen Ouakad (MedTech)",
      location: "Room B-423, South Mediterranean University, Tunis",
      image: "assets/images/2026-01-29-ai-wind-turbines-seminar.jpg",
      imageAlt: "Dr. Hassen Ouakad presenting vertical-axis wind turbines",
      role: "Attended",
      learned: "Dr. Hassen Ouakad showed how artificial intelligence is used to model and control vertical-axis wind turbines. I learned how data-driven models complement classical engineering design, and how the computing tools I study are shaping renewable energy.",
    },
    {
      title: "IEEE Power & Energy Society membership info session",
      date: "2026-04-16",
      organizer: "IEEE SMU Student Branch PES chapter, with the IEEE ESPRIT Student Branch joint chapter · Speaker: Nour Dinari (IEEE Tunisia Section)",
      location: "Online (Google Meet)",
      image: "assets/images/2026-04-16-pes-membership-session-poster.jpg",
      imageAlt: "Poster of the IEEE PES membership info session with speaker Nour Dinari",
      role: "Attended",
      learned: "Nour Dinari, chapter coordinator of the IEEE Tunisia Section, explained what IEEE society membership offers students: technical resources, events, networking and professional growth. It showed me how to use my IEEE membership actively instead of just holding a card.",
    },
  ],

  // ---- INSPIRATIONAL TALKS (minimum 3) -------------------------------------
  inspirationalTalks: [
    {
      title: "Think bigger: how engineers use systems thinking & LCA to go global",
      date: "2026-02-09",
      organizer: "IEEE SMU Student Branch PES chapter · Speakers: Oussema Ben Abdessalam (co-founder & CEO, Carbon Jar), Dorra Dhibi and Farah Essid",
      location: "Online (Google Meet)",
      image: "assets/images/2026-02-09-think-bigger-poster.jpg",
      imageAlt: "Poster of the Think Bigger info session with speaker Oussema Ben Abdessalam",
      role: "Attended",
      learned: "The speakers shared how systems thinking and life cycle assessment strengthened their profiles and opened doors to study and work abroad. My main takeaway: engineers stand out when they understand the whole system around a technical problem, not only the problem itself.",
    },
  ],

  // ---- COMMUNITY ENGAGEMENT EVENTS (minimum 3) -----------------------------
  communityEngagement: [
    {
      title: "Clubs Fair 2026 — IEEE Joint Chapter booth",
      date: "2026-09",
      organizer: "IEEE SMU Student Branch Joint Chapter",
      location: "South Mediterranean University campus, Tunis",
      image: "assets/images/2026-09-17-clubs-fair.jpg",
      imageAlt: "Students at the IEEE Joint Chapter booth during the clubs fair",
      role: "Attended · organizing team",
      learned: "As part of the organizing team, I saw the chapter's booth come together: the three IEEE societies under one roof, a QR code to join the student branch and a touch-screen corner about IEEE. Welcoming students from every program taught me to explain what the chapter does simply and with energy, and to turn short conversations into new members.",
    },
    {
      title: "IEEE SMU Student Branch general assembly & team building",
      date: "2026-09-27",
      organizer: "IEEE SMU Student Branch",
      location: "South Mediterranean University, Tunis",
      image: "assets/images/2026-09-27-general-assembly.jpg",
      imageAlt: "Full hall of students at the IEEE SMU Student Branch general assembly",
      role: "Attended · organizing team",
      learned: "As part of the organizing team, I took part in the student branch's general assembly, where each chapter presented its plans for the year to new and returning members, followed by an afternoon of team building. It showed me how a student organisation sets its goals, welcomes newcomers and how much coordination a single event needs.",
    },
    {
      title: "Clubs Fair, spring semester — Power & Energy Society stand",
      date: "2026-02-03",
      organizer: "IEEE SMU Student Branch PES chapter",
      location: "South Mediterranean University campus, Tunis",
      image: "assets/images/2026-02-03-clubs-fair-stand.jpg",
      imageAlt: "Students posing in the chapter's giant photo frame at the clubs fair",
      role: "Attended",
      learned: "Meeting students at the stand showed me how a student community grows: through conversations, curiosity and an easy way to join. It was an early lesson in networking and in explaining a club's value in a few minutes.",
    },
  ],

  // ---- WORKSHOPS (minimum 3) -----------------------------------------------
  workshops: [
    {
      title: "Fly by code: flight instruments and avionics",
      date: "2026-11-17",
      organizer: "IEEE SMU Student Branch Joint Chapter",
      location: "Room B-002, MedTech, South Mediterranean University",
      image: "assets/images/2026-11-17-fly-by-code-poster.jpg",
      imageAlt: "Poster of the Fly by Code workshop on aircraft flight instruments and avionics",
      role: "Attended · organizing team",
      learned: "As part of the organizing team, I helped bring this hands-on workshop to students: with Arduino microcontrollers and sensors, participants built and simulated a digital flight dashboard, from attitude tracking to proximity alerts. It connected my embedded-systems coursework to real flight data systems, and showed me how to plan a session around hardware that participants wire themselves.",
    },
    {
      title: "Python workshop for beginners",
      date: "2026-11-03",
      organizer: "IEEE SMU Student Branch Joint Chapter · Speaker: Mohamed Amine Bacha",
      location: "Room B-002, MedTech, South Mediterranean University",
      image: "assets/images/2026-11-03-python-workshop.jpg",
      imageAlt: "Students working through a Python coding challenge together on a laptop",
      role: "Attended · organizing team",
      learned: "As part of the organizing team, I helped put on a beginner workshop where Mohamed Amine Bacha introduced Python and showed how one language serves power & energy, industry applications and industrial electronics, before teams solved coding challenges together. Seeing first-time programmers succeed showed me how a well-prepared session makes a technical topic accessible.",
    },
    {
      title: "Build Sprint team-building workshop",
      date: "2026-10-27",
      organizer: "IEEE SMU Student Branch Joint Chapter",
      location: "Room B-002, South Mediterranean University",
      image: "assets/images/2026-10-27-build-sprint.jpg",
      imageAlt: "Four teammates holding up the balloon-powered cart they built",
      role: "Attended · organizing team",
      learned: "I was part of the team that organized this challenge: with limited materials, a budget and a countdown, teams built a structure to carry an object from point A to point B. Organizing it taught me to design an activity that gets people collaborating quickly, and to keep a timed event running smoothly.",
    },
    {
      title: "Engineering in Practice bootcamp — solar PV",
      date: "2026-04-18",
      endDate: "2026-04-19",
      organizer: "IEEE SMU Student Branch PES chapter, with Punica Skills Center",
      location: "BOOTCAMP training center (day 1) and SMU campus (day 2)",
      image: "assets/images/2026-04-18-engineering-in-practice-bootcamp.jpg",
      imageAlt: "Participants in hard hats and safety vests during the on-site solar installation day",
      role: "Attended",
      learned: "Day one was spent on a real site installing and commissioning a grid-connected photovoltaic system under electrical safety rules; day two was a PVsyst design and simulation workshop. Going from hands-on installation to simulation showed me how theory, tools and safety procedures fit together in real engineering work.",
    },
    {
      title: "Design Thinking training",
      date: "2022-07-11",
      endDate: "2022-07-13",
      organizer: "Djerba Youth Academy (Académie des Jeunes de Djerba), TUNARUZ association",
      location: "Djerba, Tunisia",
      image: "assets/certificates/2022-07-design-thinking-djerba-youth-academy.jpg",
      imageAlt: "Certificate of participation in the Design Thinking training at the Djerba Youth Academy",
      role: "Attended",
      learned: "Over three days I learned the design thinking process: understand the users, define the problem, generate ideas, prototype and test. It taught me to start from people's real needs before jumping to a technical solution.",
    },
  ],

  /* ==========================================================================
     ACCOMPLISHMENTS
     ======================================================================== */

  extracurricular: [
    {
      title: "Board member & webmaster — IEEE SMU Student Branch Joint Chapter",
      date: "2026-09",
      endDate: "present",
      organizer: "IEEE Industry Applications, Industrial Electronics and Power & Energy societies",
      location: "South Mediterranean University, Tunis",
      image: "assets/images/2026-ieee-chapter-website-home.jpg",
      imageAlt: "Home page of the IEEE SMU Student Branch Joint Chapter website: the IAS, IES and PES logos and the chapter name over photos of chapter events",
      fit: "cover",
      gallery: [
        { image: "assets/images/2026-09-ieee-board-election.jpg", alt: "Omar (third from the left) with fellow members at the IEEE SMU board elections, in front of the presentation screen" },
      ],
      learned: "Since joining the board in September 2026, I have been part of the organizing team of every chapter event: the clubs fair, the general assembly, the Build Sprint and Python workshops, the Fly by Code avionics workshop and the industrial visit to Safran Tunisia. As webmaster I also run the chapter's website, a static site that officers without coding experience can update, which taught me to build software for non-technical users.",
      link: { label: "Visit the chapter website", url: "https://omar4070.github.io/ieee-smu/" },
    },
    {
      title: "Chapter board app — a web app to run the IEEE chapter's board",
      date: "2026-11",
      endDate: "present",
      organizer: "Built as webmaster for the IEEE SMU Student Branch Joint Chapter",
      location: "Web app, published on GitHub Pages",
      // screenshots from the app's demo mode: the names and data in them are samples, not real members
      image: "assets/images/2026-11-board-app-tasks.jpg",
      imageAlt: "Tasks screen of the chapter board app, in demo mode with sample data: everyone's open tasks with who and when, late ones in red",
      gallery: [
        { image: "assets/images/2026-11-board-app-meeting.jpg", alt: "Meeting screen of the board app (sample data): one tap per person to mark Present, Excused or Absent" },
        { image: "assets/images/2026-11-board-app-events.jpg", alt: "Events screen of the board app (sample data): upcoming events with their ambassador and status, and an alert for an event not yet announced" },
        { image: "assets/images/2026-11-board-app-team.jpg", alt: "Team screen of the board app (sample data): each board member's attendance, open tasks and login status" },
      ],
      learned: "To help the board organize itself, I built a web app where every board member signs in and works on the same lists: their tasks for the week, everyone's tasks with late ones flagged, upcoming events (an event less than four days away that is still not announced gets an alert), meetings with one-tap attendance and a spreadsheet export for HR, and the team with each person's attendance. It is a React and TypeScript app on a Supabase (PostgreSQL) back end, with sign-up by invite code and access rules enforced in the database itself. It installs on phones like a native app and costs nothing to run. Building it taught me to design security in from the start, deciding exactly who may read or change what, and to keep a tool simple enough that everyone actually uses it.",
      tags: ["React", "TypeScript", "Supabase", "PostgreSQL", "Access control", "Progressive web app"],
      link: { label: "Open the app (board members sign in)", url: "https://omar4070.github.io/ieee-smu/board/" },
    },
    {
      title: "IEEE Student Member · four IEEE societies",
      date: "2025",
      endDate: "present",
      organizer: "IEEE — Institute of Electrical and Electronics Engineers, Tunisia Section",
      location: "Tunisia",
      image: "assets/certificates/2027-ieee-ras-membership.jpg",
      imageAlt: "2027 Certificate of Membership, IEEE Robotics & Automation Society, for Omar Ben Tkhayat",
      fit: "contain",
      gallery: [
        { image: "assets/certificates/2027-ieee-pes-membership.jpg", alt: "2027 Certificate of Membership, IEEE Power & Energy Society" },
        { image: "assets/certificates/2027-ieee-ias-membership.jpg", alt: "2027 Certificate of Membership, IEEE Industry Applications Society" },
        { image: "assets/certificates/2027-ieee-ies-membership.jpg", alt: "2027 Certificate of Membership, IEEE Industrial Electronics Society" },
      ],
      learned: "Joining IEEE gave me access to a global professional community, technical events and resources, and led me to volunteer in my university's student branch. For 2027 I am a student member in good standing of four IEEE societies: Robotics & Automation, Power & Energy, Industry Applications and Industrial Electronics.",
    },
    {
      title: "Member — SMU Radio Libertad · Finance & Sponsoring and HR departments",
      date: "2023",
      endDate: "present",
      organizer: "SMU Radio Libertad, the radio club of South Mediterranean University",
      location: "Tunis, Tunisia",
      image: "assets/images/logo-smu-radio-libertad.jpg",
      imageAlt: "SMU Radio Libertad logo",
      fit: "contain",
      learned: "In the university's radio club I worked in two departments. In Finance & Sponsoring I helped look for sponsors and keep track of the club's budget, which taught me to present a project in terms of what it brings a partner and to account for every expense. In HR I helped recruit new members and follow up with the team, which showed me that a student club only runs well when its volunteers are well chosen, well organized and motivated.",
      tags: ["Sponsorship", "Budgeting", "Human resources", "Teamwork"],
    },
    {
      title: "Interact Club Tunis Inner City (ICTIC)",
      date: "2019",
      organizer: "Interact Club Tunis Inner City · sponsored by Rotary",
      location: "Tunis, Tunisia",
      image: "assets/images/logo-interact-tunis-inner-city.jpg",
      imageAlt: "Logo of Interact Club Tunis Inner City, a Rotary-sponsored club, beside the Rotary wheel",
      fit: "contain",
      learned: "Interact is Rotary's service club for young people, and joining it in high school was my first experience of volunteering in a team. Working with other students for our community taught me to take responsibility for shared projects, to speak up and to see that small, well-organized actions can make a real difference.",
      tags: ["Volunteering", "Community service", "Teamwork"],
    },
    {
      title: "Martial arts — karate blue belt & kickboxing yellow belt",
      date: "2014",
      endDate: "2020",
      organizer: "Hasnaoui Sport (karate, 2014) · Sparta Sport (kickboxing, 2020)",
      location: "Tunis, Tunisia",
      image: "assets/certificates/2020-03-kickboxing-yellow-belt.jpg",
      imageAlt: "Kickboxing yellow-belt certificate, in Arabic, awarded to Omar on 4 March 2020, with the Boxing Club, Vita Sport and Sparta Fitness Club logos",
      fit: "contain",
      learned: "Karate and later kickboxing taught me discipline and perseverance: each belt is earned through regular training and an examination in front of an instructor. Learning to stay calm and focused under pressure, to respect my opponents and to accept correction after a mistake has shaped the way I approach exams, competitions and teamwork today.",
      tags: ["Discipline", "Perseverance", "Focus under pressure"],
    },
    {
      title: "Piano & guitar",
      date: "2012",
      endDate: "2013",
      organizer: "Institut Lazhar Chair de Musique",
      location: "Tunis, Tunisia",
      // illustration, not a photo of Omar: "Stella guitar, in front of vintage upright piano" by Tammie,
      // CC0 (free to use, no credit required), via Wikimedia Commons / Pixabay
      image: "assets/images/piano-and-guitar.jpg",
      imageAlt: "An old acoustic guitar leaning against a vintage wooden upright piano",
      learned: "Learning piano and guitar at a music institute taught me patience and the value of steady practice: progress came from working through difficult passages slowly until they were right. Reading music and coordinating both hands also trained my concentration and attention to detail, qualities I rely on today when I learn a new technology or track down a problem in a system.",
      tags: ["Patience", "Concentration", "Attention to detail"],
    },
  ],

  certificates: [
    {
      title: "Hands-on Introduction to Linux Commands and Shell Scripting",
      date: "2025-10-27",
      organizer: "IBM Skills Network, via Coursera",
      location: "Online",
      image: "assets/certificates/2025-10-ibm-linux-shell-scripting.jpg",
      imageAlt: "Coursera course certificate from IBM for Hands-on Introduction to Linux Commands and Shell Scripting",
      learned: "This course covered core Linux commands, files and processes, and Bash shell scripting to automate tasks. Comfort with the Linux command line is a foundation for my cybersecurity path, since most servers and security tools run on Linux.",
      link: { label: "Verify on Coursera", url: "https://coursera.org/verify/KFP4OXMDYOBO" },
    },
    {
      title: "System Composer Onramp",
      date: "2025-10-27",
      organizer: "MathWorks Training Services",
      location: "Online, self-paced",
      image: "assets/certificates/2025-10-mathworks-system-composer-onramp.jpg",
      imageAlt: "MathWorks course completion certificate for System Composer Onramp",
      learned: "System Composer Onramp introduced model-based systems engineering: describing a system's architecture as components, ports and connections, and analysing it before anything is built.",
    },
    {
      title: "PCB Basic Design Course",
      date: "2026-04-24",
      organizer: "Altium Education",
      location: "Online",
      image: "assets/certificates/2026-04-altium-pcb-basic-design.jpg",
      imageAlt: "Altium Education certificate of completion for the PCB Basic Design Course",
      learned: "This course covered the basics of printed circuit board design, from schematic to board layout, giving me a practical view of how the hardware behind embedded systems is designed.",
    },
    {
      title: "Introduction to C Programming: Variables, Input/Output",
      date: "2023-10-07",
      organizer: "Coursera Project Network",
      location: "Online",
      image: "assets/certificates/2023-10-coursera-intro-c-programming.jpg",
      imageAlt: "Coursera project certificate for Introduction to C Programming: Variables, Input/Output",
      learned: "A guided project on C fundamentals — variables, data types, input and output — completed in my first weeks of engineering studies. It gave me a solid start in the language I later used for embedded projects.",
      link: { label: "Verify on Coursera", url: "https://coursera.org/verify/BZUXQDFLZ2V9" },
    },
    {
      title: "English language course — CEFR level B2",
      date: "2018-08-01",
      endDate: "2018-08-06",
      organizer: "Ardmore Language School",
      location: "Liddington, United Kingdom",
      image: "assets/certificates/2018-08-ardmore-english-course-b2.jpg",
      imageAlt: "Certified translation of the Ardmore Language School diploma, CEFR level B2",
      learned: "An intensive English course in the UK covering grammar, vocabulary, and spoken and written communication, completed at CEFR level B2. Studying abroad at a young age made me comfortable learning in a new language and culture.",
    },
  ],

  rewards: [
    {
      title: "Elected to the board of the IEEE SMU Joint Chapter — Webmaster",
      date: "2026-09",
      organizer: "IEEE SMU Student Branch Joint Chapter (Industry Applications, Industrial Electronics and Power & Energy societies)",
      location: "MedTech, South Mediterranean University, Tunis",
      image: "assets/images/2026-09-ieee-board-election.jpg",
      imageAlt: "Omar (third from the left) with fellow members at the IEEE SMU board elections, in front of the presentation screen",
      learned: "In September 2026 I was elected to the chapter's board as webmaster. Being chosen for this mandate made me responsible for the chapter's website and digital communications, and put me on the team that organizes every chapter event.",
    },
    {
      title: "Selected for an international exchange semester at ESILV",
      date: "2027-01-04",
      endDate: "2027-04-10",
      organizer: "SMU International Programs · École Supérieure d'Ingénieurs Léonard-de-Vinci (ESILV)",
      location: "Paris La Défense, France",
      image: "assets/images/esilv-leonard-de-vinci-campus.jpg",
      imageAlt: "Entrance of the Léonard de Vinci Pôle Universitaire in Paris La Défense, home of ESILV",
      learned: "MedTech selected me for its international academic mobility program to spend a semester at ESILV under the bilateral partnership between the two schools. The credits I earn there will count toward my MedTech engineering degree.",
    },
    {
      title: "Baccalaureate with honours",
      date: "2023-06",
      organizer: "Bourguiba Pioneer High School",
      location: "Tunis, Tunisia",
      image: "assets/certificates/2023-06-baccalaureate-diploma.jpg",
      imageAlt: "Scanned baccalaureate diploma, 2023 session, Mathematics section, with honours (mention Bien); birth details and registration number hidden",
      fit: "contain",
      learned: "I graduated from Bourguiba Pioneer High School with honours (mention Bien) in the Mathematics section, with an overall average of 14.76/20, which opened the way to engineering studies at MedTech.",
    },
  ],

  competitions: [
    {
      title: "TSYP14 NEXUS Technical Challenge — flood early-warning system",
      date: "2026-10",
      organizer: "TSYP14 congress, IEEE Tunisia Section · one team per IEEE Student Branch",
      location: "Tunisia",
      role: "Team member · IEEE SMU Student Branch team",
      image: "assets/images/2026-tsyp14-logo.jpg",
      imageAlt: "TSYP14 logo: IEEE Tunisian Student and Young Professional Congress",
      gallery: [
        { image: "assets/images/2026-10-tsyp14-nexus-team.jpg", alt: "Our NEXUS team working together around a table with laptops and printed notes" },
      ],
      learned: "NEXUS asked each IEEE Student Branch in Tunisia to design a low-cost, low-power smart system that detects an emergency early and gets the information to the people who can act. Our team chose urban flooding: a submersible level sensor in a stormwater drain feeds an ESP32 that tracks the water level and how fast it is rising, and alerts Civil Protection through a private LoRa radio link to a local station that keeps working without the Internet, on solar and battery power. Working on our Phase 1 report, which had to cover the technical design, budget, market, community impact and ethics, taught me that an engineering solution is only credible when it is also affordable, maintainable and built around the people who will rely on it.",
      tags: ["IoT", "ESP32", "LoRaWAN", "Early warning", "Systems engineering"],
    },
    {
      title: "CR4CKOUT 3.0 — Capture the Flag (CTF) cybersecurity competition",
      date: "2026-11",
      organizer: "IEEE SMU Student Branch · IEEE Computer Society SMU chapter · IEEE Women in Engineering SMU",
      location: "MedTech, South Mediterranean University, Tunis",
      image: "assets/images/2026-11-cr4ckout-3-ctf.jpg",
      imageAlt: "Participants working through challenges on their laptops during the CR4CKOUT 3.0 Capture the Flag",
      role: "Participant",
      learned: "CR4CKOUT is a Capture the Flag competition where each solved challenge reveals a hidden “flag”. The challenges covered forensics (metadata, network captures in Wireshark, steganography), reverse engineering, binary exploitation (buffer and integer overflows, ret2win), web security (SSRF, blind SQL injection, IDOR, command injection) and Python sandbox escapes. It was hands-on practice of the attacks I want to learn to defend against as a cybersecurity engineer.",
      tags: ["Cybersecurity", "CTF", "Forensics", "Web security", "Binary exploitation"],
    },
    {
      title: "IEEEXtreme 20.0 — 24-hour programming competition",
      date: "2026-10",
      organizer: "IEEE · worldwide competition for student teams",
      location: "",
      role: "Participant",
      image: "assets/images/2026-10-ieeextreme-20.jpg",
      imageAlt: "Omar concentrating on a problem during IEEEXtreme 20.0, a problem statement open on the laptop in front of him",
      learned: "IEEEXtreme is IEEE's global 24-hour programming competition, where student teams solve a long series of algorithmic problems against the clock. A whole day of reading problem statements, designing algorithms and debugging under pressure taught me to stay methodical and keep going when a solution does not work the first time.",
      tags: ["Algorithms", "Competitive programming", "Problem solving"],
    },
    // Example:
    // {
    //   title: "Hackathon name",
    //   date: "2027-02-15",
    //   organizer: "Organizer",
    //   location: "City",
    //   image: "assets/images/2027-02-hackathon.jpg",
    //   imageAlt: "Our team presenting the project",
    //   learned: "What you built, your result, and what you learned.",
    // },
  ],

  /* ==========================================================================
     TESTIMONIALS — quote, name, role, organization, context (optional: where the
     words come from, e.g. "From her recommendation letter, 2023"), photo (optional)
     ======================================================================== */
  testimonialsProfessors: [
    {
      quote: "Omar is one of the most impressive students I have met in my 20 years of teaching. He is not only intelligent and hard-working but also creative and positively responsive.",
      name: "Chiraz Hamza",
      role: "English teacher",
      organization: "Bourguiba Pioneer High School, Tunis",
      context: "From her letter of recommendation for university admission, 2023",
      photo: "",
    },
    // Add a MedTech professor next, e.g.:
    // {
    //   quote: "The exact words your professor wrote (ask for permission first).",
    //   name: "Dr. First Last",
    //   role: "Professor of …",
    //   organization: "MedTech, South Mediterranean University",
    //   photo: "",
    // },
  ],
  testimonialsEmployers: [
    // {
    //   quote: "The exact words your supervisor wrote.",
    //   name: "First Last",
    //   role: "Internship supervisor",
    //   organization: "Company",
    //   photo: "",
    // },
  ],

  /* ==========================================================================
     ACADEMIC JOURNEY
     ======================================================================== */

  internships: [
    {
      title: "Intern — Cloud cost analysis & optimization (INT 102)",
      date: "2026-07-09",
      endDate: "2026-08-29",
      organizer: "Cloudd Assessments · Supervisor: Linda Machfer",
      location: "Remote — Menzah 9, Tunis",
      image: "assets/images/2026-08-cloudd-cost-optimizer.jpg",
      imageAlt: "Dashboard of the cloud cost optimizer I built, with a chart of recoverable monthly spend by rule",
      gallery: [
        { image: "assets/certificates/2026-08-cloudd-internship-attestation.jpg", alt: "Scanned Cloudd Assessments internship attestation for Omar Ben Tkhayat, 9 July to 29 August 2026 (ID number hidden)" },
      ],
      learned: "I designed and built a read-only application that analyses cloud billing and usage data and states how much of the spend could be saved. Nine unit-tested rules flag idle, oversized or forgotten resources, using peak usage for rightsizing and robust statistics for anomaly detection, all behind a FastAPI backend and covered by 139 automated tests. It taught me to design for trust: a tool that can observe a system but never change it.",
      tags: ["Python", "FastAPI", "AWS", "Docker", "PostgreSQL", "Automated testing"],
    },
    {
      title: "Intern — Digital banking platforms (INT 101)",
      date: "2025-05-26",
      endDate: "2025-06-25",
      organizer: "BIAT — Banque Internationale Arabe de Tunisie",
      location: "Tunis, Tunisia",
      image: "assets/certificates/2025-06-biat-internship-attestation.jpg",
      imageAlt: "Scanned BIAT internship attestation for Omar Ben Tkhayat (ID number hidden)",
      learned: "Working in BIAT branches and visiting its headquarters, I studied how the bank's core and digital platforms — T24, MXP and MyBIAT — support customer service and operations. I saw how databases, networks and security come together in a real bank, and I recommended improvements to MyBIAT and to the workflow dashboards.",
      tags: ["Core banking", "T24", "MyBIAT", "Digital transformation"],
    },
    {
      title: "Stock management intern",
      date: "2024-07",
      endDate: "2024-08",
      organizer: "Le Petit Casino",
      location: "France",
      image: "assets/images/2024-08-le-petit-casino.jpg",
      imageAlt: "A Petit Casino grocery store on a village street corner in France, next to a pharmacy",
      learned: "I managed and monitored supermarket inventory to keep stock at the right levels, using Informatika software for tracking, restocking and reporting. It showed me how much day-to-day operations rely on accurate data and simple, reliable software.",
      tags: ["Inventory", "Informatika", "Retail operations"],
    },
  ],

  /* Projects: set  category  to one of:
     "Course", "EOF", "SDBB", "Business Game", "Consultancy"               */
  projects: [
    {
      category: "Course",
      title: "SmartTrash Bin — IoT smart waste management",
      date: "2025",
      organizer: "Academic project, MedTech",
      location: "",
      image: "assets/images/project-smarttrash-bin.jpg",
      imageAlt: "SmartTrash Bin prototype: a black chute with a servo motor above three bins (red, green and black) on a wooden base",
      learned: "I designed an automated trash bin that sorts waste: a servo-driven chute drops each item into one of three bins, while sensors detect the fill level. It is linked to a real-time monitoring and notification system.",
      tags: ["IoT", "Sensors", "Embedded systems"],
    },
    {
      category: "Course",
      title: "Wake Up — Smart alarm pillow",
      date: "2025",
      organizer: "Team project, MedTech · South Mediterranean University",
      location: "",
      image: "assets/images/project-wake-up-prototype.jpg",
      imageAlt: "The Wake Up pillow with its logo, a laptop and the project poster: an under-pillow vibrating alarm with sleep tracking",
      learned: "Wake Up is an under-pillow vibrating alarm paired with a website where users set alarms, track their sleep and wake times, view their sleep data and get tips to sleep better. I developed the alarm system inside the pillow and programmed its timing and intensity control for a smooth wake-up, after comparing vibration motors (ERM vs. LRA), pressure sensing and an ESP32 controller.",
      tags: ["ESP32", "Hardware design", "Embedded C", "Web app"],
    },
    {
      category: "Course",
      title: "Auto Brightness — Smart street lighting",
      date: "2024",
      organizer: "Academic project, MedTech",
      location: "",
      image: "assets/images/project-auto-brightness.jpg",
      imageAlt: "Auto Brightness scale model: an LED street lamp glowing blue over a model road with plants, on a wooden base labelled Smart lights, brighter cities",
      learned: "A working scale model of a smart street light, presented as “Smart lights, brighter cities”: an LED lamp over a model road that adjusts its brightness automatically.",
      tags: ["Smart city", "Lighting", "Prototype"],
    },
    {
      category: "Course",
      title: "TrackMove — Line follower robot",
      date: "2026",
      organizer: "Academic project, MedTech",
      location: "",
      image: "assets/images/project-trackmove-robot.jpg",
      imageAlt: "The TrackMove robot: a four-wheel chassis with yellow wheels, a transparent deck and its control board, on a black line track",
      learned: "An autonomous robot that follows a predefined line using infrared sensors, with real-time control algorithms that adjust its speed and direction.",
      tags: ["Robotics", "IR sensors", "Control"],
    },
  ],

  /* Courses: code (optional), title, term (optional), learned */
  courses: [
    {
      code: "ECE 443",
      title: "Advanced Digital Systems",
      term: "Fall 2026",
      learned: "FPGA labs in Verilog on the Basys 2 board: D flip-flops and clock dividers, counters, adders, subtractors and an ALU. Describing hardware in code showed me how processors are built from small blocks that can each be tested.",
    },
    {
      code: "",
      title: "Advanced Object-Oriented Programming",
      term: "",
      learned: "Object-oriented design in Java: classes, inheritance, interfaces and polymorphism, and how to structure larger programs so they stay readable and maintainable.",
    },
    {
      code: "",
      title: "Data Structures",
      term: "",
      learned: "Lists, stacks, queues, trees and hash tables, and how the choice of structure changes the speed and memory use of an algorithm.",
    },
    {
      code: "",
      title: "Systems Architecture",
      term: "",
      learned: "How a computer works inside — from instructions and computer arithmetic to the processor and memory — which is the base for understanding performance and low-level security.",
    },
  ],

  companyVisits: [
    {
      title: "Industrial visit to Safran Tunisia",
      date: "2026-11-12",
      organizer: "IEEE SMU Student Branch Joint Chapter · hosted by Safran Aircraft Engines",
      location: "Soliman, Tunisia",
      image: "assets/images/2026-11-12-safran-industrial-visit.jpg",
      imageAlt: "IEEE chapter members and Safran staff in front of the Safran building",
      role: "Attended · organizing team",
      learned: "I was part of the team that organized this visit to Safran's aircraft-engine site in Soliman. Preparing a group visit to an industrial site showed me how much planning it takes, and the tour itself showed aerospace manufacturing up close: production halls, strict quality and safety procedures, and controlled access, which made the link between engineering and security very concrete.",
    },
  ],
};
