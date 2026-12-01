<script lang="ts">
  import { page } from '$app/state';
  import Month from '$lib/calendar/month.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';
  import { months } from '../../lib/calendar/month-functionts';

  let day_indexes: number[] = $derived([]);
  const days_in_week = 7;
  const days_in_month = days_in_week * 4;

  $effect.pre(() => {
    day_indexes = page.url.searchParams
      .getAll('day_index')
      .map(Number)
      .filter((i) => !isNaN(i));
  });

  // Either afterUpdate()
  $effect(() => {
    setTimeout(() => {
      if (day_indexes.length === 0) return;

      const lowest = Math.min(...day_indexes);
      const day = document.getElementById(`day_${lowest}`);
      console.log('scrolling to', lowest, day);
      if (day) day.scrollIntoView({ behavior: 'smooth' });
    }, 250);
  });
</script>

<svelte:head>
  <title>Calendar | TTRPG Tools</title>
  <meta name="description" content="A 13 month calendar" />
  <meta property="og:description" content="A 13 month calendar" />
  <meta property="og:title" content="Calendar" />
  <meta property="og:url" content="https://www.ttrpgtools.org/calendar/" />
  <meta property="og:type" content="website" />
</svelte:head>

<div class="page max-w-5xl">
  <PageHeader
    title="Calendar"
    subtitle="13 months of 28 days. Click a day to highlight it; the link can be shared."
  />

  <div class="flex w-full flex-col gap-6">
    {#each months as month, i (month)}
      <Month name={`${i + 1}. ${month}`} start_day_index={i * days_in_month} />
    {/each}
  </div>
</div>
