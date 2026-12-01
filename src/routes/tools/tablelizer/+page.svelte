<script>
  import PageHeader from '$lib/components/PageHeader.svelte';
  import { fromBase64, syncQueryParam, toBase64 } from '$lib/storage/query.svelte';
  import { determineDice, determineSectionSize, Dice } from '../../../lib/dices';

  const placeHolder = [
    'jump the gap',
    'throw a grappling hook',
    'pray to a god',
    'regrets, and turn back'
  ].join('\n');
  let text = $state('');
  let rolledtext = $state('');
  let items = $derived(
    text
      .trim()
      .split('\n')
      .map((line) => line.trim())
  );
  let dice = $derived(determineDice(items.length));
  let sectionSize = $derived(determineSectionSize(dice, items.length));

  // Plain text instead of JSON, so links made before the shared helper keep working
  syncQueryParam('items', {
    get: () => text,
    set: (value) => (text = value),
    isEmpty: (value) => value === '',
    encode: toBase64,
    decode: fromBase64
  });

  /**
   *
   * @param index {number}
   * @param sectionSize {number}
   */
  function rangeText(index, sectionSize) {
    if (sectionSize <= 1) {
      return `${index + 1}`;
    }

    let start = index * sectionSize + 1;
    let end = start + sectionSize - 1;

    if (index == items.length - 1) {
      return `${start}..`;
    }

    return `${start}-${end}`;
  }

  function rollDice() {
    const v = Dice.roll(dice);
    const i = Math.floor(v / sectionSize);
    const item = items[i] ?? items[items.length - 1];
    rolledtext = `Rolled ${v}: ${item}`;
  }
</script>

<svelte:head>
  <title>Tablelizer | TTRPG Tools</title>
  <meta property="og:title" content="Tablelizer | TTRPG Tools" />
  <meta
    property="og:description"
    content="Turn any list of items into a rollable table for your RPG sessions."
  />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://www.ttrpgtools.org/tools/tablelizer/" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tablelizer | TTRPG Tools" />
</svelte:head>

<div class="page max-w-3xl">
  <PageHeader title="Tablelizer" subtitle="One item per line, then roll on the table" />

  <div class="panel flex flex-col gap-3 p-4">
    <label for="input" class="section-label mb-0">Items</label>
    <textarea
      id="input"
      class="field min-h-48 resize-y font-mono"
      rows={10}
      bind:value={text}
      placeholder={placeHolder}
    ></textarea>
    <div class="flex flex-wrap items-center gap-3">
      <button
        type="button"
        class="btn btn-accent"
        disabled={items.length < 2}
        onclick={rollDice}>Roll d{dice}</button
      >
      <p class="font-semibold" aria-label="roll" aria-live="polite">{rolledtext}</p>
    </div>
  </div>

  <div class="table-wrap">
    <table class="table">
      <thead>
        <tr>
          <th scope="col" class="w-28">Roll d{dice}</th>
          <th scope="col">Action</th>
        </tr>
      </thead>
      <tbody>
        {#each items as item, index}
          <tr>
            <td class="font-mono tabular-nums">{rangeText(index, sectionSize)}</td>
            <td>{item}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
