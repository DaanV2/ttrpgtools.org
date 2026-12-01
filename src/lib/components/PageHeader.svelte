<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    title: string;
    /** Optional line of text below the title */
    subtitle?: string;
    /** Extra content shown next to the title, such as action buttons */
    actions?: Snippet;
  }

  let { title, subtitle = undefined, actions = undefined }: Props = $props();
</script>

<div class="flex w-full flex-col items-center gap-3 pt-6 text-center">
  <div class="flex w-full items-center justify-center gap-4">
    <h1 class="text-4xl font-light tracking-tight sm:text-5xl">{title}</h1>
    {@render actions?.()}
  </div>
  {#if subtitle}
    <p class="text-muted">{subtitle}</p>
  {/if}
  <hr class="bg-accent mt-3 h-1 w-24 rounded-full border-0" />
</div>
