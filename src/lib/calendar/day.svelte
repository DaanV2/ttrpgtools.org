<script lang="ts">
  import { page } from '$app/state';
  import { Popover } from 'flowbite-svelte';
  import { CheckOutline, LinkOutline } from 'flowbite-svelte-icons';
  import { slide } from 'svelte/transition';
  import { allMoonsAt } from './day-functions';

  interface Props {
    /** The name of the day */
    day_name: string;
    /** The name of the month this day belongs to */
    month_name: string;
    /** The index of the day in the month */
    day_of_month: number;
    /** The index of the day in the year */
    day_of_year: number;
  }

  let { day_name, month_name, day_of_month, day_of_year }: Props = $props();
  let highlight_day = $state(false);

  $effect.pre(() => {
    highlight_day = page.url.searchParams.has('day_index', `${day_of_year}`);
  });

  const [moon1, moon2, moon3] = $derived(allMoonsAt(day_of_year));

  function highlightDay() {
    if (highlight_day) {
      const url = new URL(window.location.href);
      url.searchParams.delete('day_index', `${day_of_year}`);
      window.history.pushState({}, '', url);
      highlight_day = false;
    } else {
      const url = new URL(window.location.href);
      url.searchParams.append('day_index', `${day_of_year}`);
      window.history.pushState({}, '', url);
      highlight_day = true;
    }
  }

  let copied = $state(false);

  async function copyShareLink() {
    // The day page carries a preview image of this day, unlike the query parameter link
    await navigator.clipboard.writeText(`${window.location.origin}/calendar/day/${day_of_year}/`);
    copied = true;
    setTimeout(() => (copied = false), 1500);
  }

  function onkeyboard(e: KeyboardEvent) {
    if (e.key === 'Enter') {
      highlightDay();
    }
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  class="day flex min-h-16 w-full cursor-pointer flex-col rounded-md p-1.5 sm:min-h-[90px] sm:p-2"
  class:vip={highlight_day}
  data-even={day_of_month % 2 === 0 ? 'true' : 'false'}
  id={`day_${day_of_year}`}
  title={`${day_name}, ${day_of_month}th day of the month: ${month_name.slice(3).trim()}`}
  tabindex={day_of_year + 1}
  aria-labelledby={`highlight or unhighlight day: ${day_of_year}`}
  aria-roledescription="highlight"
  ontouchstart={highlightDay}
  onclick={highlightDay}
  onkeydown={onkeyboard}
>
  <h4 class="text-sm font-medium">{day_of_year}</h4>
  <div class="non_critical mt-auto">{moon1}{moon2}{moon3}</div>
</div>
<Popover
  transition={slide}
  transitionParams={{ duration: 200 }}
  class="border-border bg-surface text-muted dark:border-border dark:bg-surface dark:text-muted w-64 text-sm"
>
  <div class="p-3">
    <div class="flex flex-row items-end gap-2 py-2">
      <div class="mb-2 flex items-center justify-between text-4xl">{moon1}</div>
      <div class="mb-2 flex items-center justify-between text-3xl">{moon2}</div>
      <div class="mb-2 flex items-center justify-between text-2xl">{moon3}</div>
    </div>
    <h2 class="text-text text-base leading-none font-semibold">
      {day_name}
    </h2>
    <ul class="mb-4 py-2 text-sm font-light">
      <li>{day_of_month}th day of the month</li>
      <li>{day_of_year}th day of the year</li>
      <li>month: {month_name.slice(3).trim()}</li>
    </ul>
    <button
      type="button"
      class="text-accent-text inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10"
      title={copied ? 'Link copied' : 'Copy link to this day'}
      aria-label={copied ? 'Link copied' : 'Copy link to this day'}
      onclick={copyShareLink}
    >
      {#if copied}
        <CheckOutline class="h-5 w-5" aria-hidden="true" />
      {:else}
        <LinkOutline class="h-5 w-5" aria-hidden="true" />
      {/if}
    </button>
  </div>
</Popover>

<style>
  .non_critical {
    font-size: small;
  }

  /* Checkerboard, the tokens already switch between light and dark mode */
  [data-even='true'] {
    background-color: var(--color-surface-alt);
  }
  [data-even='false'] {
    background-color: var(--color-page);
  }

  @media (max-width: 1000px) {
    .non_critical {
      font-size: x-small;
    }
  }

  @media (max-width: 500px) {
    .non_critical {
      visibility: hidden;
    }
  }

  .day {
    transition: background-color 150ms ease-in-out;
  }

  .day:hover {
    background-color: var(--color-accent);
    color: var(--color-on-accent);
  }

  /* .day.vip is needed to outrank `[data-even]` and `.day:hover` */
  .day.vip,
  .day.vip:hover {
    background-color: var(--color-highlight);
    color: var(--color-on-highlight);
    box-shadow: inset 0 0 0 2px color-mix(in oklab, var(--color-highlight) 60%, black);
  }
</style>
