<script>
  import { fade } from 'svelte/transition';

  /** @type {{ spell: import("../../../lib/content/spell").Spell }} */
  let { spell: item } = $props();
</script>

<li transition:fade class="border-border border-b py-1.5">
  <a
    href={item.link}
    class="hover:text-accent-text flex items-baseline justify-between gap-2 hover:underline"
    title="{item.level === 0 ? 'Cantrip' : `Level ${item.level}`} {item.school} for {item.classes}"
  >
    <span>{item.spell}</span>
    <span class="text-muted shrink-0 text-xs tabular-nums"
      >{item.level === 0 ? 'cantrip' : `lvl ${item.level}`}</span
    >
  </a>
</li>
