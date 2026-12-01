<script lang="ts">
  import { page } from '$app/state';
  import ThemeToggle from '$lib/components/buttons/ThemeToggle.svelte';
  import { GithubSolid } from 'flowbite-svelte-icons';
  import '../app.css';

  let { children } = $props();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/calendar', label: 'Calendar' },
    { href: '/generators', label: 'Generators' },
    { href: '/tools', label: 'Tools' },
    { href: '/about', label: 'About' }
  ];

  // Mobile menu, closed again whenever a link is followed
  let menuOpen = $state(false);

  function isActive(href: string) {
    const path = page.url.pathname;
    return href === '/' ? path === '/' : path === href || path.startsWith(href + '/');
  }
</script>

<svelte:head>
  <meta name="google-adsense-account" content="ca-pub-1931225316312154" />
</svelte:head>

<div class="flex min-h-screen flex-col">
  <header class="bg-accent text-on-accent shadow-md">
    <nav class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3">
      <a href="/" class="text-xl font-semibold whitespace-nowrap">ttrpg tools</a>

      <div class="flex items-center gap-1 md:order-last">
        <ThemeToggle />
        <button
          type="button"
          class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg hover:bg-black/10 md:hidden"
          aria-label={menuOpen ? 'Close main menu' : 'Open main menu'}
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onclick={() => (menuOpen = !menuOpen)}
        >
          <svg
            class="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            aria-hidden="true"
          >
            {#if menuOpen}
              <path d="M6 6l12 12M18 6L6 18" />
            {:else}
              <path d="M4 6h16M4 12h16M4 18h16" />
            {/if}
          </svg>
        </button>
      </div>

      <ul
        id="main-menu"
        class="w-full flex-col gap-1 pt-2 md:flex md:w-auto md:flex-row md:pt-0"
        class:flex={menuOpen}
        class:hidden={!menuOpen}
      >
        {#each links as link (link.href)}
          {@const active = isActive(link.href)}
          <li>
            <a
              href={link.href}
              class="block rounded-md px-3 py-2 text-sm font-medium hover:bg-black/10 {active
                ? 'bg-black/15 font-semibold'
                : 'opacity-85 hover:opacity-100'}"
              aria-current={active ? 'page' : undefined}
              onclick={() => (menuOpen = false)}>{link.label}</a
            >
          </li>
        {/each}
      </ul>
    </nav>
  </header>

  <main class="flex flex-1 flex-col">
    {@render children()}
  </main>

  <footer class="border-border bg-surface text-muted border-t">
    <div
      class="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between"
    >
      <p>
        © {new Date().getFullYear()}
        <a href="https://github.com/DaanV2/ttrpg.tech" class="hover:text-text hover:underline"
          >DaanV2</a
        >. All Rights Reserved.
      </p>
      <ul class="flex items-center gap-6">
        <li><a href="/about" class="hover:text-text hover:underline">About</a></li>
        <li>
          <a
            href="https://github.com/DaanV2/ttrpg.tech"
            class="hover:text-text inline-flex items-center gap-2 hover:underline"
          >
            <GithubSolid class="h-5 w-5" aria-hidden="true" />
            GitHub
          </a>
        </li>
      </ul>
    </div>
  </footer>
</div>
