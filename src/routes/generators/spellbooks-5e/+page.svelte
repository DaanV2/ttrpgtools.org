<script lang="ts">
  import { Classes, type ClassType } from '$lib/content/classes';
  import type { SchoolType, Spell as SpellType } from '$lib/content/spell';
  import { Schools } from '$lib/content/spell';
  import PageHeader from '$lib/components/PageHeader.svelte';
  import ToggleButton from '$lib/components/buttons/ToggleButton.svelte';
  import Number from '$lib/elements/number.svelte';
  import spell_data from '../../../content/data/spells.json';
  import Spell from './spell.svelte';

  interface FilterData {
    schools: Partial<Record<SchoolType, boolean>>;
    classes: Partial<Record<ClassType, boolean>>;
    levels: Partial<Record<number, boolean>>;
  }

  let spell_list: SpellType[] = $state([]);
  let spell_max_amount = $state(Math.max(Math.floor(Math.random() * 50), 1));
  let spell_min_amount = $state(1);
  let filter_data: FilterData = $state({
    schools: {},
    classes: {},
    levels: {}
  });
  Schools.forEach((sch) => (filter_data.schools[sch] = true));
  Classes.forEach((cls) => (filter_data.classes[cls] = true));
  Array.from({ length: 10 }, (_, i) => i).forEach((level) => (filter_data.levels[level] = true));

  function generate() {
    spell_list = [];
    const spells = filter();
    const max = spells.length;
    if (max === 0) return;

    const amount = Math.max(
      Math.min(Math.floor(Math.random() * spell_max_amount), max),
      spell_min_amount
    );

    for (let i = 0; i < amount; i++) {
      const index = Math.floor(Math.random() * max);
      const item = spells[index];
      if (spell_list.includes(item)) {
        continue;
      }

      spell_list.push(item);
    }

    spell_list.sort((a, b) => a.spell.localeCompare(b.spell));
  }

  function filter() {
    return spell_data.filter(spellFilter);
  }

  function spellFilter(item: SpellType) {
    if (item === undefined) return false;
    const hasSchool = Schools.some(
      (sch) => filter_data.schools[sch] === true && item.school === sch
    );
    if (!hasSchool) return false;
    const hasClass = Classes.some(
      (cls) => filter_data.classes[cls] === true && item.classes.includes(cls)
    );
    if (!hasClass) return false;
    const hasLevel = Object.keys(filter_data.levels).some(
      (level) => filter_data.levels[parseInt(level)] === true && item.level === parseInt(level)
    );
    if (!hasLevel) return false;

    return true;
  }
</script>

<svelte:head>
  <title>Spellbooks 5e | TTRPG Tools</title>
  <meta name="description" content="Generate random spellbooks for D&D 5e (2024)." />
  <meta property="og:title" content="Spellbooks 5e | TTRPG Tools" />
  <meta property="og:description" content="Generate random spellbooks for D&D 5e (2024)." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://www.ttrpgtools.org/generators/spellbooks-5e/" />
</svelte:head>

<div class="page max-w-4xl">
  <PageHeader title="Spellbook" subtitle="Pick the spells to draw from, then generate a book" />

  <section class="panel flex flex-col gap-5 p-4 sm:p-6">
    <div>
      <h2 class="section-label">School</h2>
      <div class="flex flex-wrap gap-2">
        {#each Schools as sch}
          <ToggleButton
            text={sch.toLowerCase()}
            bind:value={
              () => filter_data.schools[sch] ?? false, (value) => (filter_data.schools[sch] = value)
            }
          />
        {/each}
      </div>
    </div>
    <div>
      <h2 class="section-label">Classes</h2>
      <div class="flex flex-wrap gap-2">
        {#each Classes as sch}
          <ToggleButton
            text={sch.toLowerCase()}
            bind:value={
              () => filter_data.classes[sch] ?? false, (value) => (filter_data.classes[sch] = value)
            }
          />
        {/each}
      </div>
    </div>
    <div>
      <h2 class="section-label">Levels</h2>
      <div class="flex flex-wrap gap-2">
        <ToggleButton
          text="cantrip"
          bind:value={
            () => filter_data.levels[0] ?? false, (value) => (filter_data.levels[0] = value)
          }
        />
        {#each [1, 2, 3, 4, 5, 6, 7, 8, 9] as level}
          <ToggleButton
            text={level.toString()}
            bind:value={
              () => filter_data.levels[level] ?? false,
              (value) => (filter_data.levels[level] = value)
            }
          />
        {/each}
      </div>
    </div>
    <div>
      <h2 class="section-label">Amount</h2>
      <div class="flex flex-wrap gap-x-6 gap-y-2">
        <Number text="max" max={25} min={1} bind:value={spell_max_amount} />
        <Number text="min" max={25} min={1} bind:value={spell_min_amount} />
      </div>
    </div>
    <div class="border-border border-t pt-5">
      <button type="button" class="btn btn-accent w-full sm:w-auto" onclick={generate}
        >Generate</button
      >
    </div>
  </section>

  {#if spell_list.length > 0}
    <section class="panel p-4 sm:p-6">
      <h2 class="mb-3 text-xl font-semibold">
        Spells <span class="text-muted text-base font-normal">({spell_list.length})</span>
      </h2>
      <ul class="grid grid-cols-1 gap-x-6 sm:grid-cols-2 md:grid-cols-3">
        {#each spell_list as spell}
          <Spell {spell} />
        {/each}
      </ul>
    </section>
  {/if}
</div>
