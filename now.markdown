---
layout: default
title: Now
permalink: /now/
description: "What I'm reading, painting, playing, and building right now."
redirect_from:
  - /now.html
---

<!-- change the date whenever this page changes -->
<p class="now-when">Updated 17 December 2026</p>

<!-- to change the book, swap the title and author here. the cover finds itself -->
<div class="now-book" data-title="Snow Crash" data-author="Neal Stephenson">
  <img class="now-cover" id="now-cover" alt="" width="88" height="132" hidden>
  <div>
    <h2>Snow Crash</h2>
    <p>by Neal Stephenson. Reading it with the book club this month.</p>
    <p><a href="https://www.patreon.com/githugs">Read along with us</a></p>
  </div>
</div>

<dl class="now-list">
  <dt>Painting</dt><dd>Warhammer minis</dd>
  <dt>Playing</dt><dd>Cyberpunk 2077 once the kids are asleep</dd>
  <dt>Building</dt><dd>A Raspberry Pi that picks my next book</dd>
</dl>

<script>
// ask open library for the cover. no cover, no problem
(async () => {
  const book = document.querySelector(".now-book");
  const img = document.getElementById("now-cover");
  const q = new URLSearchParams({ title: book.dataset.title, author: book.dataset.author, limit: "5", fields: "cover_i" });
  try {
    const res = await fetch("https://openlibrary.org/search.json?" + q);
    const hit = ((await res.json()).docs || []).find((d) => d.cover_i);
    if (!hit) return;
    img.src = "https://covers.openlibrary.org/b/id/" + hit.cover_i + "-M.jpg";
    img.alt = "Cover of " + book.dataset.title;
    img.onload = () => { img.hidden = false; };
  } catch {}
})();
</script>
