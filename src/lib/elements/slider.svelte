<script>
  /** @type {{text?: string, value: number, max: number, min: number }} */
  let { text = '', value = $bindable(5), max, min } = $props();
</script>

<label class="flex w-full items-center gap-3">
  {#if text && text !== ''}
    <span class="text-muted text-sm">{text}</span>
  {/if}
  <span class="w-8 text-right text-sm tabular-nums">{value}</span>
  <input type="range" {max} {min} bind:value class="accent-accent w-full" id="slider" />
</label>
