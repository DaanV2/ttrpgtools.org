<script lang="ts">
    import PageHeader from "$lib/components/PageHeader.svelte";
    import CircleButton from "$lib/components/buttons/CircleButton.svelte";
    import { PersistedState } from "$lib/storage/persisted.svelte";
    import { syncQueryParam } from "$lib/storage/query.svelte";

    interface Entity {
        id: string
        name: string
        initiative: number
        hp: {
            value: number,
            max: number,
        }
    }

    const entities = new PersistedState<Entity[]>('initiative-current', []);

    // Drop malformed entries and fill in fields missing from older saved entries or hand-edited URLs
    function normalize(list: Entity[]): Entity[] {
        return list
            .filter((e) => e?.name !== undefined && e?.hp !== undefined)
            .map((e) => ({ ...e, id: e.id ?? crypto.randomUUID(), initiative: e.initiative ?? 0 }));
    }

    entities.current = normalize(entities.current);

    // Mirrored into the URL so an encounter can be shared by link, a valid link takes precedence over localStorage
    syncQueryParam("entities", {
        get: () => entities.current,
        set: (list) => {
            if (Array.isArray(list)) entities.current = normalize(list);
        },
        isEmpty: (list) => list.length === 0
    });

    // Highest initiative first, ties keep the order they were added in
    const sorted = $derived([...entities.current].sort((a, b) => b.initiative - a.initiative));

    const turn = new PersistedState<{ activeId: string | null; round: number }>('initiative-turn', {
        activeId: null,
        round: 1
    });

    function nextTurn() {
        if (sorted.length === 0) return;

        const index = sorted.findIndex((e) => e.id === turn.current.activeId);
        if (index === -1) {
            turn.current.activeId = sorted[0].id;
        } else if (index === sorted.length - 1) {
            turn.current.activeId = sorted[0].id;
            turn.current.round++;
        } else {
            turn.current.activeId = sorted[index + 1].id;
        }
    }

    function addEntity() {
        entities.current.push({ id: crypto.randomUUID(), name: "", initiative: 0, hp: { value: 10, max: 10 } });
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

    // Only applied on commit, so the card doesn't jump to a new spot while typing
    function setInitiative(e: Entity, input: HTMLInputElement) {
        if (!Number.isNaN(input.valueAsNumber)) {
            e.initiative = input.valueAsNumber;
        }
        input.value = String(e.initiative);
    }

    function healthClass(e: Entity) {
        if (e.hp.value <= 0) return "bg-red-900";
        if (e.hp.value <= e.hp.max / 2) return "bg-yellow-700";
        return "bg-neutral";
    }

    function clamp(value: number, min: number, max: number) {
        return Math.min(max, Math.max(min, value));
    }

    const hpInputClass =
        "hover:bg-black/30 focus:border-white w-[5ch] cursor-text [appearance:textfield] rounded-md border-0 border-b-2 border-transparent bg-black/20 px-1 py-0.5 text-center text-sm text-inherit focus:ring-0 focus:outline-hidden [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none";
</script>

<svelte:head>
    <title>Initiative tracker | TTRPG Tools</title>
</svelte:head>

<div class="page max-w-4xl">
    <PageHeader title="Initiative" subtitle="Keep track of the battle" />

    <div class="flex w-full flex-wrap items-center gap-3">
        <button
            type="button"
            class="btn btn-accent"
            disabled={sorted.length === 0}
            onclick={nextTurn}
        >{turn.current.activeId === null ? "Start combat" : "Next turn"}</button>
        {#if turn.current.activeId !== null}
            <span class="text-lg font-semibold">Round {turn.current.round}</span>
            <button type="button" class="text-muted hover:text-text cursor-pointer text-sm underline" onclick={() => turn.reset()}>Reset</button>
        {/if}
        <CircleButton icon="plus" label="Add character" class="ml-auto" onclick={addEntity} />
    </div>

    {#if sorted.length === 0}
        <div class="border-border text-muted w-full rounded-lg border-2 border-dashed p-8 text-center">
            No characters yet. Add one with the <span class="font-semibold">+</span> button.
        </div>
    {/if}

    <!-- Zigzag: the second column is shifted down half a card, the padding makes room for the shifted last card -->
    <div class="grid w-full grid-cols-1 gap-4 md:grid-cols-2 md:pb-16 md:[&>*:nth-child(even)]:translate-y-1/2">
        {#each sorted as e (e.id)}
            {@const active = e.id === turn.current.activeId}
            <!-- The golden bars and glow mark whose turn it is -->
            <div
                class="{healthClass(e)} flex items-center gap-3 rounded-lg border-x-[6px] p-3 text-white transition-[color,background-color,box-shadow]"
                class:border-transparent={!active}
                class:shadow-md={!active}
                class:border-amber-800={active}
                class:shadow-[0_0_18px_4px_rgba(251,191,36,0.55)]={active}
                aria-current={active ? "true" : undefined}
            >
                <div class="flex flex-col items-center self-start">
                    <input
                        type="number"
                        value={e.initiative}
                        aria-label="Initiative of {e.name || 'character'}"
                        class="{hpInputClass} py-1 text-xl font-bold"
                        onfocus={(ev) => ev.currentTarget.select()}
                        onchange={(ev) => setInitiative(e, ev.currentTarget)}
                    />
                    <span class="text-[10px] tracking-wide text-white/60 uppercase">Init</span>
                </div>
                <div class="flex min-w-0 flex-1 flex-col">
                    <input
                        type="text"
                        bind:value={e.name}
                        placeholder="Character name"
                        aria-label="Character name"
                        class="hover:border-white/40 focus:border-white w-full rounded-none border-0 border-b-2 border-transparent bg-transparent px-0 py-1 text-lg font-semibold text-inherit placeholder:text-white/50 focus:ring-0 focus:outline-hidden"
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
                                class="focus:border-white w-16 rounded-md border-0 border-b-2 border-transparent bg-black/20 px-2 py-1 text-sm text-inherit placeholder:text-white/40 focus:ring-0 focus:outline-hidden"
                            />
                            <button
                                type="button"
                                class="btn btn-sm btn-success"
                                disabled={!amounts[e.id]}
                                onclick={() => changeHp(e, 1)}
                            >Heal</button>
                            <button
                                type="button"
                                class="btn btn-sm btn-danger"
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
