<script lang="ts">
  import ChartCollectionView from "$lib/components/chart-collection-view.svelte";
  import { savedCharts } from "$lib/data/index.js";
  import { RiArrowLeftLine, RiBookmarkLine } from "$lib/icons.js";

  const charts = savedCharts();
</script>

<svelte:head>
  <title>Library — UntitledCharts</title>
</svelte:head>

<main class="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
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
    <h1 class="font-heading inline-flex items-center gap-2 text-2xl font-bold tracking-tight">
      <RiBookmarkLine class="text-primary size-6" />
      Library
    </h1>
    <p class="text-muted-foreground text-sm">
      {charts.length} saved charts across all your collections.
    </p>
  </header>

  <ChartCollectionView {charts} emptyMessage="You haven't saved any charts yet." />
</main>
