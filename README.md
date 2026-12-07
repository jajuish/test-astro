# Astro Starter Kit: Minimal

## Sanity

This Astro app connects to the Sanity project used by the standalone Studio in
`../studio-test-astro`. The Studio remains separate and is not embedded in this
app.

Copy `.env.example` to `.env` if you need to restore the local configuration.
The project ID and dataset are public configuration, not secrets.

The Astro integration provides `sanityClient` from the `sanity:client` virtual
module. The homepage, `/blog/` listing, and article pages fetch published
content from Sanity at build time. Add a document type to the standalone Studio
schema before querying it:

```astro
---
import { sanityClient } from 'sanity:client';
import { defineQuery } from 'groq';

const query = defineQuery('*[_type == "page"]{title, slug, body}');
const pages = await sanityClient.fetch(query);
---
```

In the Studio at `../studio-test-astro`, publish the “Sample: Home” and “Sample:
Building a Calmer Workday” drafts to make them visible to the public frontend.
After publishing content, run a new Astro build and deploy it to update the
static site.

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
