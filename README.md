# githugs.lol

My personal site where I write about all the things I'm learning, reading, etc. It's live at [githugs.lol](https://githugs.lol).

## How it's built

- Jekyll with three plugins: feed, sitemap, and redirect-from
- One CSS file no framework
- Two small vanilla JS files for the light and dark toggle and the TBR shelves that pull from my Open Library reading log
- Self-hosted fonts (Atkinson Hyperlegible, Bricolage Grotesque, and JetBrains Mono) so nothing calls out to a font CDN
- Dracula colors in dark mode and Alucard in light mode, written once each with `light-dark()`

I wrote about why I picked Jekyll [here](https://githugs.lol/2026/08/20/how-i-built-githugs-lol/).

## What I care about

- It works with JavaScript turned off. The theme follows your system, and the TBR falls back to the list in `_data/tbr.yml`.
- It's accessible with skip link, visible focus, real buttons, reduced motion respected, and color contrast that passes WCAG AA.
- No cookies, no trackers, no ads, AI crawlers are blocked in `robots.txt`.
- It reads well on a phone down to 320px wide.

## Run it

    bundle install
    bundle exec jekyll serve

Add `--drafts` to see the posts in `_drafts`.

## License

The code is MIT. The writing and photos are mine, so please ask before reusing them.
