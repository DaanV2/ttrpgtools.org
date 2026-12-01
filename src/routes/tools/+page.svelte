<script>
  import PageHeader from '$lib/components/PageHeader.svelte';
  import SimpleCard from '$lib/components/cards/SimpleCard.svelte';
</script>

<svelte:head>
  <title>Tools | TTRPG Tools</title>
  <meta property="og:title" content="Tools | TTRPG Tools" />
  <meta property="og:description" content="Discover useful tools for tabletop RPGs on TTRPG Tools." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://www.ttrpgtools.org/tools/" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tools | TTRPG Tools" />
  <meta name="twitter:description" content="Discover useful tools for tabletop RPGs on TTRPG Tools." />
  <meta name="description" content="Discover useful tools for tabletop RPGs on TTRPG Tools." />
</svelte:head>

<div class="page">
  <PageHeader title="Tools" />
  <div class="card-stack">
    <SimpleCard
      href="/tools/tablelizer"
      title="Tablelizer"
      text="Turn any list of items into a rollable table"
    />
    <SimpleCard href="/tools/initiative" title="Initiative" text="Keep track of the battle" />
  </div>
</div>
