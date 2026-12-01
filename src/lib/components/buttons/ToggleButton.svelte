<script lang="ts">
  let { text = '', value = $bindable(true) } = $props();
</script>

<!-- Native buttons already toggle on Enter and Space through the click event -->
<button
  type="button"
  class="btn border {value
    ? 'btn-accent border-transparent'
    : 'border-border bg-surface-alt text-muted hover:text-text shadow-none'}"
  aria-pressed={value}
  onclick={() => (value = !value)}>{text}</button
>
