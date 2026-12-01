<script lang="ts">
    import CircleButton from "$lib/components/buttons/CircleButton.svelte";
    import { PersistedState } from "$lib/storage/persisted.svelte";

    interface Entity {
        id: string
        name: string
        hp: {
            value: number,
            max: number,
        }
    }

    const entities = new PersistedState<Entity[]>('initiative-current', []);

    // Drop malformed entries and give older saved entries an id
    entities.current = entities.current
        .filter((e) => e?.name !== undefined && e?.hp !== undefined)
        .map((e) => ({ ...e, id: e.id ?? crypto.randomUUID() }));

    function addEntity() {
        entities.current.push({ id: crypto.randomUUID(), name: "", hp: { value: 10, max: 10 } });
    }

    function removeEntity(id: string) {
        entities.current = entities.current.filter((e) => e.id !== id);
        delete amounts[id];
    }

    // The amount typed in per character, not persisted
    let amounts: Record<string, number | null> = $state({});

    function changeHp(e: Entity, direction: 1 | -1) {
        const amount = Math.abs(amounts[e.id] ?? 0);
        if (amount === 0) return;

        e.hp.value = clamp(e.hp.value + direction * amount, 0, e.hp.max);
        amounts[e.id] = null;
    }

    // While typing, valid numbers are applied directly. On commit (Enter / leaving the field),
    // the input is synced back since clamped or invalid input may leave the state unchanged.
    function setHp(e: Entity, input: HTMLInputElement, commit: boolean) {
        if (!Number.isNaN(input.valueAsNumber)) {
            e.hp.value = clamp(Math.round(input.valueAsNumber), 0, e.hp.max);
        }
        if (commit) input.value = String(e.hp.value);
    }

    function setMaxHp(e: Entity, input: HTMLInputElement, commit: boolean) {
        if (!Number.isNaN(input.valueAsNumber) && input.valueAsNumber >= 1) {
            e.hp.max = Math.round(input.valueAsNumber);
        }
        if (commit) {
            // Only clamp on commit, otherwise typing "20" would cut the HP down to 2 first
            e.hp.value = Math.min(e.hp.value, e.hp.max);
            input.value = String(e.hp.max);
        }
    }

    function clamp(value: number, min: number, max: number) {
        return Math.min(max, Math.max(min, value));
    }

    const hpInputClass =
        "hover:bg-black/30 focus:border-tertiary w-[5ch] cursor-text [appearance:textfield] rounded-md border-0 border-b-2 border-transparent bg-black/20 px-1 py-0.5 text-center text-sm text-inherit focus:ring-0 focus:outline-hidden [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none";
</script>

<svelte:head>
    <title>Initative tracker</title>
</svelte:head>

<div class="mx-auto flex w-full max-w-4xl flex-col gap-4 p-4">
    <div class="flex items-center justify-between">
        <h1 class="text-4xl">Initiative</h1>
        <CircleButton icon="plus" label="Add character" onclick={addEntity} />
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        {#each entities.current as e (e.id)}
            <div class="bg-secondary flex items-center gap-3 rounded-lg p-3 text-white shadow-md">
                <div class="flex min-w-0 flex-1 flex-col">
                    <input
                        type="text"
                        bind:value={e.name}
                        placeholder="Character name"
                        aria-label="Character name"
                        class="hover:border-secondary-highlight focus:border-tertiary w-full rounded-none border-0 border-b-2 border-transparent bg-transparent px-0 py-1 text-lg font-semibold text-inherit placeholder:text-white/50 focus:ring-0 focus:outline-hidden"
                    />
                    <!-- Heal/damage controls show while hovering or focusing the HP section, and always on touch screens -->
                    <div class="group">
                        <!-- Click a number to overwrite it, saved on Enter or when leaving the field -->
                        <div class="flex items-center gap-1 text-sm text-white/80" class:text-red-300={e.hp.value === 0}>
                            <span>HP</span>
                            <input
                                type="number"
                                min="0"
                                max={e.hp.max}
                                value={e.hp.value}
                                aria-label="Current HP of {e.name || 'character'}"
                                class={hpInputClass}
                                onfocus={(ev) => ev.currentTarget.select()}
                                oninput={(ev) => setHp(e, ev.currentTarget, false)}
                                onchange={(ev) => setHp(e, ev.currentTarget, true)}
                            />
                            <span>/</span>
                            <input
                                type="number"
                                min="1"
                                value={e.hp.max}
                                aria-label="Max HP of {e.name || 'character'}"
                                class={hpInputClass}
                                onfocus={(ev) => ev.currentTarget.select()}
                                oninput={(ev) => setMaxHp(e, ev.currentTarget, false)}
                                onchange={(ev) => setMaxHp(e, ev.currentTarget, true)}
                            />
                        </div>

                        <div class="mt-2 flex items-center gap-2 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100">
                            <input
                                type="number"
                                min="0"
                                bind:value={amounts[e.id]}
                                placeholder="0"
                                aria-label="Heal or damage amount for {e.name || 'character'}"
                                class="focus:border-tertiary w-16 rounded-md border-0 border-b-2 border-transparent bg-black/20 px-2 py-1 text-sm text-inherit placeholder:text-white/40 focus:ring-0 focus:outline-hidden"
                            />
                            <button
                                type="button"
                                class="cursor-pointer rounded-md bg-green-600 px-2.5 py-1 text-sm font-medium hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                                disabled={!amounts[e.id]}
                                onclick={() => changeHp(e, 1)}
                            >Heal</button>
                            <button
                                type="button"
                                class="cursor-pointer rounded-md bg-red-600 px-2.5 py-1 text-sm font-medium hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                                disabled={!amounts[e.id]}
                                onclick={() => changeHp(e, -1)}
                            >Damage</button>
                        </div>
                    </div>
                </div>
                <CircleButton icon="trash" label="Remove {e.name || 'character'}" size="xs" class="self-start" onclick={() => removeEntity(e.id)} />
            </div>
        {/each}
    </div>
</div>
