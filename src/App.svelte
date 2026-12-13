<script>
  import { onMount } from 'svelte';
  import { Mail, MapPin, Menu, X, ArrowUp, ArrowUpRight, Printer, CodeXml, PanelsTopLeft, Cloud, Network, Database, Braces, Workflow, Boxes } from '@lucide/svelte';
  import { certifications, month } from './certifications.js';
  import portrait from './assets/portrait.webp';
  import { jobs } from './work.js';

  import { copy, initialLanguage, rememberLanguage } from './languages.js';

  const sections = ['home', 'experience', 'blogs', 'contact'];
  let language = $state(initialLanguage());
  let t = $derived(copy[language]);
  let roles = $derived(jobs.map(job => language === 'de' ? { ...job, ...job.de } : job));

  $effect(() => {
    document.documentElement.lang = language;
    document.title = `Tajinder Dhaliwal — ${t.title}`;
    document.querySelector('meta[name="description"]').content = `Tajinder Dhaliwal — ${t.description}`;
  });

  function switchLanguage(code) {
    language = code;
    rememberLanguage(code);
  }

  const stack = [
    ['ABAP', CodeXml, '#155ac4'], ['SAPUI5', PanelsTopLeft, '#00877f'],
    ['SAP BTP', Cloud, '#147acc'], ['SAP CAP', Boxes, '#6947c6'],
    ['S/4HANA', Database, '#125492'], ['Integration Suite', Workflow, '#b85612'],
    ['REST APIs', Braces, '#267447'], ['OData', Network, '#5455ad']
  ];
  const email = 'tonidhaliwal@gmail.com';
  const linkedin = 'https://www.linkedin.com/in/tajinder-singh-dhaliwal-447937b6/';
  let menu = $state(false);
  let active = $state('home');
  let cv, toggle;

  onMount(() => {
    const nodes = [...document.querySelectorAll('main section')];
    function update() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      active = atEnd ? 'contact' : nodes.filter(node => node.getBoundingClientRect().top <= 130).at(-1)?.id ?? 'home';
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  });
</script>

<svelte:window onkeydown={e => { if (menu && e.key === 'Escape') { menu = false; toggle.focus(); } }} />

{#snippet linkedinIcon()}
  <svg width="25" height="25" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path fill-rule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2ZM4 9h3.4v11H4zM5.7 3.6a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM10 9h3.2v1.5c.6-1.1 1.8-1.8 3.4-1.8 3.3 0 4 2 4 5V20h-3.4v-5.6c0-1.4 0-2.8-1.8-2.8s-2 1.5-2 2.8V20H10z" />
  </svg>
{/snippet}

{#snippet tags(tools)}
  <ul class="flex flex-wrap gap-2">{#each tools as tool}<li class="tag">{tool}</li>{/each}</ul>
{/snippet}

{#snippet history()}
  {#each roles as job}
    <article class="job">
      <div class="flex flex-wrap items-baseline justify-between gap-1">
        <h3>{job.role}</h3><span class="dates">{job.dates}</span>
      </div>
      <p class="company">{job.company}</p>
      <ul class="details list-disc pl-5">{#each job.details as detail}<li>{detail}</li>{/each}</ul>
      {@render tags(job.tools)}
    </article>
  {/each}
{/snippet}

<a class="skip" href="#content">{t.skip}</a>
<header class="sticky top-0 z-10 bg-white">
  <div class="wrap flex h-[74px] items-center justify-between gap-4">
    <a class="brand" href="#home" onclick={() => menu = false}>tajinder<span>.dev</span></a>
    <nav id="navigation" aria-label={t.nav} class:expanded={menu}>
      {#each sections as id}
        {#if id === 'blogs'}
          <button disabled title={language === 'de' ? 'Demnächst' : 'Coming soon'} class="cursor-default text-slate-500 hover:text-slate-500">Blogs</button>
        {:else}
          <a href={'#' + id} aria-current={active === id ? 'location' : undefined} onclick={() => menu = false}>{t[id]}</a>
        {/if}
      {/each}
    </nav>
    <div class="languages" role="group" aria-label={t.language}>
      {#each ['en', 'de'] as code}
        <button lang={code} aria-label={code === 'de' ? 'Deutsch' : 'English'}
          aria-pressed={language === code} onclick={() => switchLanguage(code)}>{code.toUpperCase()}</button>
      {/each}
    </div>
    <button class="outline-btn cv-button" aria-label={t.open} onclick={() => { menu = false; cv.showModal(); }}>
      <span class="full-label">{t.shortCV}</span><span class="compact-label">CV</span>
    </button>
    <button class="md:hidden" aria-label={t.menu} aria-controls="navigation" aria-expanded={menu} bind:this={toggle} onclick={() => menu = !menu}>{#if menu}<X />{:else}<Menu />{/if}</button>
  </div>
</header>
<main id="content" tabindex="-1">
  <section id="home" class="tint">
    <div class="wrap intro">
      <div class="hero grid items-center">
        <div>
          <h1>Tajinder Dhaliwal</h1>
          <p class="role">{t.role}</p>
          <p class="bio">{t.intro} <strong>{t.agents}</strong> {t.outcome}</p>
          <div class="social flex items-center gap-5">
            <a href={linkedin} aria-label={t.linkedin}>{@render linkedinIcon()}</a>
            <a href={'mailto:' + email} aria-label={t.email}><Mail size={25} /></a>
            <span class="inline-flex items-center gap-1.5"><MapPin size={17} />{t.location}</span>
          </div>
        </div>
        <div class="photo"><img src={portrait} width="840" height="840" alt={t.portrait} fetchpriority="high" /></div>
      </div>
      <div class="stack"><h2>{t.stack}</h2>
        <ul>{#each stack as [title, Icon, color]}<li><span style:background={color}><Icon size={25} strokeWidth={1.8} /></span>{title}</li>{/each}</ul>
      </div>
    </div>
  </section>
  <section id="experience" class="wrap pad experience grid items-start">
    <div><h2>{t.history}</h2><p class="since">{t.since}</p></div>
    <div class="grid gap-5">{@render history()}</div>
  </section>
  <div id="certifications" class="wrap border-t border-slate-200 py-14" role="region" aria-labelledby="cert-title">
    <h2 id="cert-title">{t.certifications}</h2>
    <ul class="mt-7 grid gap-4 md:grid-cols-2">
      {#each certifications as cert (cert.title)}
        <li class="grid content-start gap-2 rounded-2xl border border-slate-200 p-5 shadow-sm">
          <span class="text-sm font-semibold text-blue">{cert.issuer}</span>
          <h3 class="text-base leading-snug tracking-normal">{cert.title}</h3>
          {#if cert.issued}
            <p class="text-sm text-slate-600">
              {t.issued}: <time datetime={cert.issued}>{month(cert.issued, language)}</time>
              · {t.expiry}: <time datetime={cert.expires}>{month(cert.expires, language)}</time>
            </p>
          {/if}
        </li>
      {/each}
    </ul>
  </div>
  <section id="contact" class="tint">
    <div class="wrap pad grid items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
      <div>
        <p class="label">{t.contact}</p>
        <h2>{t.talk}</h2>
        <p class="mt-4 text-slate-600">{t.question}</p>
        <div class="mt-5 grid justify-items-start gap-1">
          <a href={'mailto:' + email} aria-label={t.mailto + ' ' + email}><Mail />{email}</a>
          <a href={linkedin}>{@render linkedinIcon()} LinkedIn <ArrowUpRight size={17} /></a>
        </div>
      </div>
      <form aria-label={t.contact} aria-describedby="form-note" onsubmit={event => event.preventDefault()}
        class="grid min-w-0 gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <p id="form-note" class="border-l-2 border-blue pl-3 text-sm leading-6 text-slate-600">{t.form.note}</p>
        <div class="grid gap-5 sm:grid-cols-2">
          <label>Name<input type="text" autocomplete="name" /></label>
          <label>{t.form.email}<input type="email" autocomplete="email" /></label>
        </div>
        <label>{t.form.message}<textarea rows="5" placeholder={t.form.prompt}></textarea></label>
        <button type="submit" disabled class="cursor-not-allowed rounded-lg bg-slate-200 px-5 text-sm font-semibold text-slate-600 hover:text-slate-600 sm:justify-self-start">{t.form.send}</button>
      </form>
    </div>
  </section>
</main>
<section id="impressum" aria-labelledby="notice-title" tabindex="-1" class="tint hidden target:block">
  <div class="wrap py-10">
    <div class="flex items-center justify-between">
      <h2 id="notice-title">Impressum</h2>
      <a href="#footer" aria-label={language === 'de' ? 'Schließen' : 'Close'}><X /></a>
    </div>
    <address class="mt-4 not-italic leading-7">
      Tajinder Dhaliwal<br />
      Vogelsangstr. 23<br />
      63457 Hanau<br />
      {language === 'de' ? 'Deutschland' : 'Germany'}<br />
      <a class="text-blue underline" href={'mailto:' + email}>{email}</a>
    </address>
  </div>
</section>
<footer id="footer">
  <div class="wrap flex flex-wrap items-center justify-between gap-x-5">
    <span class="mr-auto max-sm:w-full">Tajinder Dhaliwal</span>
    <a href="#impressum">Impressum</a>
    <a href="#home">{t.top} <ArrowUp size={17} /></a>
  </div>
</footer>
<dialog bind:this={cv} aria-labelledby="cv-title">
  <div class="toolbar flex items-center justify-between">
    <button class="outline-btn" onclick={() => window.print()}><Printer size={16}/> {t.print}</button>
    <button aria-label={t.close} onclick={() => cv.close()}><X /></button>
  </div>
  <h2 id="cv-title">Tajinder Dhaliwal</h2>
  <p>{t.role} · {t.location}</p><a href={'mailto:' + email}>{email}</a>
  <h3>{t.experience}</h3>{@render history()}
  <h3>{t.skills}</h3>
  <p>ABAP OO, SAP RAP, SAP CAP, SAPUI5, SAP BTP, Integration Suite, SAP AIF, IDocs, REST APIs, SOAP, {t.protocols}.</p>
  <h3>{t.education}</h3><p>{t.degrees}</p>
</dialog>