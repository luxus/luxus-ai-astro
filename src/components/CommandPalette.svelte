<script lang="ts">
  import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandGroupLabel,
    CommandInput,
    CommandItem,
    CommandItemText,
    CommandList,
    CommandSeparator,
  } from '@ui-sdk/svelte/command';
  import {
    Dialog,
    DialogBackdrop,
    DialogClose,
    DialogContent,
    DialogShortcut,
    DialogTitle,
    DialogTrigger,
  } from '@ui-sdk/svelte/dialog';
  import styles from './CommandPalette.module.css';

  let open = $state(false);

  const navItems = [
    { value: 'nav:/', label: 'Overview', meta: '/', keywords: ['home', 'index', 'start'] },
    { value: 'nav:/cv', label: 'Curriculum Vitae', meta: '/cv', keywords: ['resume', 'experience', 'work'] },
    { value: 'nav:/blog', label: 'Blog & Notes', meta: '/blog', keywords: ['writing', 'articles', 'posts'] },
    { value: 'nav:/rss.xml', label: 'RSS Feed', meta: '/rss.xml', keywords: ['feed', 'xml', 'subscribe'] },
    { value: 'nav:/_emdash/admin', label: 'EmDash CMS Admin', meta: '/_emdash/admin', keywords: ['cms', 'admin', 'edit'] },
  ];

  const socialItems = [
    { value: 'ext:https://github.com/luxus', label: 'GitHub — @luxus', meta: 'External', keywords: ['code', 'repos'] },
    { value: 'ext:https://www.linkedin.com/in/luxus', label: 'LinkedIn — Kai Löhnert', meta: 'External', keywords: ['profile', 'network'] },
    { value: 'ext:https://x.com/luxus', label: 'X — @luxus', meta: 'External', keywords: ['twitter', 'social'] },
  ];

  const actionItems = [
    { value: 'act:print', label: 'Print / Save Page as PDF', meta: 'Print', keywords: ['pdf', 'export', 'cv'] },
    { value: 'theme:light', label: 'Theme: Light', meta: 'Appearance', keywords: ['day', 'bright'] },
    { value: 'theme:dark', label: 'Theme: Dark', meta: 'Appearance', keywords: ['night', 'obsidian'] },
    { value: 'theme:system', label: 'Theme: Auto (System)', meta: 'Appearance', keywords: ['os', 'default'] },
  ];

  function handleAction(value: string) {
    open = false;

    if (value.startsWith('nav:')) {
      const target = value.slice(4);
      window.location.assign(target);
      return;
    }

    if (value.startsWith('ext:')) {
      const url = value.slice(4);
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }

    if (value === 'act:print') {
      requestAnimationFrame(() => window.print());
      return;
    }

    if (value.startsWith('theme:')) {
      const mode = value.slice(6);
      window.dispatchEvent(new CustomEvent('luxus:theme-change', { detail: mode }));
    }
  }
</script>

<Dialog bind:open>
  <DialogTrigger class={styles.trigger} shortcut="mod+k" aria-label="Open command palette">
    <span>Index</span>
    <DialogShortcut class={styles.triggerShortcut} />
  </DialogTrigger>

  <DialogBackdrop class={styles.backdrop} />

  <DialogContent class={styles.content}>
    <div class={styles.header}>
      <DialogTitle class={styles.title}>Dossier Index</DialogTitle>
      <DialogClose class={styles.closeBtn} aria-label="Close command palette">ESC</DialogClose>
    </div>

    <Command class={styles.command} onAction={handleAction}>
      <div class={styles.inputWrap}>
        <span class={styles.promptMark} aria-hidden="true">/</span>
        <CommandInput
          class={styles.input}
          aria-label="Search routes and actions"
          placeholder="Jump to CV, blog, links, or theme…"
        />
      </div>

      <CommandEmpty class={styles.empty}>No matching index entry.</CommandEmpty>

      <CommandList class={styles.list}>
        <CommandGroup>
          <CommandGroupLabel class={styles.groupLabel}>Navigate</CommandGroupLabel>
          {#each navItems as item (item.value)}
            <CommandItem class={styles.item} value={item.value} keywords={item.keywords}>
              <CommandItemText>{item.label}</CommandItemText>
              <span class={styles.itemMeta}>{item.meta}</span>
            </CommandItem>
          {/each}
        </CommandGroup>

        <CommandSeparator class={styles.separator} />

        <CommandGroup>
          <CommandGroupLabel class={styles.groupLabel}>Connect</CommandGroupLabel>
          {#each socialItems as item (item.value)}
            <CommandItem class={styles.item} value={item.value} keywords={item.keywords}>
              <CommandItemText>{item.label}</CommandItemText>
              <span class={styles.itemMeta}>{item.meta}</span>
            </CommandItem>
          {/each}
        </CommandGroup>

        <CommandSeparator class={styles.separator} />

        <CommandGroup>
          <CommandGroupLabel class={styles.groupLabel}>Actions</CommandGroupLabel>
          {#each actionItems as item (item.value)}
            <CommandItem class={styles.item} value={item.value} keywords={item.keywords}>
              <CommandItemText>{item.label}</CommandItemText>
              <span class={styles.itemMeta}>{item.meta}</span>
            </CommandItem>
          {/each}
        </CommandGroup>
      </CommandList>
    </Command>
  </DialogContent>
</Dialog>
