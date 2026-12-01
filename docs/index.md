---
layout: home
title: touched.page
titleTemplate: Personal Media Library, Blog & Open Discovery Protocol
description: Organize games, films, anime, books, and albums in one calm Personal Media Library. Discover people through works, discover new media through people, and own your data on an open protocol.

hero:
  name: touched.page
  text: Meet people through works, and works through people.
  tagline: A cross-medium Personal Media Library, personal blog, and white-box discovery network. Use the hosted service, self-host your own single-container node, or plug any site into touched.json v1.
  actions:
    - theme: brand
      text: Open touched.page
      link: https://touched.page
    - theme: alt
      text: Read the Manifesto
      link: /guide/manifesto
    - theme: alt
      text: Self-Host in 3 Minutes
      link: /guide/self-hosting
---

<section class="tp-landing-section">
  <div class="tp-section-head">
    <div class="tp-section-eyebrow">Real Interface · Light & Dark</div>
    <h2 class="tp-section-title">Deep capability underneath. Calm progressive UI on top.</h2>
    <p class="tp-section-lead">
      Switch tabs below to inspect the live cross-medium discovery stream, desktop library workbench, 5-tier poster board, mobile glass filter, and self-hosted Cloud Bridge. Toggle the site theme in the top bar to switch between Light and Dark captures.
    </p>
  </div>
  <ShowcaseTabs locale="en" />
</section>

<section class="tp-landing-section">
  <div class="tp-section-head">
    <div class="tp-section-eyebrow">Core Paradigm</div>
    <h2 class="tp-section-title">People and works are mutual currency across media.</h2>
    <p class="tp-section-lead">
      Single-medium rating sites trap you in a silo and collapse taste into an average score. On touched.page, honest reviews anchor your taste across games, anime, books, and music—so people who loved the same RPG can point you to a novel or album you would never have searched for.
    </p>
  </div>
  <BipartiteGraph locale="en" />
</section>

<section class="tp-landing-section">
  <div class="tp-pillars-grid">
    <div class="tp-pillar-card">
      <h3>Personal tool first, social second</h3>
      <p>
        Even with zero followers, touched.page is a fast cross-platform media library and blog. Organize works across 7 system lists, subjective 5-tier rankings, unlimited tags, custom theme lists, and linked long-form posts.
      </p>
    </div>
    <div class="tp-pillar-card">
      <h3>Non-adversarial by construction</h3>
      <p>
        Pseudonymous by default (external OAuth never copies your profile). Reviews are non-commentable to stop score-policing, posts stay open for real writing, mutes are strictly private, and NSFW covers never pass through server image proxies.
      </p>
    </div>
    <div class="tp-pillar-card">
      <h3>Strong distribution, weak center</h3>
      <p>
        Every public space publishes CORS-enabled <code>touched.json</code> and RSS. Export full backups and OPML anytime, self-host <code>touched-node</code> on embedded PGlite, and let followers pull your self-hosted node directly from their browser.
      </p>
    </div>
  </div>
</section>

<section class="tp-landing-section">
  <div class="tp-section-head">
    <div class="tp-section-eyebrow">Open-Core Ecosystem · MIT Licensed</div>
    <h2 class="tp-section-title">Six building blocks you can fork, self-host, or extend.</h2>
    <p class="tp-section-lead">
      Every client, self-hosted personal node, frontend template, rule store, and public data format lives in the open under the <code>touched-page</code> GitHub organization.
    </p>
  </div>
  <EcosystemGrid locale="en" />
</section>

<section class="tp-landing-section">
  <div class="tp-cocreate-box">
    <div class="tp-cocreate-copy">
      <h2>Build the cross-medium web with us</h2>
      <p>
        Start small with a 10-line declarative JSON rule for your favorite media site, publish a <code>touched.json</code> endpoint from your own blog, fork a custom Vercel frontend, or hack on the Android shell and self-hosted node.
      </p>
    </div>
    <div class="tp-cocreate-actions">
      <a href="/guide/contributing" class="tp-action-link primary">How to Contribute</a>
      <a href="/guide/architecture" class="tp-action-link secondary">Architecture & Open-Core</a>
      <a href="/guide/protocol#interactive-protocol-playground" class="tp-action-link secondary">Protocol Playground</a>
      <a href="/guide/extension#interactive-rule-pack-validator" class="tp-action-link secondary">Rule Pack Validator</a>
    </div>
  </div>
</section>
