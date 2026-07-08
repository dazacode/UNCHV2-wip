<script lang="ts">
  import { cn } from "$lib/utils.js";
  import Button from "$lib/components/button.svelte";
  import DifficultyBadge from "$lib/components/difficulty-badge.svelte";
  import { setMode, userPrefersMode } from "mode-watcher";
  import { RiArrowLeftLine, RiHeart3Fill, RiCheckLine } from "$lib/icons.js";

  const modes = [
    { value: "light", label: "Light" },
    { value: "dark", label: "Dark" },
    { value: "system", label: "System" },
  ] as const;

  const accents = [
    { name: "Violet", color: "oklch(0.5 0.24 262)" },
    { name: "Sky", color: "oklch(0.58 0.17 240)" },
    { name: "Emerald", color: "oklch(0.62 0.15 160)" },
    { name: "Rose", color: "oklch(0.6 0.22 15)" },
    { name: "Amber", color: "oklch(0.72 0.17 65)" },
  ];

  let activeAccent = $state("Violet");

  // Only reflect the live mode after mount so SSR + hydration agree.
  let mounted = $state(false);
  $effect(() => {
    mounted = true;
  });

  function applyAccent(a: { name: string; color: string }) {
    activeAccent = a.name;
    const root = document.documentElement;
    root.style.setProperty("--primary", a.color);
    root.style.setProperty("--ring", a.color);
  }

  function resetAccent() {
    activeAccent = "Violet";
    const root = document.documentElement;
    root.style.removeProperty("--primary");
    root.style.removeProperty("--ring");
  }
</script>

<svelte:head>
  <title>Customize Theme — UntitledCharts</title>
</svelte:head>

<main class="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
  <a
    href="/dashboard"
    class="text-muted-foreground hover:text-foreground group inline-flex items-center gap-1.5 text-sm transition-colors"
  >
    <RiArrowLeftLine
      class="size-4 transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none"
    />
    Dashboard
  </a>

  <header class="space-y-1">
    <h1 class="font-heading text-2xl font-bold tracking-tight">Customize Theme</h1>
    <p class="text-muted-foreground text-sm">Tune the look of UntitledCharts to your taste.</p>
  </header>

  <!-- Appearance -->
  <section class="bg-card ring-border/70 space-y-3 rounded-2xl border p-5 ring-1">
    <div class="space-y-0.5">
      <h2 class="font-heading font-semibold">Appearance</h2>
      <p class="text-muted-foreground text-sm">Choose light, dark, or match your system.</p>
    </div>
    <div class="bg-muted/50 inline-flex items-center rounded-xl border p-1">
      {#each modes as m (m.value)}
        {@const active = mounted && userPrefersMode.current === m.value}
        <button
          type="button"
          onclick={() => setMode(m.value)}
          aria-pressed={active}
          class={cn(
            "rounded-lg px-4 py-1.5 text-sm font-medium transition-colors",
            active
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {m.label}
        </button>
      {/each}
    </div>
  </section>

  <!-- Accent color -->
  <section class="bg-card ring-border/70 space-y-4 rounded-2xl border p-5 ring-1">
    <div class="space-y-0.5">
      <h2 class="font-heading font-semibold">Accent color</h2>
      <p class="text-muted-foreground text-sm">Recolor buttons, links and highlights across the app.</p>
    </div>

    <div class="flex flex-wrap items-center gap-3">
      {#each accents as a (a.name)}
        <button
          type="button"
          onclick={() => applyAccent(a)}
          aria-label={a.name}
          aria-pressed={activeAccent === a.name}
          class={cn(
            "ring-offset-card grid size-9 place-items-center rounded-full ring-2 ring-offset-2 transition-transform hover:scale-105",
            activeAccent === a.name ? "ring-foreground/60" : "ring-transparent",
          )}
          style="background-color: {a.color}"
        >
          {#if activeAccent === a.name}
            <RiCheckLine class="size-4 text-white" />
          {/if}
        </button>
      {/each}
      <button
        type="button"
        onclick={resetAccent}
        class="text-muted-foreground hover:text-foreground text-sm underline underline-offset-2"
      >
        Reset
      </button>
    </div>

    <!-- live preview -->
    <div class="border-border/60 flex flex-wrap items-center gap-3 rounded-xl border border-dashed p-4">
      <Button size="sm" class="rounded-full">Primary button</Button>
      <DifficultyBadge difficulty="MASTER" level={32} />
      <span class="text-primary inline-flex items-center gap-1 text-sm font-medium">
        <RiHeart3Fill class="size-4" />
        Accent link
      </span>
    </div>
  </section>

  <p class="text-muted-foreground rounded-xl border border-dashed px-4 py-3 text-center text-xs">
    Accent changes apply live but reset on reload — this is a front-end preview.
  </p>
</main>
