# Catalog conventions

Group profiles by **component kind**, then by **provider**, as in `charts/beui/sparkline.md`. A provider can appear under several kinds. Give each entry a stable `provider:slug` ID. Keep Collection bookmarks as source links.

Select in this order:

1. **Kind and intent** — What job does the component do? Use a small vocabulary that can be shared across providers, such as `trend`, `comparison`, or `conversion`.
2. **Data and compatibility** — What data does it need, and can the project support its platform, packages, registry dependencies, and theme? Shortlist from the local index, then read only the relevant profiles.
3. **Style** — Apply the project's selected visual direction through tokens, density, and motion. Where a component has a meaningful visual trait of its own, use optional entry-level style tags such as `soft` or `editorial`. A provider can cover several directions.

## Research and enrichment

1. Enumerate entries from an official index or manifest. For each selected entry, inspect official docs and the registry implementation or exported types. Check access and usage terms separately.
2. Record decision cues in the kind index. Include the reader's task, required data shape, and any constraint that would rule out the candidate. Link directly to the profile. Add intent-specific subindexes when a single page gets hard to scan.
3. Write one profile per component. Explain its job, visual treatment, interaction, when a nearby candidate is a better fit, and one concrete integration check. Keep the cues specific to the component.
4. Extract the narrow API needed to start. Include required input and its shape, a minimal usage fragment, and optional controls only when they affect integration. Distinguish the upstream contract from Vipekit guidance and label unknown or version-sensitive behavior.
5. Store official docs and registry links, verification date, and dependency facts inside the profile. Check that every index entry links to a profile, IDs are unique, and the usage fragment matches the source. When refreshing a provider, reconcile additions and removals against its index and recheck any changed contracts.
