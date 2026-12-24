<h2 align="center">
  Devfolio<br/>
  <a href="https://devfolio.borisedison.in/" target="_blank">devfolio.borisedison.in</a>
</h2>
<h4 align="center">Portfolio Website Template</h4>
<p align="center">
  <a href="https://devfolio.borisedison.in/" target="_blank"><strong>Live demo</strong></a>
</p>
<div align="center">
  <a href="https://devfolio.borisedison.in/" target="_blank">
    <img alt="Devfolio home page with a name, a headline and an illustration of a developer at a desk" src="public/og.png" />
  </a>
</div>

# Built With

![Astro](https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-2A93C9?&style=for-the-badge&logo=css3&logoColor=white)
![iconify](https://img.shields.io/badge/iconify-1767AA?&style=for-the-badge&logo=iconify&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)

# Features <a id="features"></a>

- Fully responsive, from small phones to wide screens
- Single page layout with About, Technical Skills, Resume, Projects and Contact sections
- Dark and light themes, and the site remembers the one you pick
- All your content lives in a few data files, so you never have to touch the markup
- Easy colour changes through CSS variables
- Built for keyboard and screen reader users, and checked against WCAG 2.2 AA
- Animations turn off for anyone who has asked their system for reduced motion
- Works without JavaScript; the menu and theme button are extras on top
- Icons are added at build time, so there are no icon fonts or extra requests
- Static output that you can host anywhere

# Getting Started <a id="getting-started"></a>

You need Node 22.12 or newer.

```bash
git clone https://github.com/BorisEdison/Devfolio.git
cd Devfolio
npm install
npm run dev
```

Then open http://localhost:4321.

| Command          | What it does                                              |
| ---------------- | --------------------------------------------------------- |
| `npm run dev`    | Starts the dev server                                     |
| `npm run build`  | Type checks and builds the site into `dist/`              |
| `npm run preview` | Serves the built site                                    |
| `npm run lint`   | Runs ESLint                                               |
| `npm run format` | Formats the code with Prettier                            |
| `npm test`       | Builds the site and runs the accessibility tests          |
| `npm run verify` | Format check, lint and tests together                     |

The tests use Playwright. Run `npx playwright install chromium` once before your first `npm test`.

# Make It Yours <a id="customise"></a>

Everything you need to change is in `src/data/` and `src/assets/`.

| File                     | What goes in it                                                        |
| ------------------------ | ---------------------------------------------------------------------- |
| `src/data/profile.ts`    | Your name, headline, description, email, location and social links     |
| `src/data/about.ts`      | Your about paragraphs and interests                                    |
| `src/data/skills.ts`     | Skill groups and the skills in each                                    |
| `src/data/resume.ts`     | Education, work, certifications and anything else, in two columns      |
| `src/data/projects.ts`   | Your projects, and the colours for each technology badge               |

Your initials in the navbar logo come from `profile.name`.

### Text with highlights and links

The about paragraphs and resume details take a list of parts. A plain string is normal text, `{ highlight: "..." }` is shown in the accent colour, and `{ text: "...", url: "..." }` is a link.

```ts
["I enjoy ", { highlight: "clean architecture" }, " and writing on ", { text: "my blog", url: "https://example.com" }, "."]
```

### Images

- Replace `src/assets/profile.webp` with your photo. A square image of at least 540 x 540 works best.
- Put project screenshots in `src/assets/projects/` and import them in `src/data/projects.ts`. A 3:2 image of about 1020 x 680 fits the cards.
- Give every project image a short `imageAlt` that says what the screenshot shows.
- Images are resized and converted at build time, so you can drop in a large file.

### Icons

Icons use [Iconify](https://icon-sets.iconify.design/) names. Three sets are installed:

- `logos:` for coloured technology logos, like `logos:python`
- `simple-icons:` for brand marks, like `simple-icons:express`
- `ri:` (Remix Icon) for everything else, like `ri:github-fill`

Find an icon on the Iconify site, copy its name and use it in any data file. A wrong name fails the build with a message, so you can't ship a missing icon by mistake.

### Colours and fonts

All colours, sizes and fonts are CSS variables in `src/styles/tokens.css`. The dark theme is at the top and the light theme overrides are in the `[data-theme="light"]` block below it. If you change colours, check the contrast; `npm test` will fail if text becomes hard to read.

The name uses Corinthia and the headings use Ubuntu, both self hosted through Fontsource.

### Site address and preview image

- Set `site` in `astro.config.mjs` to your own address. The canonical link, sitemap and social preview use it.
- Update the sitemap line in `public/robots.txt`.
- Replace `public/og.png` (1200 x 630) with a screenshot of your site for link previews.
- Replace `public/favicon.svg` if you want your own tab icon.
- Change `sourceCode` in `src/data/profile.ts` to point to your repo, or remove the fork button in `src/components/Navbar.astro`.

# Deploy <a id="deploy"></a>

`npm run build` writes a static site to `dist/`, which you can upload to any static host.

The repo is set up for Cloudflare Workers. To use it with your own account, change `name` and `routes` in `wrangler.jsonc` to your project name and domain, then run:

```bash
npx wrangler login
npm run deploy
```

# Contribute <a id="contribute"></a>

Contributions are welcome, and they are greatly appreciated! Every little bit helps, and credit will always be given.

Please star the repo and feel free to make pull requests. Run `npm run verify` before you open one.

## Show your support

Give a ⭐ if you like this website!

<a href="https://www.buymeacoffee.com/borisedison" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-green.png" alt="Buy Me A Coffee" height= "40px" width= "130px" ></a>

# Contributors <a id="contributors"></a>

- Boris Edison<br>
  [![Github](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/BorisEdison)

# License <a id="license"></a>

Code released under the license in [LICENSE.txt](LICENSE.txt).

Built by <a href="https://github.com/BorisEdison">@BorisEdison</a> for his own portfolio. **Copyright (c) 2023 by Boris Edison**. You are allowed to use this webpage for both personal and commercial use, but **NOT** to claim it as your own design. **A credit to the original author, Boris Edison, is a must!**

I value keeping my site open source, but as you all know, _**plagiarism is bad**_. It's always disheartening whenever I find that someone has copied my site without giving me credit. I spent a non-trivial amount of effort building and designing this iteration of my website, and I am proud of it! All I ask of you all is to not claim this effort as your own.
