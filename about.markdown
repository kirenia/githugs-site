---
layout: default
title: About
permalink: /about/
description: "Journal of a software engineer who loves scifi stories and the open web."
---

I'm a software engineer who's been making things for the web since 2015. Before that I was a helicopter mechanic in the Marine Corps, which still explains how I debug.

I host [A (slightly) Better Tomorrow](https://aslightlybetterpod.com/), a podcast about the future, and I run a [free scifi book club](https://www.patreon.com/githugs). Away from the keyboard I'm with my kids and two cats or wearing out my library card.

Work stuff is at [kirethe.dev](https://kirethe.dev). This site is built with Jekyll and Ruby and it's open source on [GitHub](https://github.com/kirenia/githugs-site).

<div class="note-pair">
<div class="note">
<p class="note-label">Say hi</p>
<p>I'm <a href="mailto:githugs@proton.me">githugs@proton.me</a> and I read everything.</p>
</div>
<div class="note" id="mail">
<p class="note-label">Mail</p>
<address>{% for line in site.data.contact.snail_mail %}{{ line | escape }}{% unless forloop.last %}<br>{% endunless %}{% endfor %}</address>
</div>
</div>

<p class="thanks">Thank you to {% for name in site.data.supporters %}{% if forloop.last and forloop.length > 1 %}and {% endif %}{{ name | escape }}{% unless forloop.last %}, {% endunless %}{% endfor %} for <a href="https://www.patreon.com/githugs">your support</a>.</p>
