# Time to Shine ✨

Things I've designed and built for work and for fun. You'll find Carbon Design System projects, my thrifted books, design notes and a feedback form, with a few experiments in the Sandbox. Pick a card and have a play.

<table>
<tr>
<td colspan="2" valign="top" align="left">
<br>
<a href="https://kritvi-bhatia17.github.io/time-to-shine/carbon-wrapped/"><img src="docs/screenshots/carbon-wrapped.jpg" alt="Screenshot of Carbon Year Wrapped" width="100%"></a>
<p><b><a href="https://kritvi-bhatia17.github.io/time-to-shine/carbon-wrapped/">Carbon Year Wrapped</a></b></p>
<p>A 2026 look back at what Carbon shipped, then your own year.</p>
<br>
</td>
</tr>
</table>

<br>

<table>
<tr>
<td width="50%" valign="top" align="left">
<br>
<a href="https://kritvi-bhatia17.github.io/time-to-shine/books/"><img src="docs/screenshots/books-tidy.jpg" alt="Screenshot of Books I judged by their covers" width="100%"></a>
<p><b><a href="https://kritvi-bhatia17.github.io/time-to-shine/books/">Books I judged by their covers</a></b></p>
<p>My thrifted books as a pile you can shuffle, tidy or group by genre.</p>
<br>
</td>
<td width="50%" valign="top" align="left">
<br>
<a href="https://kritvi-bhatia17.github.io/time-to-shine/gist/"><img src="docs/screenshots/gist-manila.jpg" alt="Screenshot of Gist" width="100%"></a>
<p><b><a href="https://kritvi-bhatia17.github.io/time-to-shine/gist/">Gist</a></b></p>
<p>My design notes, with the original notebook pages. Two looks: Manila and Linen.</p>
<br>
</td>
</tr>
</table>

<br>

<table>
<tr>
<td width="50%" valign="top" align="left">
<br>
<a href="https://kritvi-bhatia17.github.io/time-to-shine/carbon-mapper/"><img src="docs/screenshots/carbon-mapper.jpg" alt="Screenshot of Carbon component mapper" width="100%"></a>
<p><b><a href="https://kritvi-bhatia17.github.io/time-to-shine/carbon-mapper/">Carbon component mapper</a> <code>WIP</code></b></p>
<p>Matches an existing interface to Carbon components. An independent helper, not an official IBM or Carbon tool.</p>
<br>
</td>
<td width="50%" valign="top" align="left">
<br>
<a href="https://kritvi-bhatia17.github.io/time-to-shine/feedback-form/"><img src="docs/screenshots/feedback-form-dark.jpg" alt="Screenshot of How am I doing?" width="100%"></a>
<p><b><a href="https://kritvi-bhatia17.github.io/time-to-shine/feedback-form/">How am I doing?</a></b></p>
<p>A playful peer feedback form that sends answers to Notion.</p>
<br>
</td>
</tr>
</table>

<br>

## Sandbox

<table>
<tr>
<td width="50%" valign="top" align="left">
<br>
<a href="https://kritvi-bhatia17.github.io/time-to-shine/carbon-recap/"><img src="docs/screenshots/carbon-recap.jpg" alt="Screenshot of Carbon recap" width="100%"></a>
<p><b><a href="https://kritvi-bhatia17.github.io/time-to-shine/carbon-recap/">Carbon recap</a></b></p>
<p>Any GitHub user's Carbon Design System activity, year by year. Add <code>#username</code> to the link to open it directly.</p>
<br>
</td>
<td width="50%" valign="top" align="left">
<br>
<a href="https://kritvi-bhatia17.github.io/time-to-shine/carbon-year/"><img src="docs/screenshots/carbon-year.jpg" alt="Screenshot of Carbon year and goals" width="100%"></a>
<p><b><a href="https://kritvi-bhatia17.github.io/time-to-shine/carbon-year/">Carbon year and goals</a></b></p>
<p>A 2026 reflection compared with 2025, plus draft 2027 goals. Also takes <code>#username</code>.</p>
<br>
</td>
</tr>
</table>

<br>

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
