import { afterNavigate, replaceState } from '$app/navigation';
import { page } from '$app/state';

export interface QuerySyncOptions<T> {
    /** Reads the state, any reactive state read here is tracked */
    get: () => T;
    /** Applies a value decoded from the URL, validate it here since the URL can be anything */
    set: (value: T) => void;
    /** When true, the parameter is removed from the URL instead. Defaults to never */
    isEmpty?: (value: T) => boolean;
    /** Defaults to URL-safe base64 of the JSON */
    encode?: (value: T) => string;
    /** Defaults to the reverse of the default `encode`, may throw on malformed input */
    decode?: (raw: string) => T;
    /** Milliseconds to wait for changes to settle before updating the URL */
    delay?: number;
}

/**
 * Mirrors state into a query parameter so it can be shared by link.
 * - On page load, a parameter that decodes is passed to `set` and takes precedence over the current state.
 * - After that, every change is written to the URL with `replaceState`, so no history entries are added.
 *   Writes are debounced, since browsers throttle `replaceState` and typing changes state on every keystroke.
 *
 * Must be called during component initialisation.
 *
 * @example
 * const party = new PersistedState('initiative', [] as Combatant[]);
 * syncQueryParam('party', {
 *     get: () => party.current,
 *     set: (value) => { if (Array.isArray(value)) party.current = value; },
 *     isEmpty: (value) => value.length === 0
 * });
 */
export function syncQueryParam<T>(key: string, options: QuerySyncOptions<T>): void {
    const {
        get,
        set,
        isEmpty = () => false,
        encode = (value) => toBase64(JSON.stringify(value)),
        decode = (raw) => JSON.parse(fromBase64(raw)) as T,
        delay = 300
    } = options;

    let ready = $state(false);

    afterNavigate(() => {
        const raw = page.url.searchParams.get(key);
        if (raw !== null) {
            try {
                set(decode(raw));
            } catch {
                // Malformed parameter, keep the current state
            }
        }
        ready = true;
    });

    $effect(() => {
        if (!ready) return;

        const value = $state.snapshot(get()) as T;
        // Runs outside the effect, so reading page.url here doesn't add it as a dependency
        const timeout = setTimeout(() => {
            // A throwaway copy that is only handed to replaceState, nothing reads it reactively
            // eslint-disable-next-line svelte/prefer-svelte-reactivity
            const url = new URL(page.url);
            if (isEmpty(value)) url.searchParams.delete(key);
            else url.searchParams.set(key, encode(value));
            // Copied from page.url, so the base path is already included and resolve() has nothing to add
            // eslint-disable-next-line svelte/no-navigation-without-resolve
            replaceState(url, page.state);
        }, delay);
        return () => clearTimeout(timeout);
    });
}

/** URL-safe base64 of the UTF-8 bytes, plain `btoa` only handles Latin-1 so text like "Zoë" would throw */
export function toBase64(text: string): string {
    const binary = Array.from(new TextEncoder().encode(text), (b) => String.fromCharCode(b)).join('');
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** Reverse of `toBase64`, also accepts standard base64. Throws on malformed input */
export function fromBase64(encoded: string): string {
    const binary = atob(encoded.replace(/-/g, '+').replace(/_/g, '/'));
    return new TextDecoder().decode(Uint8Array.from(binary, (c) => c.charCodeAt(0)));
}
