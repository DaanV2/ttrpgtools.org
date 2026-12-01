<script>
  import PageHeader from '$lib/components/PageHeader.svelte';
  import SimpleCard from '$lib/components/cards/SimpleCard.svelte';
</script>

<svelte:head>
  <title>TTRPG Tools</title>
  <meta property="og:title" content="TTRPG Tools" />
  <meta property="og:description" content="Tools and generators for tabletop RPGs." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://www.ttrpgtools.org/" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="TTRPG tools" />
  <meta name="twitter:description" content="Tools and generators for tabletop RPGs." />
  <meta name="description" content="Tools and generators for tabletop RPGs." />
</svelte:head>

<div class="page">
  <PageHeader title="Choose your adventure" />
  <div class="card-stack">
    <SimpleCard href="/calendar" title="Calendar" />
    <SimpleCard href="/tools" title="Tools" />
    <SimpleCard href="/generators" title="Generators" />
  </div>
</div>
