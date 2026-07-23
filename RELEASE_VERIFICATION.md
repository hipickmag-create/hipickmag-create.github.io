# Release Verification Evidence

Generated on: 2026-07-23 UTC

## npm ci
```text
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm.

up to date, audited 1 package in 381ms

found 0 vulnerabilities
```

## npm run verify:final
```text
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm.

> ae-motion-recipe@0.1.0 verify:final
> npm run build && npm run verify:pages && npm run check:links && npm run check:http

npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm.

> ae-motion-recipe@0.1.0 build
> node scripts/build.mjs

Built 2 static files, chapter index, and 71 recipe pages to /workspace/hipickmag-create.github.io/dist
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm.

> ae-motion-recipe@0.1.0 verify:pages
> node scripts/verify-pages.mjs

Verified dist/index.html and root index.html exist.
Verified dist/chapter.html and root chapter.html exist.
Verified all 71 recipe HTML pages exist under both root recipes/ and dist/recipes/.
Verified every chapter.html link points to an existing file.
Verified index.html navigation targets generated pages.
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm.

> ae-motion-recipe@0.1.0 check:links
> node scripts/check-links.mjs dist

Checked 73 HTML files under /workspace/hipickmag-create.github.io/dist; all internal links resolve.
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm.

> ae-motion-recipe@0.1.0 check:http
> node scripts/check-http-status.mjs dist

Checked 74 generated HTML routes over HTTP; no 404 responses.
Checked 75 internal asset/link routes over HTTP; all returned 200.
```

## dist top-level listing
```text
dist/chapter.html
dist/index.html
dist/recipes/01-float.html
dist/recipes/02-wiggle.html
dist/recipes/03-swing.html
dist/recipes/04-bob.html
dist/recipes/05-vibration.html
dist/recipes/06-decay-shake.html
dist/recipes/07-loop-cycle.html
dist/recipes/08-ping-pong.html
dist/recipes/09-loop-in-out.html
dist/recipes/10-infinite-spin.html
dist/recipes/11-scale-pulse.html
dist/recipes/12-opacity-blink.html
dist/recipes/13-bounce.html
dist/recipes/14-elastic-pop-in.html
dist/recipes/15-squash-stretch.html
dist/recipes/16-overshoot.html
dist/recipes/17-inertia.html
dist/recipes/18-damped-oscillation.html
dist/recipes/19-layer-follow.html
dist/recipes/20-delay-follow.html
dist/recipes/21-trail.html
dist/recipes/22-auto-chain.html
dist/recipes/23-null-tracking.html
dist/recipes/24-chain-motion.html
dist/recipes/25-random-position.html
dist/recipes/26-random-rotation.html
dist/recipes/27-random-scale.html
dist/recipes/28-random-opacity.html
dist/recipes/29-seed-random.html
dist/recipes/30-random-delay.html
dist/recipes/31-ease-speed-ramp.html
dist/recipes/32-time-remap-loop.html
dist/recipes/33-partial-slow-mo.html
dist/recipes/34-frame-hold.html
dist/recipes/35-time-delay.html
dist/recipes/36-auto-loop-start.html
dist/recipes/37-number-increase.html
dist/recipes/38-counter.html
dist/recipes/39-d-day-counter.html
dist/recipes/40-timecode.html
dist/recipes/41-random-word-cycle.html
dist/recipes/42-typing.html
dist/recipes/43-audio-scale.html
dist/recipes/44-audio-rotation.html
dist/recipes/45-audio-wiggle.html
dist/recipes/46-spectrum-link.html
dist/recipes/47-beat-pulse.html
dist/recipes/48-audio-delay.html
dist/recipes/49-clamp.html
dist/recipes/50-slider-control.html
dist/recipes/51-checkbox-control.html
dist/recipes/52-angle-control.html
dist/recipes/53-posterizetime.html
dist/recipes/54-value-at-time.html
dist/recipes/55-camera-shake.html
dist/recipes/56-handheld-feel.html
dist/recipes/57-auto-parallax.html
dist/recipes/58-spring-follow.html
dist/recipes/59-typing-cursor.html
dist/recipes/60-auto-blink.html
dist/recipes/61-loading-spinner.html
dist/recipes/62-button-hover.html
dist/recipes/63-scroll-animation.html
dist/recipes/64-reels-word-pop.html
dist/recipes/65-subtitle-slide-up.html
dist/recipes/66-kinetic-typo-basic.html
dist/recipes/67-logo-reveal.html
dist/recipes/68-card-slide-in.html
dist/recipes/69-button-press.html
dist/recipes/70-cheat-sheet.html
dist/recipes/71-combination-preset.html
dist/styles.css
```

## dist recipe count
```text
71
```

## chapter recipe link integrity
```text
recipeLinks=71
uniqueRecipeLinks=71
missing=[]
```

## absolute root path scan
```text
No root-absolute path matches found.
```

## generated non-ASCII HTML filename scan
```text
No non-ASCII generated HTML filenames found.
```

## JSON integrity
```text
recipes=71
chapters=10
duplicateIds=0
missingRefs=0
orphanRecipes=0
```
