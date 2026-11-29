---
layout: default
title: About
permalink: /about/
description: "Kire is a software engineer, scifi book club host, and indie podcast host who loves the open web and good coffee."
---

<p class="subtitle">build. break. fix. repeat.</p>

Hola! I'm Kire, mostly known as [githugs](https://instagram.com/githugs_) on the 'gram. I'm a software engineer and I've been building for the web professionally since 2015, with a few stops and restarts in between, which I think is the normal shape of a career and not a flaw in mine.

I write React and TypeScript and a lot of plain JavaScript, and I'm just as happy in a WordPress theme as in a framework. I care about things loading fast and being usable by everyone, which is why I've spent years deep in WCAG. Right now I'm a contract developer in a newsroom. Before that I spent two years as a dev at a national lab, and before that I was a helicopter mechanic in the Marine Corps, which explains more about how I debug than any of the rest of it.

My full [work history is on LinkedIn](https://www.linkedin.com/in/kirenia/), if you'd like to connect.

Away from the keyboard I host [A (slightly) Better Tomorrow](https://aslightlybetterpod.com/), a podcast about futures worth wanting, and I run a free cyberpunk book club on Patreon. I have two kids, two cats, and a library card I use constantly.

<figure class="quote">
  <blockquote>&hellip;we can take the web back. It&rsquo;s not too late.</blockquote>
  <figcaption>Tim Berners-Lee, <cite>This Is for Everyone</cite>, p. 6</figcaption>
</figure>

<h2 class="section-title" id="faq">Questions I get a lot</h2>

{% comment %} plain details so each one folds with no js and a keyboard opens it {% endcomment %}

<div class="faq">
  <details class="faq__item">
    <summary>How do you say your name?</summary>
    <p>Kire, said like "key-day". Online I'm githugs.</p>
  </details>
  <details class="faq__item">
    <summary>Where do I start with cyberpunk?</summary>
    <p>My <a href="{% post_url 2026-08-29-the-ultimate-cyberpunk-media-list %}">cyberpunk media list</a> has the books, films, shows, and games worth knowing. Or read along with the book club, which is the fun way.</p>
  </details>
  <details class="faq__item">
    <summary>How does the book club work?</summary>
    <p>It's free and it's on <a href="https://www.patreon.com/githugs">Patreon</a>. We pick a book, read it together, and talk about it live. The replay is free for two weeks, then it's for paid members.</p>
  </details>
  <details class="faq__item">
    <summary>How do I get into the Discord?</summary>
    <p>The Discord is for paid Patreon members. I open the doors to everyone now and then, so keep an eye on my posts.</p>
  </details>
  <details class="faq__item">
    <summary>What's a cyberdeck, and can I build one?</summary>
    <p>It's a tiny handmade computer that does one thing well, and yes you can. Start with <a href="{% post_url 2026-08-14-what-is-a-cyberdeck %}">what a cyberdeck is</a>, then the <a href="{% post_url 2026-08-16-cyberdeck-parts %}">parts list</a> and the <a href="{% post_url 2026-08-18-cyberdeck-build-guide %}">build guide</a>.</p>
  </details>
  <details class="faq__item">
    <summary>What do you use instead of Gmail, Google, and Spotify?</summary>
    <p><a href="{% post_url 2026-11-06-moving-away-from-big-tech %}">The apps I quit and what I use now</a> has the whole list.</p>
  </details>
  <details class="faq__item">
    <summary>How is this site built?</summary>
    <p>Plain HTML, one CSS file, a little JavaScript, and Jekyll to stitch the pages together. <a href="{% post_url 2026-08-20-how-i-built-githugs-lol %}">I wrote about why</a>.</p>
  </details>
  <details class="faq__item">
    <summary>What's the podcast about?</summary>
    <p><a href="https://aslightlybetterpod.com">A (slightly) Better Tomorrow</a> is where I ask people what good futures look like.</p>
  </details>
  <details class="faq__item">
    <summary>Can I send you a book or real mail?</summary>
    <p>Yes!! The address is <a href="#mail">at the bottom of this page</a>. I read things in the order they arrive, so it can take me a while.</p>
  </details>
</div>

<div class="note-pair">
<div class="note hue-pink">
<p class="note-label">Say hi</p>
<p>Want to build something together, or just say hi? I'm <a href="mailto:githugs@proton.me">githugs@proton.me</a>, and I read everything.</p>
</div>
<div class="note note--mail hue-purple" id="mail">
<p class="note-label">Mail</p>
<address>{% for line in site.data.contact.snail_mail %}{{ line | escape }}{% unless forloop.last %}<br>{% endunless %}{% endfor %}</address>
</div>
</div>

<h2 class="section-title" id="support">Support</h2>

If you want to support me, I'm on [Patreon](https://www.patreon.com/githugs). The book club is free, and the books I talk about are in [my shop on Bookshop](https://bookshop.org/shop/githugs). Paid members get the Discord, the book club live discussion replays, extended cuts, downloads, lore deep dives and physical goods I make and ship myself. Supporters who opt in get their name on [my supporters page](/supporters/).
