<script lang="ts">
  let { href = undefined, title = undefined, text = undefined, children = undefined } = $props();
</script>

<!-- Without a href this renders as a plain card, so it doesn't look clickable -->
<svelte:element
  this={href ? 'a' : 'div'}
  {href}
  class="bg-accent text-on-accent flex w-full flex-col gap-2 rounded-xl p-6 shadow-md sm:p-8"
  class:card-link={href}
>
  {#if title && title.length > 0}
    <h5 class="text-2xl font-bold tracking-tight">{title}</h5>
  {/if}
  {#if text && text.length > 0}
    <p class="opacity-90">{text}</p>
  {/if}
  {@render children?.()}
</svelte:element>

<style>
  .card-link {
    transition-property: background-color, box-shadow, transform;
    transition-duration: 150ms;
  }
  .card-link:hover {
    background-color: var(--color-accent-hover);
    box-shadow: var(--shadow-lg);
    transform: translateY(-2px);
  }
</style>
