# CV Tech Builder

[Español](README.md) · **English**

A résumé builder for tech jobs. It is built with plain HTML, CSS and JavaScript, with no libraries or server, and can be installed as an app (PWA).

Your data is stored in your browser. The app does not send it anywhere.

## Features

### CV content
- Personal details: name, target role, email, phone, location, GitHub, LinkedIn and portfolio.
- Sections: summary, technical skills by category, experience, projects (with link and tech stack), education, certifications and languages.
- Custom sections: talks, volunteering, open source or any other.
- Add, remove and reorder entries, by dragging (mouse or touch) or with arrow buttons.
- Tips next to each experience and project achievement: action verb and numbers.
- Live preview with an estimated page count.

### Design
- 4 templates: classic ATS (one column), modern, terminal and two columns.
- Accent color, font, font size, line height, section spacing and margins.
- A4 or US Letter paper.
- Section order and visibility.
- Reset design button.

### ATS check
- A guidance score based on 11 checks: email and phone, target role, links, summary length, number of skills, jobs or projects, action verbs, achievements with numbers, page count and single-column layout.
- Job posting comparison: paste the text to see which technologies are in your CV and which are missing.

### Versions
- Several CV versions, for example one per job application.
- Duplicate, rename and delete.
- Each version keeps its own content, design, language and job posting.

### Export and backups
- **Download PDF**, through the browser's print dialog.
- **Export as text**, to paste into application forms: copy or download as `.txt`.
- **Save / Import JSON** for the open version.
- **Back up everything / Restore backup** with all versions.

### Usability
- Interface and CV headings in Spanish or English. The text you write is not translated.
- Autosave.
- Undo and redo: Ctrl+Z and Ctrl+Y (Cmd on Mac).
- Sync between tabs.
- Mobile view with an Edit / Preview switch.
- Installable and works offline, when served over `http` or `https`.

## How to use it
1. Edit the sample data, which is fictional, or use **File → Clear**.
2. Adjust the look in the **Design** tab.
3. Review the **ATS check** tab.
4. Click **Download PDF** and choose "Save as PDF". Turn off "Headers and footers" if they appear.

## Run locally
```bash
python3 -m http.server
```
Open <http://localhost:8000>.


## Files
| File | Contents |
|---|---|
| `index.html` | The whole application |
| `manifest.webmanifest` | Install metadata |
| `sw.js` | Offline support |
| `icon-*.png`, `apple-touch-icon.png` | Icons |

## Privacy and limitations
- Clearing your browser data deletes your CVs. Keep backups.
- Do not upload your `.json` backups to a public repository: they contain your personal data.
- The ATS score is this app's own guide, not the score of any real system.
- Verb and technology detection relies on lists and can be wrong.
- For job portals, a one-column template is the safer choice.
