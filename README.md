# Time to Shine ✨

Small web projects I've designed and built: a shelf of thrifted books, my design notes, and a few tools for life around the Carbon Design System. Click a picture to try it.

<table>
<tr>
<td width="50%" valign="top">
<a href="https://kritvi-bhatia17.github.io/time-to-shine/carbon-wrapped/"><img src="docs/screenshots/carbon-wrapped.jpg" alt="Screenshot of Carbon Year Wrapped"></a>
<br><b><a href="https://kritvi-bhatia17.github.io/time-to-shine/carbon-wrapped/">Carbon Year Wrapped</a></b><br>
A 2026 look back at what Carbon shipped, then your own year.
</td>
<td width="50%" valign="top">
<a href="https://kritvi-bhatia17.github.io/time-to-shine/books/"><img src="docs/screenshots/books.jpg" alt="Screenshot of Books I judged by their covers"></a>
<br><b><a href="https://kritvi-bhatia17.github.io/time-to-shine/books/">Books I judged by their covers</a></b><br>
My thrifted books as a pile you can shuffle, tidy or group by genre.
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://kritvi-bhatia17.github.io/time-to-shine/gist/"><img src="docs/screenshots/gist.jpg" alt="Screenshot of Gist"></a>
<br><b><a href="https://kritvi-bhatia17.github.io/time-to-shine/gist/">Gist</a></b><br>
My design notes, with the original notebook pages. Two looks: Manila and Linen.
</td>
<td width="50%" valign="top">
<a href="https://kritvi-bhatia17.github.io/time-to-shine/carbon-mapper/"><img src="docs/screenshots/carbon-mapper.jpg" alt="Screenshot of Carbon component mapper"></a>
<br><b><a href="https://kritvi-bhatia17.github.io/time-to-shine/carbon-mapper/">Carbon component mapper</a></b> <code>WIP</code><br>
Matches an existing interface to Carbon components. Includes a browser extension and a Figma plugin. An independent helper, not an official IBM or Carbon tool.
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://kritvi-bhatia17.github.io/time-to-shine/feedback-form/"><img src="docs/screenshots/feedback-form.jpg" alt="Screenshot of How am I doing?"></a>
<br><b><a href="https://kritvi-bhatia17.github.io/time-to-shine/feedback-form/">How am I doing?</a></b><br>
A playful peer feedback form that sends answers to Notion.
</td>
</tr>
</table>

## Sandbox

<table>
<tr>
<td width="50%" valign="top">
<a href="https://kritvi-bhatia17.github.io/time-to-shine/carbon-recap/"><img src="docs/screenshots/carbon-recap.jpg" alt="Screenshot of Carbon recap"></a>
<br><b><a href="https://kritvi-bhatia17.github.io/time-to-shine/carbon-recap/">Carbon recap</a></b><br>
Any GitHub user's Carbon Design System activity, year by year. Add <code>#username</code> to the link to open it directly.
</td>
<td width="50%" valign="top">
<a href="https://kritvi-bhatia17.github.io/time-to-shine/carbon-year/"><img src="docs/screenshots/carbon-year.jpg" alt="Screenshot of Carbon year and goals"></a>
<br><b><a href="https://kritvi-bhatia17.github.io/time-to-shine/carbon-year/">Carbon year and goals</a></b><br>
A 2026 reflection compared with 2025, plus draft 2027 goals. Also takes <code>#username</code>.
</td>
</tr>
</table>

## Run it locally

```sh
git clone https://github.com/Kritvi-bhatia17/time-to-shine.git
cd time-to-shine
python3 -m http.server
```

Then open http://localhost:8000/books/ (or any other folder name).

## Notes

- Books live in `books/books.json`, covers in `books/covers/`.
- Design notes live in `gist/notes.json`.
- The root `index.html` and `silly.html` redirect to `feedback-form/` so earlier shared links keep working.
