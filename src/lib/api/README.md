# API layer

UI code never imports from `src/lib/mock` directly. Pages call the async functions
in this folder, which currently resolve mock data. When the FastAPI backend is
ready, replace each function body with a `fetch` to the corresponding endpoint and
keep the return types from `src/lib/types.ts` — no component changes required.
