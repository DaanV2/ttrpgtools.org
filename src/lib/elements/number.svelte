<script>
  /** @type {{text?: string, value: number, max: number, min: number }} */
  let { text = '', value = $bindable(0), max, min } = $props();
</script>

<label class="flex items-center gap-3">
  {#if text && text !== ''}
    <span class="text-muted w-10 text-sm">{text}</span>
  {/if}
  <input type="number" {max} {min} bind:value class="field w-24 text-right" id="number-input" />
</label>
