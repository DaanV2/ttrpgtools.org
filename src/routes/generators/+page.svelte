<script>
  import PageHeader from '$lib/components/PageHeader.svelte';
  import SimpleCard from '$lib/components/cards/SimpleCard.svelte';
</script>

<svelte:head>
  <title>Generators | TTRPG Tools</title>
  <meta property="og:title" content="Generators | TTRPG Tools" />
  <meta
    property="og:description"
    content="Generate spellbooks and other resources for tabletop RPGs."
  />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://www.ttrpgtools.org/generators/" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Generators | TTRPG Tools" />
  <meta
    name="twitter:description"
    content="Generate spellbooks and other resources for tabletop RPGs."
  />
  <meta name="description" content="Generate spellbooks and other resources for tabletop RPGs." />
</svelte:head>

<div class="page">
  <PageHeader title="Generators" />
  <div class="card-stack">
    <SimpleCard
      href="/generators/spellbooks-5e"
      title="Spellbooks 5e"
      text="Generate spellbooks for D&D 5e (2024)"
    />
  </div>
</div>
