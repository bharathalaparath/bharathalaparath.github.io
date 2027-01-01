# Bharath Iyer, portfolio

Personal portfolio site, hosted free on GitHub Pages.
Live site: https://bharathalaparath.github.io

## Folder map

```
bharathalaparath.github.io/
├── index.html        Layout and code. Rarely needs editing.
├── content.js        ALL changing content. Edit this file to update the site.
├── README.md         This guide.
├── .nojekyll         Tells GitHub to publish the files as they are.
├── resume/
│   └── Bharath_Iyer_Resume.pdf
└── images/
    ├── profile.jpg
    ├── badges/         Badge images that are not from Credly (for example ISTQB)
    ├── certificates/   Certificate PDFs (one flat folder)
    ├── hobbies/        Hobby photos (for example taekwondo)
    ├── projects/       Project screenshots
    └── moments/        Award and community photos
```

## Naming rules

- Lowercase, words joined with hyphens, no spaces. Example: `udemy-java-best-practices.pdf`
- Certificates (PDF): `platform-course-name.pdf`, for example `anthropic-claude-101.pdf`
- Project screenshots: `project-name.png`
- Moments: `event-or-award-year.jpg`
- Keep the resume file name the same every time, so links never break. Replace the file, do not rename it.
- Keep each image under about 300 KB.

## Update recipes (all done by editing content.js on github.com)

1. Open `content.js`, click the pencil icon, edit, then click "Commit changes".
2. Wait a few minutes and refresh the site.

New certification:
1. Upload the PDF to `images/certificates/` (no sub-folders), named `platform-course-name.pdf`.
2. Copy a line in the `certs` list in `content.js`, paste it below, and change the platform, title, date and file name.
   The date can be `'2026-05'` or just `'2026'`. On the site, clicking the card opens the PDF in a new tab.

New badge (not Anthropic): put the image in `images/badges/`, then copy the block in `otherBadges` in `content.js` and change the text.
New hobby: copy a line in the `hobbies` list in `content.js`. Add a photo in `images/hobbies/` and set `file` and `caption`, or leave `file` empty for a text card.
New project: copy a block in the `projects` list and change the text.
New skill: add it to a list in `skills`.
Always update `updated:` at the top of `content.js`.

## Commit messages

Start with a verb and say what changed:
- Add Udemy certificate: Java Best Practices
- Update Fake News Detection project summary
- Fix broken GitHub link

## Related repositories

Demo projects live in their own repositories and are linked from the Projects section:
- selenium-java-automation-framework
- fake-news-detection-nlp

Client (freelance) work is described on the site only. No client code or data is published.
