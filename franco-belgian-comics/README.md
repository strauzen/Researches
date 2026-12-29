# Franco-Belgian comics, decade by decade

**Page:** <https://strauzen.github.io/researches/franco-belgian-comics/>

Who are the major Franco-Belgian comics authors of each decade, and which series made them matter? The list has 104 authors and 92 series, plus 5 provisional works from the 2020s and 7 authors whose sales could not be verified. Sources are frozen at 29 December 2026.

## Selection rules

An author is in if they pass at least one test. More passes mean more weight.

| Test | Bar |
|---|---|
| Honours | On 3 of 6 lists: Angoulême Grand Prix, Grand Prix Saint-Michel, Angoulême best album, Eisner Hall of Fame, a Brussels comic mural, *1001 Comics You Must Read Before You Die*. One is enough if the key work predates 1945. |
| Sales | 3 million copies of a series or shared universe they created or mainly drew. The page lets readers raise this to 5, 10 or 20 million. |
| Influence | Named as an influence by 10 later authors on Lambiek's Comiclopedia, across at least three decades. |
| Popularity | On 4 of 5 top 100s: BDGest, SensCritique, Babelio, Goodreads, Moustique. |

- **Scope:** French and Belgian authors, authors whose key work first appeared in French, and other Europeans adopted by the scene through a Grand Prix or BDGest's Franco-Belgian top 100. No manga or American comics.
- **Roles:** writers, artists and writer-artists. Colourists and assistants would have to pass on their own account.
- **2020s:** works launched since 2020 need two of three early signals: 200,000 copies sold, a place on one of the fan lists, or a major prize (Angoulême, ACBD critics, Fnac France Inter). They are provisional and not in the total.
- **Decade:** authors are filed by the decade their landmark series began.

## Known limits

- Sales are publisher, press or fan-forum claims from different years, rarely audited. *Valérian* ranges from 2.5 to 10 million depending on the source. The page uses 5.
- No reliable sales figure was found for *Achille Talon*, *Cubitus*, *Nero*, *Les Femmes en blanc*, *Rahan* or *Les Petits Hommes*. Their authors are listed as unverified.
- The *Sillage* figure of 1.9 to 2.9 million is an estimate by Gemini, extrapolated from the available data. It is below the bar, so the series is under "Just missed".
- Some Comiclopedia pages could not be read. Those authors show influence as "Not checked".
- Only 50 of SensCritique's 100 entries could be read, so popularity counts are minimums.
- Working years, and the years others continued a series, are approximate.

The sales sources are linked in the page and listed in [`src/data.js`](src/data.js).

## Rebuild

```
node src/build.mjs
```

Needs Node 21 or later and no packages. Edit `src/data.js` for the research and `src/template.html` for the page.
