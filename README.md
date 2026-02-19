## Skin Microbiome Explorer (Test Task)

Small React + Next.js (App Router) app that:

- Displays a list of microorganisms (bacteria + fungi)
- Filters by type: all / bacteria / fungi
- Sorts by relative abundance (asc/desc)
- Shows basic info: name, type, abundance %, role (beneficial / neutral / pathogenic)

### How to run locally

From the `skin-microbiome-explorer/` folder:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

### Time spent

About **2–3 hours** (implementation + small refactors for readability).

### What I would improve with more time

- **Testing**: unit tests for sorting/filtering + basic component tests.
- **Better UI primitives**: small `Card`, `Badge/Chip`, and `SegmentedControl` components (and/or `clsx` for class composition).
- **Accessibility**: keyboard-friendly segmented controls, focus states, and `aria-pressed` for toggle buttons.
- **Data + types**: move UI mappings (like role → label/colors) to a dedicated module and consider i18n-friendly labels.
- **Performance/UX**: persist filter/sort in URL query params for shareable state.
