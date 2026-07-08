<script lang="ts">
  import { session } from "$lib/state/session.svelte";
  import { RiArrowLeftLine } from "$lib/icons.js";

  const user = $derived(session.user);

  const notifications = [
    { label: "Email notifications", desc: "New charts from creators you follow.", on: true },
    { label: "Push notifications", desc: "Comments and replies on your charts.", on: false },
    { label: "Weekly digest", desc: "A summary of trending charts every week.", on: true },
  ];
</script>

<svelte:head>
  <title>Settings — UntitledCharts</title>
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
    <h1 class="font-heading text-2xl font-bold tracking-tight">Settings</h1>
    <p class="text-muted-foreground text-sm">Manage your account and preferences.</p>
  </header>

  <!-- Account -->
  <section class="bg-card ring-border/70 space-y-4 rounded-2xl border p-5 ring-1">
    <h2 class="font-heading font-semibold">Account</h2>
    <div class="grid gap-4 sm:grid-cols-2">
      <label class="block space-y-1.5">
        <span class="text-muted-foreground text-xs font-medium">Username</span>
        <input
          value={user?.username ?? ""}
          disabled
          class="bg-muted/40 text-muted-foreground h-10 w-full rounded-xl border px-3 text-sm"
        />
      </label>
      <label class="block space-y-1.5">
        <span class="text-muted-foreground text-xs font-medium">Role</span>
        <input
          value={user?.role ?? ""}
          disabled
          class="bg-muted/40 text-muted-foreground h-10 w-full rounded-xl border px-3 text-sm"
        />
      </label>
    </div>
  </section>

  <!-- Notifications -->
  <section class="bg-card ring-border/70 space-y-2 rounded-2xl border p-5 ring-1">
    <h2 class="font-heading font-semibold">Notifications</h2>
    <ul class="divide-border/60 divide-y">
      {#each notifications as n (n.label)}
        <li class="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-0">
          <div class="min-w-0">
            <p class="text-sm font-medium">{n.label}</p>
            <p class="text-muted-foreground text-xs">{n.desc}</p>
          </div>
          <input type="checkbox" checked={n.on} disabled class="toggle toggle-primary shrink-0" />
        </li>
      {/each}
    </ul>
  </section>

  <!-- Privacy -->
  <section class="bg-card ring-border/70 space-y-2 rounded-2xl border p-5 ring-1">
    <h2 class="font-heading font-semibold">Privacy</h2>
    <div class="flex items-center justify-between gap-4 py-2">
      <div class="min-w-0">
        <p class="text-sm font-medium">Public library</p>
        <p class="text-muted-foreground text-xs">Let others see your saved collections.</p>
      </div>
      <input type="checkbox" checked disabled class="toggle toggle-primary shrink-0" />
    </div>
  </section>

  <p class="text-muted-foreground rounded-xl border border-dashed px-4 py-3 text-center text-xs">
    These settings are a front-end mock — changes aren't saved yet.
  </p>
</main>
