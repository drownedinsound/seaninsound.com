# Type scale, hierarchy and spacing for social cards

> **Update, 4 Dec 2026 (second pass, Carousel A).** Sections 2, 3, 10 and 13 quote the first-pass sizes. Section 16 at the end supersedes them: two font families, larger display sizes, and fixed title spacing. brand.json `layout_scale` holds the current numbers.


Added 4 Dec 2026 after the first Bandcamp Friday carousel used about eight unrelated headline sizes and left the lower third of several cards empty. Applies to feed cards (1080x1440) and carousels. `brand.json` carries the same numbers under `layout_scale`. If this file and `brand.json` disagree, `brand.json` wins.

Fonts below are the stand-ins (Abril Fatface, Playfair Display). The ratios and spacing hold when the licensed Abril Text and Alternate Gothic No2 arrive, but re-check the tracking by eye on the real files.

## 1. The rule in one line

One ratio makes every size. Each card has one hero, at most four sizes, and every gap is a multiple of 8.

## 2. The scale (feed card, 1080 wide)

Ratio about 1.5 (a "perfect fifth"), rounded to multiples of 8. A steep ratio suits a phone: the jumps stay obvious when the card is shown about 390 points wide.

| Role | Size | Face | Leading | Tracking |
|---|---|---|---|---|
| Hero number or word | 224 | Abril Fatface | 0.95 | -0.02em |
| Number | 144 | Abril Fatface | 1.0 | -0.01em |
| Headline | 96 | Abril Fatface | 1.05 | -0.01em |
| Subhead or figure in a table | 64 | Abril Fatface | 1.1 | 0 |
| Body | 40 | Playfair Display | 1.45 | 0 |
| Label (capitals) | 32 | Abril Fatface | 1.2 | +0.12em |
| Note (italic aside) | 32 | Playfair Display italic | 1.45 | 0 |
| Source, footnote | 24 | Playfair Display italic | 1.4 | 0 |

- Never set body below 32px on a card. Footnotes at 24px are the floor, and only for sources.
- If it does not fit, cut words or split across two cards. Do not shrink type.
- Do not invent a size between steps. If two sizes are within about 25% of each other, pick one.

## 3. Hierarchy

1. **One hero per card.** The biggest thing is the one thing a thumb-scroller must take in. Everything else is at least one step smaller (a factor of 1.5 or more).
2. **Four sizes per card at most**, three is better. A typical card: label 32, headline 96 or number 144, body 40, source 24.
3. **Contrast does the work.** Size first, then weight, then pink against paper. If more than one thing is big, bold and pink, nothing is.
4. **Reading order is top left to bottom right.** The logo is first by position, so give the hero enough size to win.
5. **Pink is for emphasis only.** One pink idea per card, plus the label.
6. **Squint test.** Blur the card or shrink it to about 20% of its size (roughly feed size). The hero and the second thing must still be clear. If three things compete, remove one.

## 4. Spacing and proximity

- Base unit 8px. Every gap, margin and size is a multiple of 8.
- Space inside a group: 8 to 24px. Space between groups: 48 to 72px. Between-group space is at least twice the within-group space, so grouping reads before anyone reads a word. Proximity can override colour and shape when people decide what belongs together.
- Margin 60px all round, left aligned. Grid in section 4a. Align the left edge of every text block and bar to the margin.
- Label sits 24px above its content. Source sits at the bottom margin.
- Fill the card on purpose. If more than a quarter of the card is empty, make the hero bigger or anchor the body block to the bottom, instead of leaving it floating.
- Logo: 96px wide, top left, attribution only (section 13). The stacked mark is about 127px tall, so the content zone starts at y = 248 (logo bottom at 187, then a 64px gap).

## 4a. The grid, and how type sizes sit on it

A grid is two things working together: columns that decide widths, and a baseline unit that decides heights. Swiss-style modular grids (Müller-Brockmann, Gerstner, Ruder) hang every decision off both, so sizes relate to each other because they share one structure.

**Columns (feed card, 1080 wide):** 60px margins leave 960px. Six columns with 24px gutters gives columns of **140px**. Widths you can use:

| Columns | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Width px | 140 | 304 | 468 | 632 | 796 | 960 |
| Left edge of the next column | 224 | 388 | 552 | 716 | 880 | none |

**Baseline:** 8px. Leading and gaps are multiples of 8. Body at 40px with leading 1.45 is 58px, so round lines to 56 (7 units) or 64 (8 units) when stacking blocks.

**How to size type on the grid**

- **Width follows the grid, size follows the scale.** Pick a size from the scale (section 2), then give the block a whole number of columns. Never set a width in pixels by eye.
- **Hero and headline: 5 or 6 columns.** Body text: 4 or 5 columns (796px at most), which keeps lines short enough to scan on a phone.
- **A number and its label share a column edge.** Put the label in 2 columns and the figure in the 4 beside it, so the figure always starts at x = 388 and the label at x = 60.
- **Two-up layouts are 3 + 3 columns** (468 each, gutter between). If a figure is wider than 468px at its size, use 2 + 4 instead, or drop to the next size down.
- **Bars and dot grids snap to columns.** A full-width bar is 960px. A bar for a fraction of it is measured against 960, and the scale is stated on the card.
- **Dots and repeated units:** make the pattern fill the full 960px (or an exact number of columns) so the right edge lines up with the margin. Do not pick a dot size by eye: set the gap (16px), let the dots share the rest equally. 20 across with 16px gaps gives dots of 32.8px and a right edge exactly on the margin. The first Bandcamp carousel used 30px dots and stopped 56px short.
- **One alignment per card.** Everything hangs from the left margin. Do not centre some blocks and left-align others.
- **Vertical modules:** think of the content zone (y = 248 to 1380) as about 17 rows of 64px. Place the label, headline, body and source on row lines. Spread blocks across the zone instead of stacking them all at the top.
- **Logo and grid:** the logo is 240px wide, so it sits in columns 1 and 2 (304px), with a gap of 64px to its right.

**Sizes relate to each other** through the scale ratio (1.5), and to the page through the grid (columns and baseline). If a size is not in the scale or a width is not in the column table, it is off-grid. Fix it or justify it in writing on the card spec.

## 5. Tracking, kerning and leading

(Added alongside the grid work. A smaller topic than the grid, kept short.)

- **Order:** set tracking for the whole line first, then fix single pairs by eye, and keep the pair fixes small. Over-kerning looks as bad as none.
- **Display type needs tighter spacing than body.** White space looks bigger as type grows, so tighten tracking and leading at 64px and above. Headlines are set close to solid (leading 0.95 to 1.1). Body keeps 1.4 to 1.5.
- **Capitals need air.** Labels in capitals get +0.08 to +0.12em tracking. Never track lowercase body.
- **Numbers and currency:** check the pairs around £, 1, 4, 7 and decimal points at 144px and above. Fix any gap that reads as a space.
- **Look at three-letter groups.** If every trio of letters in a headline looks evenly spaced, the kerning is right.
- **Short lines need the most care.** The fewer words, the more any bad pair shows.
- Set leading by hand per text block. Do not trust a default.

## 6. Checks before a card goes out

1. Count the sizes on the card. More than four, fix it.
2. Find the hero. If you cannot point to it in one second, enlarge it or remove a rival.
3. Squint test at about 20% size.
4. Every gap a multiple of 8, every text block on the left margin.
5. Nothing smaller than 24px, and nothing but a source at 24px.
6. Group check: is the space between groups at least twice the space inside groups?
7. Capitals only on labels, sentence case everywhere else.
8. Prune: read it aloud and cut one more word.
9. Cover: 100-pixel greyscale test.
10. Read the headlines alone in order: do they tell the story?
11. Search the public item for internal notes (section 14).
12. Each claim slide answers who, what, compared to what, on what occasion and how sure, on its own (section 15b).
13. Terms defined at first use; fallacy check done (sections 15c, 15e).
14. Render and look at it before showing anyone.

## 7. What the research did not settle

- No source gave a single canonical list of explanatory-journalism rules, and none covered apples-to-oranges or denominators directly. Section 15 combines the nearest sources with judgement. The fallacy list is a working checklist, not a complete taxonomy.

- Narrative and music-design guidance comes mostly from practitioner articles and a few primary sources (Segel and Heer, Duarte, Knaflic). The engagement statistics quoted on marketing blogs (for example swipe-through uplifts) are vendor claims and are not used here.

- No official Instagram minimum text size exists. Vendor blogs disagree (about 28px and up for body, 40 to 55px for headers) and some mix pixels with points. Our numbers come from the scale above and the squint test, not from a published standard.
- No source gives numeric tracking or leading rules for display type. The values here are starting points. Adjust by eye.
- The kit PDF says 1080x1440 and the Refresh Brief says 1080x1350 "(check the grid crop)". Decision still open. The scale holds for either, but the vertical positions in section 4 assume 1440.

## 8. Narrative: a carousel is one story, not ten cards

A carousel is the most author-driven format there is: the reader can only swipe forward, so order, pace and the swipe cue are the designer's job.

1. **Write the big idea first, in one sentence**, before any slide. For the Bandcamp carousel: buying the album you love pays the artist far more than streaming it. If a slide does not serve that sentence, cut it.
2. **Storyboard on paper, then check the headlines alone.** Read only the headline of each slide in order. They must tell the whole story (horizontal logic). Everything on a slide must back up its own headline (vertical logic).
3. **Arc: hook, what is, what could be, complication, action, question.** Duarte's sparkline keeps people engaged by alternating "what is" and "what could be". Make that contrast visible, not just written.
4. **Use one visual device to carry the alternation.** Bandcamp carousel: black pages = streaming (what is), full-bleed pink pages = buying (what could be). The reader feels the shift before reading it. Pink pages use ink and paper only, never pink on pink, and the black logo.
5. **Rhythm is repetition plus variation.** Repeat the system (same grid, same scale, same logo place, same arrow) so it feels like one thing. Change one thing on purpose (page colour, a hero number, the poster-style cover) so it does not go flat. Pure sameness loses interest.
6. **One idea per slide.** If a slide needs two, split it.
7. **Swipe cue bottom right**, where the thumb moves and the direction of travel points. A "Swipe" word on the cover, a bare arrow on slides 2 onward, no arrow on the last three.
8. **Put the question high and the answer low.** On number slides the setup sits under the logo and the hero number sits low, so the eye travels down to the payoff. If the gap between them looks empty, the hero is too small: scale it up.
9. **End on a genuine question** (DiS voice), after the sources.

## 9. Pruning: cut like a bonsai

Controlled studies find shorter headlines get more attention (longer investor-headline and paper titles got fewer views). The evidence on social sharing is mixed, so treat this as a strong default, not a law.

- Cover headline: six words or fewer if possible, ten at the very most.
- Every slide: delete any word that does not change the meaning. Then delete another.
- Delete dates and labels that time-stamp a post that should still make sense next week, unless the date is the point. (The Bandcamp cover lost "4 Dec". Slide 8 keeps the deadline because it is the call to action.)
- Drop a label if the headline already says it. Labels are for signposting only (Streaming, Buying).
- Prefer the short word. "Pays" over "earns", "buy" over "purchase".
- Numbers as numerals. Qualifiers go in the note or source line, not the headline.
- Check by reading aloud. If you stumble or breathe mid-line, cut.

## 10. Capitalisation

Research mostly finds all capitals harder to read than lowercase, because capitals flatten word shapes. Stanford's accessibility guidance says use them sparingly. The evidence on title case versus sentence case is mixed and mostly style-guide opinion, so the rule below is about consistency.

1. **Sentence case for everything you read:** headlines, subheads, body, notes, sources, buttons. Capital for the first word, proper nouns and nothing else. UK editorial practice, and it avoids the title-case question of which small words to capitalise.
2. **ALL CAPITALS only for labels**: short tracked signposts of four words or fewer (STREAMING, BUYING, WHO OWNS THE MUSIC) and the swipe cue. Tracked +0.12em.
3. **Never** use capitals for a full sentence, a number, a question, or for emphasis. Emphasis comes from size, weight or pink.
4. **No Title Case anywhere.** Not in headlines, not in names of things we invent ("Major label, advance repaid").
5. **Proper nouns keep their capitals**: Bandcamp Friday, Spotify, Drowned in Sound, the CMA. Spell out the first use on a source slide.
6. **Type the words in sentence case and let CSS or the design tool apply capitals** (text-transform: uppercase) so screen readers do not spell out the letters and the text can be changed back.
7. **Headline ends with its punctuation** (question mark if it is a question, full stop if it is a statement). Labels have none.

## 11. Rules borrowed from album covers and gig posters

These fit the kit (flat colour, bold type, restraint) better than generic web advice.

- **One idea in one symbol (Peter Saville).** Joy Division's pulsar, New Order's floppy disk. The cover of a carousel is a poster: one symbol, one short line. The Bandcamp cover is a huge pink record beside one tiny dot, a record against a single stream.
- **Let the picture do the talking.** Saville's Blue Monday sleeve carried no band name or title. If the image says it, the type can be less.
- **One or two colours and outrageous type (Reid Miles, Blue Note).** Contrast of black and white, type as an image. Our pink, black and paper do this. Do not add a fourth colour to solve a layout problem.
- **Design for the thumbnail first.** A cover that works small works large. Test at about 100 pixels wide and in greyscale. One focal point. Text either large and bold or left out. Thin and script faces vanish.
- **Fix the hierarchy before the decoration (gig posters).** Settle what is read first, second, third. Squint at it. The practical information (what, when, where) goes in a plain, highly legible face with strong contrast.
- **Restraint beats trying to make everything stand out.** Limited colour, limited type, no texture tricks on top of the system.
- **Constraint is a style.** Blue Note's one-or-two-colour covers came from a small budget. Flat colour and no gradients are our version.
- Not carried over: screen-print texture and halftones. The kit says flat colour only.

## 12. The cover

1. One symbol, one short line, one swipe cue.
2. The image takes about half the card. The headline sits low and left, the swipe cue bottom right.
3. No date, no source line, no label unless it earns its place.
4. Must pass the 100-pixel greyscale test: can you still tell it is a big shape and a short question?
5. Do not repeat the cover headline on slide 2. Slide 2 starts the evidence.

## 13. Logo

The logo is attribution, not a headline. On cards it is **96px wide**, top left, 60px from the edges (the stacked mark is then about 127px tall). Use the black logo on pink pages and the pink logo on black. Decided by Sean on 4 Dec 2026. This replaces the earlier 240 to 300px rule, which made the logo the first thing seen.

## 14. Public versus internal

Never put internal notes on anything public. That covers slide text, alt text, captions, web pages, file names and HTML comments that outsiders can see.

- No "Sean to check", "TODO", "VERIFY", "draft", "unconfirmed, ask", names of internal people or tools, or working notes.
- Evidence labels written for readers are fine and encouraged: estimate, reported, illustration, a named source and an as-of date.
- Anything still to be checked goes in an internal note and in the message to the person approving. A claim that has not been checked does not go on the public item.
- Before showing or exporting anything public, search it for internal notes: names, "check", "todo", "verify", "draft", square brackets, and HTML or CSS comments.

## 15. Copy and storytelling rules (journalism and argument)

Added 4 Dec 2026 after the first Bandcamp carousel left out "album" before "download" and never named Bandcamp Friday. Sources in the list below. Where a source gave no rule, the line says so.

### 15a. Build the story like a feature

1. **Lede (cover):** the hook. One symbol, one short line.
2. **Nut graf (slide 2):** a promise to the reader about what the story will deliver, plus the theme and the terms. Slide 2 must say what we are about to find out and define the test, so a reader who skipped nothing knows why they are swiping.
3. **Body in descending importance (inverted pyramid):** the most important fact comes first, then the next, with the narrative running through it (the hourglass blend). Do not save the best number for the end.
4. **Kicker (last slide):** a closing line that points forward, here a question and a call to action, after the sources.
5. **Each slide adds exactly one new thing** and hands over to the next. Use the connective words journalists use: "Those 200 streams", "Now", "But", "So". A reader should feel the join.
6. **Each slide must also work alone.** Someone who lands on slide 5 from a share must still know who, what and when. Name the subject on every slide that makes a claim.

### 15b. Self-contained test (the five questions)

For any slide that makes a claim, a stranger must be able to answer from that slide alone:

- **Who?** (an artist who releases their own music, not just "the artist")
- **What?** (an album download, not "a download", which can be one song)
- **How much, and compared to what?** (state the thing being compared and the unit)
- **When or on what occasion?** (Bandcamp Friday, named, not just "today")
- **How sure are we?** (about, estimate, illustration)

Pruning rule, amended: cut any word that does not change the meaning. **Never cut a word that stops a wrong reading.** "Album" before "download" and "Bandcamp Friday" are such words.

### 15c. Plain words (the curse of knowledge)

- You cannot easily imagine not knowing what you know. Assume the reader is smart and new to the subject.
- **Define every term at first use, in plain words, on the slide where it first appears:** album download, an artist who releases their own music, signed to a major label, advance (money paid up front, taken back from earnings).
- Prefer a plain phrase to a term of art. If the term is needed later, use it only after it has been defined.
- Test on one real person who does not work in music. Read the slide aloud to them. Where they pause, rewrite.

### 15d. Argument: claim, grounds, warrant, qualifier, rebuttal (Toulmin)

Write these five lines down before the first slide.

- **Claim:** buying the album you love does more for the artist than streaming it.
- **Grounds:** the numbers (200 streams pay about 40p to 70p, one album download pays about £12).
- **Warrant:** the unstated step linking grounds to claim. Say it on the sources slide: we compare what an artist receives, not the value of listening.
- **Qualifier:** about, an estimate, an illustration, mostly. The words that stop the claim over-reaching.
- **Rebuttal:** the strongest objection, answered. For example: "streams can be repeated, and one fan can play an album more than 20 times". Put the answer in the story, not only in the notes.

### 15e. Fallacy check before anything goes out

- **False dichotomy:** do we imply the only options are buy or stream? Offer "as well as". Keep streaming; buy the ones you love.
- **Cherry-picking:** did we pick the case that flatters the point? Show the range and the other artist types.
- **Hasty generalisation:** are we drawing a broad claim from one rate or one model? Say "in our model" and call modelled figures illustrations.
- **Apples to oranges:** state the unit on both sides (200 streams of a ten-track album versus one album download) and "compared to what?" in the slide. A purchase and a stream are different things; we compare what the artist receives.
- **Misleading precision:** round modelled numbers to two significant figures (about 40p to 70p, not 41p to 68p). Keep exact figures for facts taken from a source. Do not present a precise-looking number that rests on one rough input.
- **Headline outruns the data:** the headline must claim no more than the chart or number shows (a well-made chart can still mislead through its title).
- **Appeal to guilt:** hope over guilt. Never shame a listener for streaming.
- **Naming people:** no claim about a named person without a primary source and a right of reply.

## Sources

- Nielsen Norman Group, principles of visual design: https://www.nngroup.com/articles/principles-visual-design/
- Nielsen Norman Group, Gestalt proximity: https://www.nngroup.com/articles/gestalt-proximity/
- Smashing Magazine, typographic hierarchies (2022): https://www.smashingmagazine.com/2022/10/typographic-hierarchies/
- Interaction Design Foundation, visual hierarchy: https://ixdf.org/literature/topics/visual-hierarchy
- Interaction Design Foundation, grid systems: https://ixdf.org/literature/article/how-to-use-grid-systems
- Adobe, adjusting letter spacing: https://www.adobe.com/learn/indesign/web/adjust-letter-spacing
- Poynter, the fine art of kerning: https://www.poynter.org/reporting-editing/2003/the-fine-art-of-kerning
- Contentdrips, Instagram carousel size and format (vendor blog, treat as a starting point): https://contentdrips.com/blog/2026/05/instagram-carousel-size-format/
- Segel and Heer, Narrative Visualization: Telling Stories with Data (2010): https://idl.uw.edu/papers/narrative
- Duarte, the secret structure of great talks (sparkline): https://www.duarte.com/resources/secret-structure-great-talks/
- Knaflic, Storytelling with Data (big idea, storyboarding, horizontal and vertical logic): https://www.oreilly.com/library/view/storytelling-with-data/9781119002253/
- Smashing Magazine, compositional flow and rhythm: https://smashingmagazine.com/2015/04/29/design-principles-compositional-flow-and-rhythm
- Stanford accessibility, all caps: https://uit.stanford.edu/accessibility/learn-about/typography/all-caps
- USA.gov, the case for sentence case: https://cms.usa.gov/blog/2023/09/making-the-case-for-sentence-case
- Reid Miles and Blue Note: https://en.wikipedia.org/wiki/Reid_Miles and https://www.creativebloq.com/computer-arts/design-icon-blue-note-12059819
- Peter Saville: https://www.dezeen.com/2021/10/11/factory-records-sleeves-peter-saville-interview/ and https://10magazine.com/the-peter-saville-effect/
- Cover art at thumbnail size, CD Baby: https://diymusician.cdbaby.com/music-career/cover-art-best-practices/
- Gig poster hierarchy and restraint, Adobe: https://www.adobe.com/express/learn/blog/poster-layout-design
- Headline length and attention, Harvard Chan School: https://hsph.harvard.edu/health-communication/news/lessons-learned-keep-your-headlines-simple-stupid/
- Poynter, the nut graf (Chip Scanlan): https://www.poynter.org/archive/2003/the-nut-graf-part-i/
- NPR Training, nut graf and lead duos: https://www.npr.org/sections/npr-training/2025/05/29/g-s1-64764/nut-graf-and-lead-duos-that-point-readers-in-the-right-direction
- Purdue OWL, the inverted pyramid: https://owl.purdue.edu/owl/subject_specific_writing/journalism_and_journalistic_writing/the_inverted_pyramid.html
- Poynter, civic clarity in your writing (Roy Peter Clark, jargon and translation): https://www.poynter.org/reporting-editing/2020/20-questions-toward-achieving-civic-clarity-in-your-writing/
- Purdue OWL, Toulmin argument: https://owl.purdue.edu/owl/general_writing/academic_writing/historical_perspectives_on_argumentation/toulmin_argument.html
- UTSA, Toulmin model (rebuttal and backing): https://www.utsa.edu/twc/documents/Toulmin_Model_of_Argumentation.pdf
- Science Learning Hub, common logical fallacies: https://www.sciencelearn.org.nz/image_maps/common-logical-fallacies
- Scribbr, hasty generalisation versus anecdotal evidence: https://www.scribbr.com/frequently-asked-questions/difference-between-the-hasty-generalization-fallacy-and-anecdotal-evidence-fallacy/
- Ethical Journalism Network, data journalism: https://ethics.journalists.org/topics/data-journalism/
- Tableau, how to spot misleading charts (SCAM: source, chart, axes, message): https://www.tableau.com/blog/how-spot-misleading-charts-review-message
- Josef Müller-Brockmann, Grid Systems in Graphic Design (1961), as described by the sources above. Not read directly.


## 16. Type families and title spacing (supersedes the sizes above)

Decided on Carousel A, 4 Dec 2026, after the real licensed fonts were used. Sean has licensed every kit font for all usage.

**Two families per card, plus the logo.**
- Alternate Gothic No2: titles, numbers, hero figures, labels, the swipe cue and row names.
- Abril Text (regular, italic, bold): every sentence, note, source and row label.
- Druk XX Cond Super: the logo only. Too tight for text.
- Flash SB and the magazine headline faces (BT Super Seventy, Becker Gothics, Megascope and others) are magazine faces. Keep them out of carousels. A third family reads as a third voice.

**Scale (ratio 1.5, 8px unit).**
| Role | Font | Size | Leading | Tracking |
|---|---|---|---|---|
| Hero number | Alternate Gothic | 288 | 0.9 | -0.02em |
| Headline | Alternate Gothic | 144 | 152px | 0 |
| Number | Alternate Gothic | 144 | 1.0 | -0.01em |
| Subhead and row figures | Alternate Gothic | 80 | 1.1 | 0 |
| Label and swipe cue (caps) | Alternate Gothic | 48 | 1.0 | +0.06em |
| Body | Abril Text | 40 | 1.45 | 0 |
| Note | Abril Text italic | 32 | 1.45 | 0 |
| Source | Abril Text italic | 24 | 1.4 | 0 |
A condensed face needs more size than a normal one: the same visual weight as 96px Abril is about 144px Alternate Gothic.

**Grid (unchanged).** 1080x1440, 60px margin, six 140px columns, 24px gutters, spans 140, 304, 468, 632, 796, 960. Logo 96px top left, content starts at y = 248, content ends at y = 1380.

**Title spacing.**
1. Two layouts only. Statement slides: title and support text anchor to the bottom margin together. Number slides: label and setup at y = 248, hero at the bottom. Nothing floats mid-card.
2. The gap under a headline is half its size: 72px under 144px, 48px under 96px.
3. Balanced line breaks (text-wrap: balance), no orphan word, at most four lines. If it runs to five, shorten the words.
4. Leading on headlines is 1.05, snapped to an 8px multiple (152px).
5. Optical left edge: Alternate Gothic has side bearing, so pull it left (-6px headline and number, -12px hero) to line up with the logo and body.
6. Space before a hero is at least 40px so a setup line never touches the figure.
7. Check every card against the source line: nothing may pass y = 1380.


## 17. What other carousels do (read 4 Dec 2026)

Five carousels read in full (expert.pitch 8 slides, redonadida 10, yoursocialteam 9, marketingharry 10, cassie.schoonover 16) and two in part (capsule.world, mymind: first 4 or 5 slides only). They are practitioner accounts about carousels, so their size and algorithm claims are reported, not confirmed.

**Story shape.** Hook, transition, tease, climax, action. Slide 1 stops the scroll. Slide 2 says what you gain or avoid, or why we are qualified. The middle slides give one point each, revealing bit by bit. Then the aha moment. Then one clear ask. It is attention, interest, desire, action.

**Hook.** The cover gets most of the effort. It makes a curiosity gap with stakes ("I can tell if your carousel will flop in 3 seconds"). One reader on redonadida's post pushed back that a brilliant hook with an average body teaches people not to trust the next one. So the cover promise has to be paid off by slide 3.

**Ending.** Restate the idea in one line, make one ask, and tie sharing to a person: "Send this to a friend who still centres everything." "Save this post for later." Use the caption for the rest.

**Orientation.** Number the points ("1.", "ONE") or show a counter (3/8, top right). Handle top left. "Swipe" bottom right. Our bare arrow does the same job.

**Continuity.** The strongest carousels feel like one canvas. cassie keeps one photo on every slide, with the subject fixed low and the words high, so only the text changes. expert.pitch and yoursocialteam run a line and a dot across the swipe edge, so the finger movement completes the picture. Ours could carry the dot grid or the record across slides.

**Contrast.** expert.pitch splits each slide: grey "don't" above, accent "do" below, a thin rule between, one focal point in each half. Four colour roles: text, accent, highlight, space.

**Sizes quoted.** On a 1080 canvas, headline 80pt or more and body 30pt or more (redonadida), or 50 and 14 (marketingharry). They disagree. Ours (144 headline, 40 body) clears both. Body stays at 32 or more, and 24 is for sources only.

**Canvas.** Two practitioners call 1080 x 1440 (3:4) the best size, one allows 1350. This supports 1440. marketingharry claims a cover safe zone of 180px top and bottom, 50px left and 120px right, because covers are cropped in the Reels tab. We have not tested it.

**Sources on the slide.** mymind credits the source on every slide, and the caption says where the quotes came from. A comment on it: "I appreciate the sources. That is too rare on social media" (328 likes). It fits our rule that every number carries its source.

**Interactive formats.** Hold-the-dots-and-slide, follow-the-line, swipe-to-zoom and swipe-to-reveal are claimed to raise time on post. Worth testing once, for example revealing the answer number across the final slides.

**Not adopted.** Highlighter boxes behind words (text never sits inside a shape). Comment-a-keyword DM funnels (not our voice, and their 25K comments are automation, so their engagement numbers are not comparable). Handwritten display fonts (a third voice).
