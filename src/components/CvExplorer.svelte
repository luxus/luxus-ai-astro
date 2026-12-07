<script lang="ts">
  import {
    Accordion,
    AccordionHeader,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
  } from '@ui-sdk/svelte/accordion';
  import { Button } from '@ui-sdk/svelte/button';
  import {
    SegmentedControl,
    SegmentedControlIndicator,
    SegmentedControlItem,
  } from '@ui-sdk/svelte/segmented-control';
  import type { CvCategory, CvItem } from '../data/cv';
  import styles from './CvExplorer.module.css';

  interface Props {
    entries: CvItem[];
  }

  let { entries }: Props = $props();

  type FilterKey = 'all' | CvCategory;

  let filter = $state<FilterKey>('all');

  const counts = $derived({
    all: entries.length,
    experience: entries.filter((e) => e.category === 'experience').length,
    education: entries.filter((e) => e.category === 'education').length,
    certification: entries.filter((e) => e.category === 'certification').length,
  });

  const filteredEntries = $derived(
    filter === 'all' ? entries : entries.filter((entry) => entry.category === filter)
  );

  // svelte-ignore state_referenced_locally
  let openItems = $state<string[]>(entries.slice(0, 2).map((e) => e.id));

  const allExpanded = $derived(
    filteredEntries.length > 0 &&
      filteredEntries.every((entry) => openItems.includes(entry.id))
  );

  function toggleExpandAll() {
    if (allExpanded) {
      openItems = [];
    } else {
      openItems = filteredEntries.map((entry) => entry.id);
    }
  }

  function handleFilterChange(next: string | null) {
    if (
      next === 'all' ||
      next === 'experience' ||
      next === 'education' ||
      next === 'certification'
    ) {
      filter = next;
      const visible =
        next === 'all' ? entries : entries.filter((entry) => entry.category === next);
      if (visible.length > 0 && !visible.some((item) => openItems.includes(item.id))) {
        openItems = [...openItems, visible[0].id];
      }
    }
  }

  function categoryLabel(cat: CvCategory): string {
    if (cat === 'education') return 'Education';
    if (cat === 'certification') return 'Certification';
    return 'Experience';
  }
</script>

<div class={styles.explorer}>
  <div class={`${styles.toolbar} no-print`}>
    <SegmentedControl
      class={styles.filterGroup}
      aria-label="Filter CV entries by category"
      value={filter}
      onValueChange={handleFilterChange}
    >
      <SegmentedControlIndicator class={styles.filterIndicator} />
      <SegmentedControlItem class={styles.filterItem} value="all">
        All ({counts.all})
      </SegmentedControlItem>
      <SegmentedControlItem class={styles.filterItem} value="experience">
        Experience ({counts.experience})
      </SegmentedControlItem>
      <SegmentedControlItem class={styles.filterItem} value="education">
        Education ({counts.education})
      </SegmentedControlItem>
      <SegmentedControlItem class={styles.filterItem} value="certification">
        Certifications ({counts.certification})
      </SegmentedControlItem>
    </SegmentedControl>

    <div class={styles.actions}>
      <Button class={styles.actionBtn} onclick={toggleExpandAll}>
        {allExpanded ? 'Collapse all' : 'Expand all'}
      </Button>
      <Button class={styles.actionBtn} onclick={() => window.print()}>
        Print / PDF
      </Button>
    </div>
  </div>

  {#if filteredEntries.length === 0}
    <p class={styles.empty}>No CV entries in this category yet.</p>
  {:else}
    <Accordion class={styles.accordion} bind:value={openItems} multiple keepMounted>
      {#each filteredEntries as entry (entry.id)}
        <AccordionItem class={styles.item} value={entry.id} id={entry.slug}>
          <AccordionHeader class={styles.header}>
            <AccordionTrigger class={styles.trigger}>
              <div class={styles.triggerMain}>
                <div class={styles.metaRow}>
                  <span class={styles.categoryBadge}>{categoryLabel(entry.category)}</span>
                  <span>{entry.period}</span>
                  {#if entry.location}
                    <span>{entry.location}</span>
                  {/if}
                </div>
                <span class={styles.role}>{entry.role}</span>
                <span class={styles.org}>{entry.organization}</span>
              </div>
              <span class={styles.chevron} aria-hidden="true">+</span>
            </AccordionTrigger>
          </AccordionHeader>

          <AccordionPanel class={styles.panel}>
            <div class={styles.panelInner}>
              {#if entry.summary}
                <p class={styles.summary}>{entry.summary}</p>
              {/if}
              {#if entry.highlights.length > 0}
                <ul class={styles.highlights}>
                  {#each entry.highlights as bullet (bullet)}
                    <li>{bullet}</li>
                  {/each}
                </ul>
              {/if}
              {#if entry.tags.length > 0}
                <div class={styles.tags}>
                  {#each entry.tags as tag (tag)}
                    <span class="chip">{tag}</span>
                  {/each}
                </div>
              {/if}
            </div>
          </AccordionPanel>
        </AccordionItem>
      {/each}
    </Accordion>
  {/if}
</div>
