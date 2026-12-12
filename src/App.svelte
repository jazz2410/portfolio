<script>
  import portrait from './assets/portrait.webp';
  import { projects } from './work.js';

  const workflow = ['Find the repetition', 'Give the agent a clear task', 'Keep a human in the loop'];
</script>

{#snippet arrow(diagonal = false)}
  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    {#if diagonal}<path d="M6 18 18 6M8 6h10v10" />{:else}<path d="M4 12h15m-6-6 6 6-6 6" />{/if}
  </svg>
{/snippet}

<a class="skip-link" href="#content">Skip to content</a>
<header id="top" class="site-header shell flex items-center justify-between">
  <a class="brand inline-flex items-center gap-3" href="#top" aria-label="Tajinder Dhaliwal, back to top">
    <span class="monogram" aria-hidden="true">TD<span>.</span></span>
    <span class="brand-name">Tajinder Dhaliwal</span>
  </a>
  <nav class="flex items-center" aria-label="Main navigation">
    <a href="#work">Work</a>
    <a href="#about">About</a>
    <a class="nav-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a>
  </nav>
</header>

<main id="content" tabindex="-1">
  <section class="shell hero grid items-center" aria-labelledby="intro-title">
    <div class="hero-copy">
      <p class="eyebrow flex items-center gap-3"><span class="signal" aria-hidden="true"></span> Developer &amp; tech enthusiast</p>
      <h1 id="intro-title">Tajinder<br /> Dhaliwal<span class="accent">.</span></h1>
      <p class="hero-lede">I build software that connects systems. I’m exploring how <strong>AI agents</strong> can take repetitive work off people’s plates.</p>
      <div class="hero-links flex flex-wrap items-center gap-x-6 gap-y-3">
        <a class="button primary" href="#work">See selected work {@render arrow()}</a>
        <a class="text-link" href="#contact">Get in touch {@render arrow(true)}</a>
      </div>
    </div>
    <figure class="portrait">
      <div class="portrait-stage">
        <span class="photo-index" aria-hidden="true">FIG. 01</span>
        <span class="cross" aria-hidden="true">+</span>
        <img src={portrait} width="840" height="840" alt="Portrait of Tajinder Dhaliwal" fetchpriority="high" />
        <span class="portrait-corner" aria-hidden="true"></span>
      </div>
      <figcaption class="eyebrow flex items-center justify-between gap-3"><span>Tajinder Dhaliwal</span><span>Hanau, Germany</span></figcaption>
    </figure>
  </section>

  <section class="focus-band" aria-labelledby="focus-title">
    <div class="shell focus-inner grid items-center">
      <div>
        <p class="eyebrow focus-label">What I’m exploring</p>
        <h2 id="focus-title">AI agents for<br class="hidden lg:block" /> everyday workflows.</h2>
      </div>
      <ol class="workflow grid" aria-label="My approach to agent automation">
        {#each workflow as step, index (step)}
          <li><span class="step-number" aria-hidden="true">0{index + 1}</span><span>{step}</span></li>
        {/each}
      </ol>
    </div>
  </section>

  <section id="work" class="shell section" aria-labelledby="work-title">
    <div class="section-heading">
      <p class="eyebrow section-index"><span>01</span> / Selected work</p>
      <h2 id="work-title">What I’ve built<span class="accent">.</span></h2>
      <p>Applications, integrations, and automations that simplify real work.</p>
    </div>
    <article class="featured grid">
      <div class="feature-copy">
        <p class="eyebrow project-type">01 / Workflow automation</p>
        <h3>Documentation at the push of a button</h3>
        <p>I designed and built an application that automatically documents SAP transports from backend data. Users trigger it from the frontend and review the generated documentation right there.</p>
        <p class="eyebrow tech">SAP CAP · Build Work Zone</p>
      </div>
      <div class="feature-visual" aria-hidden="true">
        <div class="visual-label">PROCESS / 01 <span>↘</span></div>
        <div class="flow">
          <div class="flow-node"><span>01</span> Read transport data</div>
          <span class="flow-line"></span>
          <div class="flow-node flow-active"><span>02</span> Generate documentation</div>
          <span class="flow-line"></span>
          <div class="flow-node"><span>03</span> Review in the app</div>
        </div>
      </div>
    </article>
    <div class="project-list">
      {#each projects as project (project.number)}
        <article class="project-row grid">
          <div><p class="eyebrow project-type">{project.number} / {project.type}</p><h3>{project.title}</h3></div>
          <div><p>{project.description}</p><p class="eyebrow tech">{project.tools}</p></div>
        </article>
      {/each}
    </div>
  </section>

  <section id="about" class="about-band" aria-labelledby="about-title">
    <div class="shell section about-grid grid">
      <div class="section-heading">
        <p class="eyebrow section-index"><span>02</span> / About me</p>
        <h2 id="about-title">How I got here<span class="accent">.</span></h2>
      </div>
      <div class="about-copy">
        <p>I studied mechanical engineering at TU Darmstadt before moving into software. I now work as a senior developer at INSIGNION, building applications and connecting enterprise systems.</p>
        <p>What draws me to AI agents is a practical question: which parts of a workflow can software handle reliably, and where does a person still need to make the call?</p>
      </div>
    </div>
  </section>

  <section id="contact" class="shell section contact" aria-labelledby="contact-title">
    <p class="eyebrow section-index"><span>03</span> / Contact</p>
    <h2 id="contact-title">Let’s talk<span class="accent">.</span></h2>
    <p>Have an idea for a workflow an AI agent could help with? I’d like to hear it.</p>
    <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
      <a class="button primary" href="mailto:tonidhaliwal@gmail.com">Email me {@render arrow(true)}</a>
      <a class="text-link" href="https://github.com/jazz2410">GitHub {@render arrow(true)}</a>
    </div>
  </section>
</main>

<footer class="shell site-footer flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
  <span>Tajinder Dhaliwal</span>
  <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
</footer>
