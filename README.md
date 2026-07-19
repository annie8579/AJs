# The Workshop

A site for Ashton & Austin to show off tools, games, and music they build.

## Files

- `index.html` — the page structure
- `style.css` — all the visual styling
- `projects.js` — **edit this one** to add new projects (no coding needed beyond copy/paste)
- `script.js` — turns `projects.js` into the cards you see on the page

## Adding a new project

Open `projects.js`, find the right list (`tools`, `games`, or `music`), and add an
entry like this:

```js
{
  title: "Snake Game",
  status: "shipped",
  description: "Classic snake, built with plain JavaScript.",
  link: "https://github.com/USERNAME/snake-game"
}
```

`status` can be `"shipped"`, `"building"`, or `"idea"`. Save the file, commit, and push —
the site updates automatically.

## Publishing with GitHub Pages (no domain needed)

1. Put these files in the root of your repository (or in a folder like `/docs` — see step 3).
2. Commit and push them to GitHub.
3. On GitHub, go to your repo → **Settings** → **Pages** (left sidebar, under "Code and automation").
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Under **Branch**, pick `main` (or whichever branch has the files) and folder `/root` (or `/docs` if you used that folder). Click **Save**.
6. Wait 1–2 minutes. Refresh the Pages settings page — it will show a green banner with your live URL:
   `https://USERNAME.github.io/REPO-NAME/`
7. Visit that URL. That's the site, live, free, no domain required.

Any time you push new commits to that branch, the live site updates automatically within a minute or two.

## Later, if you get a custom domain

In the same **Settings → Pages** screen there's a "Custom domain" field — add the domain there and follow GitHub's DNS instructions. Nothing else about the site needs to change.
