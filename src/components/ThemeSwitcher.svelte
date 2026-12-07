<script lang="ts">
  import { onMount } from 'svelte';
  import {
    SegmentedControl,
    SegmentedControlIndicator,
    SegmentedControlItem,
  } from '@ui-sdk/svelte/segmented-control';
  import styles from './ThemeSwitcher.module.css';

  type ThemeMode = 'light' | 'system' | 'dark';

  let mode = $state<ThemeMode>('system');

  function applyTheme(next: ThemeMode) {
    mode = next;
    try {
      if (next === 'system') {
        localStorage.removeItem('luxus-theme');
        delete document.documentElement.dataset.theme;
      } else {
        localStorage.setItem('luxus-theme', next);
        document.documentElement.dataset.theme = next;
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  onMount(() => {
    try {
      const saved = localStorage.getItem('luxus-theme');
      if (saved === 'light' || saved === 'dark') {
        mode = saved;
      }
    } catch {
      // Keep default system mode
    }

    const onExternalTheme = (event: Event) => {
      const detail = (event as CustomEvent<ThemeMode>).detail;
      if (detail === 'light' || detail === 'dark' || detail === 'system') {
        applyTheme(detail);
      }
    };

    window.addEventListener('luxus:theme-change', onExternalTheme);
    return () => window.removeEventListener('luxus:theme-change', onExternalTheme);
  });
</script>

<SegmentedControl
  class={styles.control}
  aria-label="Color theme"
  value={mode}
  onValueChange={(next) => {
    if (next === 'light' || next === 'system' || next === 'dark') {
      applyTheme(next);
    }
  }}
>
  <SegmentedControlIndicator class={styles.indicator} />
  <SegmentedControlItem class={styles.item} value="light">Light</SegmentedControlItem>
  <SegmentedControlItem class={styles.item} value="system">Auto</SegmentedControlItem>
  <SegmentedControlItem class={styles.item} value="dark">Dark</SegmentedControlItem>
</SegmentedControl>
