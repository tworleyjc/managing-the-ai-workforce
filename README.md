# Applied AI Security — preview build

This repository holds **one thing: the built static site**, published to GitHub Pages so the course
player can be looked at in a browser without checking anything out or running a build.

**There is no source code here.** No `src/`, no lesson specs, no build tooling. The files in this
repository are the output of `npm run build` in the course project, committed as-is. Editing them
here would be editing compiled output, and the next publish would overwrite it.

## What you are looking at

The player for **Applied AI Security**: four courses, twelve modules, twenty-nine lessons. The
landing page is the index; opening a course opens its introduction, and the contents rail moves
between lessons inside a course.

Lessons that are not built yet say so in their course lane, and every activity is still to be
built, so a lesson currently ends where its activity will go. Nothing here is a finished course.

## What it runs on

The same self-contained static package that a learning platform or an ordinary website would
receive. Asset paths are relative and the player routes on the URL hash, so it works from any
directory on any static host with no server rewrite rules and no build step. GitHub Pages is one
such host and nothing here is special-cased for it.

Progress is kept in the browser. There is no server, no account and no tracking of any kind in this
build, so clearing site data resets the course.

## Publishing a new version

Build the site in the course project and replace the contents of this repository with the output,
keeping `.nojekyll`. Pages redeploys on push.
