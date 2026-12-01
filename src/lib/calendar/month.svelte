<script lang="ts">
  import Day from './day.svelte';
  import { calculate_day, calculate_day_of_year, days, getId } from './month-functionts';

  let { name, start_day_index } = $props();
</script>

<section class="panel p-3 sm:p-4">
  <h2 class="mb-3 px-1 text-lg font-bold" id={getId(name)} title={name.slice(3)}>{name}</h2>
  <div class="grid w-full grid-cols-[auto_repeat(7,minmax(0,1fr))] gap-1">
    <!-- Weekday header, the first column holds the week numbers -->
    <div class="text-muted pr-2 text-right text-xs" aria-hidden="true">wk</div>
    {#each days as d (d)}
      <div class="text-muted truncate px-1 text-xs font-medium" title={d}>{d.slice(0, 3)}</div>
    {/each}
    {#each Array(4) as _, week_index (week_index)}
      <div class="text-muted flex justify-end pt-2 pr-2 text-xs tabular-nums">
        {week_index + Math.floor(start_day_index / 7) + 1}
      </div>
      {#each days as d, day_index (d)}
        <Day
          day_of_month={calculate_day(week_index, day_index)}
          day_of_year={calculate_day_of_year(week_index, day_index, start_day_index)}
          day_name={d}
          month_name={name}
        />
      {/each}
    {/each}
  </div>
</section>
