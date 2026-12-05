# Work log

## Entry 1 - Load the live catalog

- What was missing:
 - `loadCatalog` returned an empty array, and `useCatalog` never requested or stored API data.
- What I added:
 - A TVMaze `fetch` request in `loadCatalog`, response validation, API-to-catalog field mapping, and the first 100 shows. `useCatalog` now loads the data on mount and exposes request failures through `ErrorNote`.
- Why that was the right change:
 - It replaces the static placeholder with live records that match the app's existing show shape.
- How I checked it:
 - Ran a production build and verified that the loader has no syntax or module errors.

## Entry 2 - Sort the live catalog

- What was missing:
 - `useSort` kept the original list and ignored the selected sort key.
- What I added:
 - Name sorting with `localeCompare`, and rating sorting in descending numeric order with name as a tie-breaker.
- Why that was the right change:
 - It produces a stable, non-mutating ordered list for the existing Name and Rating controls.
- How I checked it:
 - Ran the production build and reviewed the sort implementation for copied-array and missing-rating behavior.

## Entry 3 - Page the live catalog

- What was missing:
 - The paging hook reported one page and returned every item.
- What I added:
 - Ten-item slices using `PAGE_SIZE`, calculated page counts, page clamping, and Previous/Next-compatible page state.
- Why that was the right change:
 - It turns the 100-show catalog into ten 10-row pages while keeping the current page valid after list changes.
- How I checked it:
 - Ran the production build and confirmed the page slice uses offsets of 0, 10, 20, and so on.

## Entry 4 - Render live table rows

- What was missing:
 - `CatalogTable` disabled its props and always rendered an empty table body.
- What I added:
 - A stable `MovieRow` render for every item in `rows`, preserving edit and detail actions.
- Why that was the right change:
 - The existing row component supplies all required table markup, so one mapped pass avoids duplicate UI code.
- How I checked it:
 - Ran the production build and verified each row receives a stable show ID.

## Entry 5 - Count catalog genres

- What was missing:
 - `CategoryStats` rendered placeholder text instead of category counts.
- What I added:
 - A genre-frequency count across the loaded shows, sorted alphabetically and rendered as chips.
- Why that was the right change:
 - It makes the current catalog summary visible and updates with locally added shows.
- How I checked it:
 - Ran the production build and checked the count loop for duplicate-genre safety.

## Entry 6 - Support adding and editing shows

- What was missing:
 - Both forms ignored submissions and did not update the catalog.
- What I added:
 - Add validation and local catalog insertion, plus edit validation and immutable record replacement. Both paths clear errors and reset or close their UI appropriately.
- Why that was the right change:
 - It completes the app's local create/update interactions without mutating existing arrays or records.
- How I checked it:
 - Ran the production build and reviewed submit handlers for numeric-rating validation and state updates.

## Entry 7 - Highlight add and edit actions

- What was missing:
 - Edit triggers were plain text links, and action buttons did not have explicit hover, focus, or pressed styling.
- What I added:
 - Green styling for table Edit buttons and primary add/save buttons, plus keyboard focus, hover, and pressed states.
- Why that was the right change:
 - The controls now have a clear, consistent affordance while a user is attempting to edit or add a show.
- How I checked it:
 - Ran a production build and verified the shared CSS classes compile correctly.
