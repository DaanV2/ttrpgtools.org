import { browser } from '$app/environment';

/**
 * Reactive state that is backed by localStorage.
 * - On creation, the stored value is loaded (or `initial` is used when nothing is stored).
 * - Every change to `current`, including deep changes such as `push` on an array
 *   or setting a property on an object, is written back to localStorage.
 * - Changes made in other tabs are picked up via the `storage` event.
 *
 * Values must be JSON serializable.
 *
 * @example
 * const party = new PersistedState('initiative', [] as Combatant[]);
 * party.current.push({ name: 'Goblin', initiative: 12 });
 */
export class PersistedState<T> {
    current = $state() as T;

    readonly #key: string;
    readonly #initial: T;
    readonly #destroy: () => void = () => {};

    constructor(key: string, initial: T) {
        this.#key = key;
        this.#initial = initial;
        this.current = load(key, initial);

        if (!browser) return;

        this.#destroy = $effect.root(() => {
            $effect(() => {
                // Snapshot reads the whole object, so any nested change re-runs this effect
                save(this.#key, $state.snapshot(this.current));
            });

            const onStorage = (event: StorageEvent) => {
                if (event.key !== this.#key) return;
                this.current = event.newValue === null ? structuredClone(this.#initial) : parse(event.newValue, this.#initial);
            };
            window.addEventListener('storage', onStorage);
            return () => window.removeEventListener('storage', onStorage);
        });
    }

    /** Restores the initial value (which is then also saved) */
    reset(): void {
        this.current = structuredClone(this.#initial);
    }

    /** Stops syncing with localStorage, use when the state is created outside a long-lived module */
    destroy(): void {
        this.#destroy();
    }
}

function load<T>(key: string, initial: T): T {
    if (!browser) return structuredClone(initial);

    try {
        const raw = localStorage.getItem(key);
        return raw === null ? structuredClone(initial) : parse(raw, initial);
    } catch {
        return structuredClone(initial);
    }
}

function parse<T>(raw: string, fallback: T): T {
    try {
        return JSON.parse(raw) as T;
    } catch {
        return structuredClone(fallback);
    }
}

function save(key: string, value: unknown): void {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
        // Storage can be full or blocked (e.g. private browsing)
        console.warn(`Failed to persist "${key}" to localStorage`, err);
    }
}
