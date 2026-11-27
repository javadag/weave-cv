<template>
  <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    <div
      v-for="i in 8"
      :key="i"
      class="bg-default border-default animate-pulse overflow-hidden rounded-xl border shadow-xs"
    >
      <!-- Preview frame -->
      <div class="bg-muted/40 h-56 p-2.5">
        <div class="border-default/60 flex h-full flex-col overflow-hidden rounded-lg border">
          <div class="bg-muted/60 flex flex-col gap-1.5 px-4 py-3">
            <div class="bg-elevated h-4 w-1/2 rounded" />
            <div class="bg-accented/70 h-3 w-1/3 rounded" />
            <div class="bg-accented/50 mt-0.5 h-2.5 w-2/3 rounded" />
          </div>
          <div class="bg-muted/20 flex flex-1 flex-col gap-2.5 p-3">
            <div class="flex flex-col gap-1">
              <div class="bg-accented/60 h-2 w-1/4 rounded" />
              <div class="bg-accented/40 h-2.5 w-3/4 rounded" />
              <div class="bg-accented/40 h-2.5 w-1/2 rounded" />
            </div>
            <div class="flex flex-col gap-1">
              <div class="bg-accented/60 h-2 w-1/3 rounded" />
              <div class="bg-accented/40 h-2.5 w-4/5 rounded" />
              <div class="bg-accented/40 h-2.5 w-3/5 rounded" />
            </div>
          </div>
        </div>
      </div>

      <!-- Card footer: title, date + menu icon -->
      <div class="border-default/60 flex items-center justify-between gap-2 border-t px-3.5 py-3">
        <div class="flex min-w-0 flex-1 flex-col gap-1.5">
          <div class="bg-elevated h-4 w-3/4 rounded" />
          <div class="bg-elevated/70 h-3 w-2/5 rounded" />
        </div>
        <div class="bg-elevated size-6 shrink-0 rounded" />
      </div>
    </div>
  </div>
</template>
