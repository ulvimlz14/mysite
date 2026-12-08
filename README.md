# Ulvi Mollazada — Personal Portfolio

A responsive, multi-page personal portfolio created for **SITE 1101: Principles of Information Systems**. The site introduces Ulvi Mollazada and presents his work in hardware, community learning, robotics, and web development.

## Live Site & Repository

- **GitHub Pages:** Not currently published. The expected project-site URL is [https://ulvimlz14.github.io/mysite/](https://ulvimlz14.github.io/mysite/); the Pages configuration and site URL returned 404 when checked.
- **GitHub repository:** [https://github.com/ulvimlz14/mysite](https://github.com/ulvimlz14/mysite)

## Pages

| Page | Description |
| --- | --- |
| `index.html` | Introduction, profile photo, skills overview, learning timeline, and project/contact links |
| `about.html` | Interactive skill selector, programming and spoken language proficiencies, and expandable project activity cards |
| `projects.html` | Three course projects with descriptions, technology tags, image previews, video demos, and course information |
| `contact.html` | Gmail and Outlook compose links, GitHub, and Instagram; no phone link is currently listed |

## Featured projects

- **Logic Gates on Breadboard** — NOT, AND, and OR circuits built with PN2222 transistors, resistors, and LEDs.
- **Hour of Code Community Event** — A hands-on coding and algorithmic-thinking event using Microsoft MakeCode.
- **LEGO EV3 Line-Following Robotics** — An autonomous line-following robot programmed with MakeCode and JavaScript.

Each project card links to its video demo and the corresponding SITE 1101 project information.

## Built with

- HTML5 for page structure and content
- CSS3 for shared styling, responsive layouts, the fixed background, and interactive visual states
- Vanilla JavaScript in `script.js` for filtering the About page skill tree and updating its details

There are no package dependencies or build steps.

## Images

The `images/` folder contains the assets used by the pages:

| Asset | Used for |
| --- | --- |
| `background image.jpg` | Shared full-page background |
| `profile picture.jpeg` | Home page hero portrait |
| `logic gates photo.png` | Logic Gates project preview |
| `community-project.jpg` | Hour of Code project preview |
| `robotics-project.jpg` | LEGO EV3 project preview |

The folder also includes `hour of ai photo.HEIC` and `lego ev3 photo.tiff` as original photos; the pages currently use the JPEG/PNG assets listed above instead.

## View the site

Open `index.html` in a browser, or serve the project folder locally:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>. Use the shared navigation to move between pages. On the About page, select a skill category and skill to view its details; expand a quest card to read more about each activity.
