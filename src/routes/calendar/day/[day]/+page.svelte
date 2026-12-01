<script lang="ts">
  import { goto } from '$app/navigation';
  import { ordinal } from '$lib/calendar/month-functionts';
  import { onMount } from 'svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const calendar_url = $derived(`/calendar/?day_index=${data.day_of_year}`);
  const page_url = $derived(`https://www.ttrpgtools.org/calendar/day/${data.day_of_year}/`);
  const title = $derived(`${data.day_name}, day ${data.day_of_year}`);
  const description = $derived(
    `${ordinal(data.day_of_month)} day of ${data.month_name}, ${ordinal(data.day_of_year)} day of the year`
  );

  // This page only exists for link previews, visitors get the calendar with the day highlighted
  onMount(() => {
    goto(calendar_url, { replaceState: true });
  });
</script>

<svelte:head>
  <title>{title} | Calendar | TTRPG Tools</title>
  <meta name="description" content={description} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={page_url} />
  <meta property="og:type" content="website" />
  <meta property="og:image" content={`${page_url}og.png`} />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={`${title}: ${description}`} />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="page max-w-5xl">
  <p class="text-muted">
    Opening <a class="underline" href={calendar_url}>{title}</a> in the calendar…
  </p>
</div>
