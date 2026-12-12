<script>
  import { onMount } from 'svelte';
  import { Mail, MapPin, Menu, X, ArrowUp, ArrowUpRight, ArrowDown, Printer, CodeXml, PanelsTopLeft, Cloud, Network, Database, Braces, Workflow, Boxes } from '@lucide/svelte';
  import portrait from './assets/portrait.webp';
  import { jobs, projects } from './work.js';

  const sections = ['Home', 'Experience', 'Projects', 'Contact'];
  const stack = [
    ['ABAP', CodeXml, '#155ac4'], ['SAPUI5', PanelsTopLeft, '#00877f'],
    ['SAP BTP', Cloud, '#147acc'], ['SAP CAP', Boxes, '#6947c6'],
    ['S/4HANA', Database, '#125492'], ['Integration Suite', Workflow, '#b85612'],
    ['REST APIs', Braces, '#267447'], ['OData', Network, '#5455ad']
  ];
  const email = 'tonidhaliwal@gmail.com';
  const github = 'https://github.com/jazz2410';
  let menu = $state(false);
  let active = $state('home');
  let selected = $state(0);
  let project = $derived(projects[selected]);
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

  function navigateTabs(event) {
    const count = projects.length;
    const next = { ArrowRight: (selected + 1) % count, ArrowLeft: (selected + count - 1) % count, Home: 0, End: count - 1 }[event.key];
    if (typeof next !== 'number') return;
    event.preventDefault();
    selected = next;
    document.getElementById(`client-${next}`).focus();
  }
</script>

<svelte:window onkeydown={e => { if (menu && e.key === 'Escape') { menu = false; toggle.focus(); } }} />

{#snippet gitIcon()}
  <svg width="25" height="25" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" aria-hidden="true">
    <path d="M9 22v-3c-3.8 1.2-4.1-1.6-5.8-2.5M15 22v-3.7c0-1-.3-1.8-1-2.2 3.9-.5 7-1.7 7-7 0-1.4-.5-2.5-1.4-3.4.2-.8.4-2.1-.2-3.7-1.5 0-3.3 1-4.2 1.6a13 13 0 0 0-6.4 0C7.9 3 6.1 2 4.6 2c-.6 1.6-.4 2.9-.2 3.7A4.9 4.9 0 0 0 3 9.1c0 5.3 3.1 6.5 7 7-.6.4-1 1.2-1 2.2V19" />
  </svg>
{/snippet}

{#snippet tags(tools)}
  <ul class="flex flex-wrap gap-2">{#each tools as tool}<li class="tag">{tool}</li>{/each}</ul>
{/snippet}

{#snippet history()}
  {#each jobs as job}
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

<a class="skip" href="#content">Skip to content</a>
<header class="sticky top-0 z-10 bg-white">
  <div class="wrap flex h-[74px] items-center justify-between gap-4">
    <a class="brand" href="#home" onclick={() => menu = false}>tajinder<span>.dev</span></a>
    <nav id="navigation" aria-label="Main navigation" class:expanded={menu}>
      {#each sections as title}
        <a href={'#' + title.toLowerCase()} aria-current={active === title.toLowerCase() ? 'location' : undefined} onclick={() => menu = false}>{title}</a>
      {/each}
    </nav>
    <button class="outline-btn" onclick={() => { menu = false; cv.showModal(); }}>Open CV</button>
    <button class="md:hidden" aria-label="Menu" aria-controls="navigation" aria-expanded={menu} bind:this={toggle} onclick={() => menu = !menu}>{#if menu}<X />{:else}<Menu />{/if}</button>
  </div>
</header>
<main id="content" tabindex="-1">
  <section id="home" class="tint">
    <div class="wrap intro">
      <div class="hero grid items-center">
        <div>
          <h1>Tajinder Dhaliwal</h1>
          <p class="role">Senior SAP Developer</p>
          <p class="bio">I build apps and connect business systems. I’m a tech enthusiast exploring how <strong>AI agents</strong> can automate everyday tasks, from gathering data to drafting documentation.</p>
          <div class="social flex items-center gap-5">
            <a href={github} aria-label="GitHub profile">{@render gitIcon()}</a>
            <a href={'mailto:' + email} aria-label="Email Tajinder"><Mail size={25} /></a>
            <span class="inline-flex items-center gap-1.5"><MapPin size={17} />Hanau, Germany</span>
          </div>
        </div>
        <div class="photo"><img src={portrait} width="840" height="840" alt="Portrait of Tajinder Dhaliwal" fetchpriority="high" /></div>
      </div>
      <div class="stack"><h2>Tech Stack</h2>
        <ul>{#each stack as [title, Icon, color]}<li><span style:background={color}><Icon size={25} strokeWidth={1.8} /></span>{title}</li>{/each}</ul>
      </div>
    </div>
  </section>
  <section id="experience" class="wrap pad experience grid items-start">
    <div><h2>Work<br class="hidden lg:block" /> experience</h2><p class="since">Since March 2019</p></div>
    <div class="grid gap-5">{@render history()}</div>
  </section>
  <section id="projects" class="tint pad">
    <div class="wrap">
      <p class="label">Projects</p><h2>Selected client work</h2>
      <div class="tabs flex flex-wrap" role="tablist" aria-label="Client projects">
        {#each projects as item, i}
          <button role="tab" id={'client-' + i} aria-controls="case" aria-selected={selected === i} tabindex={selected === i ? 0 : -1} onclick={() => selected = i} onkeydown={navigateTabs}>{item.client}</button>
        {/each}
      </div>
      <div class="case grid items-center" role="tabpanel" id="case" aria-labelledby={'client-' + selected} tabindex="0">
        <div class="diagram" aria-hidden="true">
          {#each project.steps as step, i}
            {#if i}<ArrowDown size={20} />{/if}
            <span>{step}</span>
          {/each}
        </div>
        <div class="story"><h3>{project.title}</h3><p>{project.text}</p>{@render tags(project.tools)}</div>
      </div>
    </div>
  </section>
  <section id="contact" class="wrap pad">
    <p class="label">Contact</p><h2>Let’s talk.</h2>
    <p class="mt-4 text-slate-600">What’s one task you’d like to stop doing by hand?</p>
    <div class="mt-6 flex flex-wrap gap-x-10 gap-y-2">
      <a href={'mailto:' + email} aria-label={'Email me at ' + email}><Mail />{email}</a>
      <a href={github}>{@render gitIcon()} GitHub <ArrowUpRight size={17} /></a>
    </div>
  </section>
</main>
<footer><div class="wrap flex items-center justify-between"><span>Tajinder Dhaliwal</span><a href="#home">Back to top <ArrowUp size={17} /></a></div></footer>
<dialog bind:this={cv} aria-labelledby="cv-title">
  <div class="toolbar flex items-center justify-between">
    <button class="outline-btn" onclick={() => window.print()}><Printer size={16}/> Print / Save PDF</button>
    <button aria-label="Close CV" onclick={() => cv.close()}><X /></button>
  </div>
  <h2 id="cv-title">Tajinder Dhaliwal</h2>
  <p>Senior SAP Developer · Hanau, Germany</p><a href={'mailto:' + email}>{email}</a>
  <h3>Experience</h3>{@render history()}
  <h3>Technical skills</h3>
  <p>ABAP OO, SAP RAP, SAP CAP, SAPUI5, SAP BTP, Integration Suite, SAP AIF, IDocs, REST APIs, SOAP, proxies and OData.</p>
  <h3>Education</h3><p>M.Sc. (2019) and B.Sc. (2015) in Mechanical Engineering, TU Darmstadt</p>
</dialog>
