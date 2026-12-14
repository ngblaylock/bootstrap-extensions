import type { HTMLAttributes } from "svelte/elements";
import type { BseBaseVariant, SegmentedControlItem } from "./types.js";
declare function $$render<T = unknown>(): {
    props: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
        /** Segment options rendered as a radio button group. */
        items: SegmentedControlItem<T>[];
        /** Currently selected segment value (`$bindable`). */
        value?: T;
        /** Optional radio group `name` attribute (defaults to an auto-generated unique name). */
        name?: string;
        /** Optional Bootstrap button size (`'sm' | 'lg' | ''`). */
        size?: "sm" | "lg" | "";
        /** Optional active segment color variant (defaults to primary). */
        colorVariant?: BseBaseVariant;
        /** Renders pill-rounded corners. Defaults to `true` when every item has an `icon`. */
        isPill?: boolean;
        /** Disables all segments in the group. */
        disabled?: boolean;
        /** Reference to the root `.segmented-control` element. */
        elementRef?: HTMLDivElement | null;
    };
    exports: {};
    bindings: "value" | "elementRef";
    slots: {};
    events: {};
};
declare class __sveltets_Render<T = unknown> {
    props(): ReturnType<typeof $$render<T>>['props'];
    events(): ReturnType<typeof $$render<T>>['events'];
    slots(): ReturnType<typeof $$render<T>>['slots'];
    bindings(): "value" | "elementRef";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <T = unknown>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<T>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<T>['props']>, ReturnType<__sveltets_Render<T>['events']>, ReturnType<__sveltets_Render<T>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<T>['bindings']>;
    } & ReturnType<__sveltets_Render<T>['exports']>;
    <T = unknown>(internal: unknown, props: ReturnType<__sveltets_Render<T>['props']> & {}): ReturnType<__sveltets_Render<T>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const SegmentedControl: $$IsomorphicComponent;
type SegmentedControl<T = unknown> = InstanceType<typeof SegmentedControl<T>>;
export default SegmentedControl;
