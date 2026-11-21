# Portfolio 3: An Interactive 3D Office

My personal portfolio website, live at [christiankarim.dev](https://christiankarim.dev). Instead of a scrolling page, the homepage is a 3D office room built in [Spline](https://spline.design). Every object in the room opens a different part of the site: the flags, the window, the chessboard, the computer and the frame on the wall.

## What's inside

### The room (homepage)
- A low poly office scene that fills one screen, with no scrolling.
- The room starts dark, lit only by the monitor. Pull the chain on the hanging bulb, open the curtains for daylight, or switch on the desk lamp. Each light changes the mood of the room.
- A speech bubble from the character by the door hints "Turn on the lights!". It pops away when the bulb goes on or the curtains open, or when you click its X, and comes back whenever the room goes dark again.
- Objects glow on hover. Clicking one opens its section in a modal, so the 3D scene never reloads.
- The camera gently follows the mouse and eases back to center. Click-and-drag camera controls are turned off so the view can't get lost.

| Object in the room | Opens |
|---|---|
| Ohio flag | About me |
| Marine Corps flag / ATC tower in the window | Military background |
| Computer monitor | A Windows 7 style desktop (projects and certificates) |
| Chessboard and clock | Play chess against my bot |
| Frame on the wall | Resume |

### The computer
Clicking the monitor zooms into a recreated Windows 7 desktop with a working **Files** window. It has folders for Projects (with links to my other sites), my Resume (the `/resume` page), and my Certifications (React, JavaScript, MySQL, HTML & CSS). You can open each one in a new tab.

### The resume
My resume is a real web page, not just a PDF, so it's easy to read on any device: on a phone the text wraps to the screen instead of showing a shrunken letter page, the links work, and screen readers get proper headings and lists.
- **In the room:** clicking the frame on the wall (or Resume in the menu) opens it in a popup.
- **Its own page:** `/resume` shows the same resume as a page you can link to directly.
- Both have a **Download PDF** button for the file version.

The resume's text lives in one data file, `app/lib/resume.ts`, separate from the layout, so the popup and the page always match.

### The chess bot
"Can you beat me?" The bot is built to play like me:
1. **Opening book:** in positions from my own games, it plays the moves I actually played, chosen by how often I played each one.
2. **Maia:** after the book runs out, a [Maia](https://maiachess.com) neural network picks human-like moves. It runs right in the browser with ONNX Runtime Web, so no server is needed.

The rules come from chess.js and the board from react-chessboard.

### Menu
Two buttons sit in the top-left corner, for quick visitors, keyboard users and screen readers:
- **Menu** opens a list of every section, plus Contact me, GitHub, LinkedIn and my email.
- **Projects, Certs, and Resume** is a shortcut straight to the computer with the Files window open.

Both buttons grow with the screen width: normal size on phones, up to twice as big on large monitors. The open menu also grows on large monitors, up to 1.5 times. The sizes are set in one place, `--menu-scale` and `--menu-panel-scale` in `app/globals.css`.

### Link preview
Sharing the site on LinkedIn, in a text message or on Slack shows a card with a picture of the lit room (`app/opengraph-image.png`). The homepage and `/resume` each have their own title and description on the card.

## Tech stack
- [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript
- Tailwind CSS 4
- Spline (`@splinetool/react-spline`, `@splinetool/runtime`) for the 3D room
- chess.js, react-chessboard, onnxruntime-web for the chess bot
- 7.css for the Windows 7 window controls

## Project structure
```
app/
  page.tsx               homepage (renders the room)
  layout.tsx             page title, description and link preview settings
  opengraph-image.png    the link preview picture
  resume/page.tsx        /resume page
  components/
    Room.tsx             loads the Spline scene and opens modals when objects are clicked
    SiteMenu.tsx         corner menu and the Projects shortcut button
    ComputerDesktop.tsx  Windows 7 desktop
    ComputerModal.tsx    zoom-into-the-monitor modal
    FilesWindow.tsx      file explorer (projects, resume, certificates)
    ChessGame.tsx        chess board and game logic
    ContentModal.tsx     About / Military modal
    ContactModal.tsx     contact form (sent through Formspree)
    ResumeDocument.tsx   the resume, styled like a sheet of paper (popup and /resume page)
  lib/
    resume.ts            the resume's text, as data
    chess-bot/           opening book + Maia move picking
public/
  chess/                 Maia model (maia.onnx) and opening book
  windows-7/             desktop images and icons
  *.pdf, *-preview.png   resume PDF (for download), certificates and their thumbnails
```

## Running it locally
You need [Node.js](https://nodejs.org) (version 20 or newer).

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other commands:
- `npm run build`: production build
- `npm run start`: run the production build
- `npm run lint`: check the code with ESLint

## Status
Work in progress. Done so far:
- The 3D room with its lights, curtains and clickable objects
- The Windows 7 computer, the chess bot, the About and Military sections, the resume, and the contact form
- Phone and tablet support: upright phones can swipe the room sideways and get a hint to turn to landscape
- Keyboard and screen reader support through the corner menu
- The "Turn on the lights!" hint bubble
- A link preview picture for sharing
- Deployed on Vercel at [christiankarim.dev](https://christiankarim.dev)

Still to come: the outside scene through the door.

**Note on the 3D scene:** the room is loaded from Spline's servers. After publishing a new version of the scene in the Spline editor (Export, then Update), the site may also need a newer `@splinetool/runtime` if the editor saved it in a newer file format. The browser console says so when that happens.
