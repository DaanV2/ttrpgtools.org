<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';

  interface Props extends HTMLButtonAttributes {
    icon: 'plus' | 'trash';
    /** Accessible name, also shown as tooltip */
    label: string;
    size?: 'xs' | 'sm' | 'md' | 'lg';
  }

  let { icon, label, size = 'md', class: className = '', ...rest }: Props = $props();

  const sizes = {
    xs: 'h-6 w-6',
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12'
  };

  const iconSizes = {
    xs: 'h-3 w-3',
    sm: 'h-3.5 w-3.5',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  };

  const colors = {
    plus: 'bg-accent text-on-accent hover:bg-accent-hover focus-visible:ring-accent/50',
    trash: 'bg-danger text-white hover:bg-danger-hover focus-visible:ring-danger/50'
  };
</script>

<button
  type="button"
  aria-label={label}
  title={label}
  class="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full shadow-md transition-colors focus-visible:ring-4 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 {sizes[size]} {colors[icon]} {className}"
  {...rest}
>
  {#if icon === 'plus'}
    <svg class={iconSizes[size]} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  {:else if icon === 'trash'}
    <svg class={iconSizes[size]} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6" />
    </svg>
  {/if}
</button>
