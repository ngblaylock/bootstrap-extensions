<script lang="ts">
  import { resolve } from "$app/paths";
  import type { AppNavItems } from "@ngblaylock/bootstrap-extensions/svelte";

  const navItems: AppNavItems = {
    brand: {
      icon: "mdi:bootstrap",
      label: "MyApp",
      href: resolve("/app-nav"),
    },
    links: [
      {
        icon: "mdi:home",
        label: "Home",
        href: resolve("/app-nav"),
        isActive: true,
      },
      {
        icon: "mdi:folder-outline",
        label: "SideNav",
        href: resolve("/side-nav"),
      },
      {
        icon: "mdi:cog-outline",
        label: "Config",
        href: resolve("/configuration"),
      },
    ],
  };
</script>

<div class="border rounded overflow-hidden">
  <BeAppNav {navItems} colorVariant="base-2" style="min-height: 320px">
    <div class="p-4">
      <h5 class="mb-2">Base Surface AppNav</h5>
      <p class="mb-0 text-body-secondary">
        Using <code>colorVariant="base-2"</code> (<code>
          .bg-base-2 .text-body
        </code>) adapts automatically to both light and dark modes.
      </p>
    </div>
  </BeAppNav>
</div>
