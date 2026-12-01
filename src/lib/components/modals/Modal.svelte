<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    open?: boolean;
    title?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    /** Close the modal when clicking outside of it */
    dismissable?: boolean;
    onclose?: () => void;
    children?: Snippet;
    footer?: Snippet<[close: () => void]>;
  }

  let {
    open = $bindable(false),
    title = undefined,
    size = 'md',
    dismissable = true,
    onclose = undefined,
    children = undefined,
    footer = undefined
  }: Props = $props();

  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl'
  };

  let dialog: HTMLDialogElement | undefined = $state();

  $effect(() => {
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  });

  function close() {
    open = false;
  }
</script>

<!-- Native <dialog> handles focus trapping and closing with Escape -->
<dialog
  bind:this={dialog}
  class="bg-surface text-text border-border m-auto border w-[calc(100%-2rem)] {sizes[size]} rounded-lg p-0 shadow-xl backdrop:bg-black/60"
  aria-labelledby={title ? 'modal-title' : undefined}
  onclose={() => {
    open = false;
    onclose?.();
  }}
  onclick={(e) => {
    if (dismissable && e.target === dialog) close();
  }}
>
  <div class="flex flex-col gap-4 p-4 sm:p-6">
    <header class="flex items-center justify-between gap-4">
      {#if title}
        <h3 id="modal-title" class="text-xl font-bold">{title}</h3>
      {/if}
      <button
        type="button"
        class="hover:bg-surface-alt text-muted hover:text-text ml-auto cursor-pointer rounded-lg p-1.5 text-sm"
        aria-label="Close"
        onclick={close}
      >
        <svg class="h-4 w-4" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M1 1l12 12M13 1L1 13" />
        </svg>
      </button>
    </header>

    {@render children?.()}

    {#if footer}
      <footer class="flex justify-end gap-2">
        {@render footer(close)}
      </footer>
    {/if}
  </div>
</dialog>
