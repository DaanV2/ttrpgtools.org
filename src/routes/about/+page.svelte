<script>
  import PageHeader from '$lib/components/PageHeader.svelte';
  import SimpleCard from '$lib/components/cards/SimpleCard.svelte';

  const dependencies = [
    {
      name: 'Svelte',
      license: 'MIT License',
      url: 'https://github.com/sveltejs/svelte/blob/master/LICENSE'
    },
    {
      name: 'TailwindCSS',
      license: 'MIT License',
      url: 'https://github.com/tailwindlabs/tailwindcss/blob/master/LICENSE'
    },
    {
      name: 'Flowbite & Flowbite Svelte',
      license: 'MIT License',
      url: 'https://github.com/themesberg/flowbite/blob/main/LICENSE'
    },
    {
      name: 'Flowbite Svelte Icons',
      license: 'MIT License',
      url: 'https://github.com/joeldesante/flowbite-svelte-icons/blob/main/LICENSE'
    },
    {
      name: 'Flowbite Typography',
      license: 'MIT License',
      url: 'https://github.com/themesberg/flowbite-typography/blob/main/LICENSE'
    },
    {
      name: 'Playwright',
      license: 'Apache-2.0 License',
      url: 'https://github.com/microsoft/playwright/blob/main/LICENSE'
    },
    {
      name: 'ESLint & plugins',
      license: 'MIT License',
      url: 'https://github.com/eslint/eslint/blob/main/LICENSE'
    },
    {
      name: 'Prettier & plugins',
      license: 'MIT License',
      url: 'https://github.com/prettier/prettier/blob/main/LICENSE'
    },
    {
      name: 'TypeScript',
      license: 'Apache-2.0 License',
      url: 'https://github.com/microsoft/TypeScript/blob/main/LICENSE.txt'
    },
    {
      name: 'Vite',
      license: 'MIT License',
      url: 'https://github.com/vitejs/vite/blob/main/LICENSE'
    },
    {
      name: 'Globals',
      license: 'MIT License',
      url: 'https://github.com/sindresorhus/globals/blob/main/license'
    },
    {
      name: 'Svelte Check',
      license: 'MIT License',
      url: 'https://github.com/sveltejs/language-tools/blob/master/LICENSE'
    }
  ];
</script>

<svelte:head>
  <title>About | TTRPG Tools</title>
  <meta name="description" content="About ttrpgtools - Tools and Generators for Tabletop RPGs" />
  <meta property="og:title" content="About ttrpgtools" />
  <meta
    property="og:description"
    content="About ttrpgtools - Tools and Generators for Tabletop RPGs"
  />
  <meta property="og:type" content="website" />
</svelte:head>

<div class="page">
  <PageHeader title="About" />
  <div class="card-stack">
    <SimpleCard
      title="Welcome to ttrpg tools!"
      text="This project is a personal project to provide tools and generators for tabletop
          games that I play. Built with SvelteKit, TailwindCSS, Flowbite and playwright"
    />
  </div>

  <div class="table-wrap max-w-2xl">
    <table class="table">
      <thead>
        <tr>
          <th scope="col">Dependency</th>
          <th scope="col">License</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="font-medium">ttrpg tools</td>
          <td><span class="font-mono">private</span> and not for commercial use.</td>
        </tr>
        {#each dependencies as dep (dep.name)}
          <tr>
            <td class="font-medium">{dep.name}</td>
            <td>
              <a href={dep.url} target="_blank" rel="noopener noreferrer" class="link"
                >{dep.license}</a
              >
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
