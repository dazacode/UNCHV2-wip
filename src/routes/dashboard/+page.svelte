<script lang="ts">
  import DashboardStats from "$lib/components/dashboard-stats.svelte";
  import CollectionGrid from "$lib/components/collection-grid.svelte";
  import ChartSection from "$lib/components/chart-section.svelte";
  import CoverArt from "$lib/components/cover-art.svelte";
  import Button from "$lib/components/button.svelte";
  import { session } from "$lib/state/session.svelte";
  import { listCollections, savedCharts, dashboardStats } from "$lib/data/index.js";
  import { RiArrowRightLine, RiCompass3Line } from "$lib/icons.js";

  const user = $derived(session.user);
  const collections = listCollections();
  const saved = savedCharts();
  const stats = dashboardStats();
  const recent = saved.slice(0, 8);
</script>

<svelte:head>
  <title>Dashboard — UntitledCharts</title>
</svelte:head>

<main class="mx-auto max-w-5xl space-y-8 px-4 py-6 sm:space-y-10 sm:px-6 sm:py-8">
  <!-- Welcome -->
  <section class="flex items-center gap-4">
    <CoverArt
      id={user?.username ?? "guest"}
      title={user?.username ?? "?"}
      src={user?.avatar ?? null}
      rounded="rounded-2xl"
      class="size-14 shrink-0 sm:size-16"
    />
    <div class="min-w-0">
      <p class="text-muted-foreground text-sm">Welcome back,</p>
      <h1 class="font-heading truncate text-2xl font-bold tracking-tight sm:text-3xl">
        {user?.username ?? "there"}
      </h1>
    </div>
  </section>

  <DashboardStats {stats} />

  <!-- Collections -->
  <section class="space-y-5">
    <div class="flex items-end justify-between gap-3">
      <div class="space-y-0.5">
        <h2 class="font-heading text-lg font-semibold tracking-tight">Your collections</h2>
        <p class="text-muted-foreground text-sm">Folders of charts you've saved.</p>
      </div>
      <a
        href="/dashboard/collections"
        class="text-muted-foreground hover:text-foreground group inline-flex shrink-0 items-center gap-1 text-sm transition-colors"
      >
        View all
        <RiArrowRightLine
          class="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
        />
      </a>
    </div>
    <CollectionGrid {collections} />
  </section>

  <!-- Recently saved -->
  <ChartSection
    title="Recently saved"
    charts={recent}
    href="/dashboard/library"
    hrefLabel="View library"
    carousel
  />

  <!-- Continue browsing -->
  <section
    class="from-primary/12 via-card to-card ring-border/70 relative overflow-hidden rounded-3xl border bg-linear-to-br p-6 ring-1 sm:p-8"
  >
    <div
      class="relative z-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div class="space-y-1">
        <h2 class="font-heading text-lg font-semibold tracking-tight sm:text-xl">
          Looking for something new?
        </h2>
        <p class="text-muted-foreground text-sm">
          Discover fresh charts and staff picks to add to your collections.
        </p>
      </div>
      <Button href="/browse" class="shrink-0 rounded-full">
        <RiCompass3Line class="size-4" />
        Continue browsing
      </Button>
    </div>
  </section>
</main>
