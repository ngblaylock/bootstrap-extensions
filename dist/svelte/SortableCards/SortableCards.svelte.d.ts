import { type Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { BseBaseVariant, BseIcon } from "../types.js";
declare function $$render<T = unknown>(): {
    props: Omit<HTMLAttributes<HTMLDivElement>, "children" | "onchange"> & {
        /** Array of items rendered as draggable cards (`$bindable`). */
        items: T[];
        /** Custom snippet for rendering each card's body. Receives `(item, index)`. */
        children?: Snippet<[item: T, index: number]>;
        /** Iconify icon for the drag handle. */
        handleIcon?: BseIcon;
        /** Disables drag-and-drop reordering. */
        isDisabled?: boolean;
        /** SortableJS animation duration in milliseconds. */
        animation?: number;
        /** Optional Bootstrap or BSE surface variant for each card. */
        colorVariant?: BseBaseVariant;
        /** Called when items are reordered. */
        onchange?: (items: T[]) => void;
        /** Reference to the root `.bse-sortable-cards` element. */
        elementRef?: HTMLDivElement | null;
    };
    exports: {};
    bindings: "elementRef" | "items";
    slots: {};
    events: {};
};
declare class __sveltets_Render<T = unknown> {
    props(): ReturnType<typeof $$render<T>>['props'];
    events(): ReturnType<typeof $$render<T>>['events'];
    slots(): ReturnType<typeof $$render<T>>['slots'];
    bindings(): "elementRef" | "items";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <T = unknown>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<T>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<T>['props']>, ReturnType<__sveltets_Render<T>['events']>, ReturnType<__sveltets_Render<T>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<T>['bindings']>;
    } & ReturnType<__sveltets_Render<T>['exports']>;
    <T = unknown>(internal: unknown, props: ReturnType<__sveltets_Render<T>['props']> & {}): ReturnType<__sveltets_Render<T>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const SortableCards: $$IsomorphicComponent;
type SortableCards<T = unknown> = InstanceType<typeof SortableCards<T>>;
export default SortableCards;
