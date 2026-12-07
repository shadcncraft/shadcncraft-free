# Source mirror

Readable source for the free tier: **97 items** — 61 blocks, 28 components, 4 hooks and 4 shared setup items,
mirrored from the private shadcncraft registry.

| Directory | Contents |
| --- | --- |
| `src/radix/` | Canonical React source for every free item, 141 files |
| `src/base/` | Base UI overrides where a component differs from the Radix version, 40 files |
| `src/icons/` | Shared icon placeholder so a preview can swap icon libraries, 14 files |
| `public/r/` | Ready-to-install shadcn CLI JSON: 97 items plus `registry.json` |

## Import aliases

Mirrored files keep the registry's own imports, with the alias shortened:

| Registry source | Mirror |
| --- | --- |
| `@/registry/bases/radix/...` | `@/radix/...` |
| `@/registry/bases/base/...` | `@/base/...` |
| `@/registry/icons/...` | `@/icons/...` |
| `@/lib/utils` | `@/radix/lib/utils` |

## Installed JSON

`public/r/<name>.json` is the canonical JSON `npx shadcn add` reads.

Every Radix UI and Base UI style is served live at
`https://shadcncraft.com/r/{style}/{name}.json`, so this repo stays a snapshot
without losing access to the full set. Run `pnpm sync:free-repo --include-all-styles`
to mirror every style JSON folder locally as well.

Hooks and token setup are style-independent, so they live at the root only.

## Regenerating

This tree is generated and audited by `src/scripts/sync-free-repo.mts` in the
shadcncraft.com repo. The script copies only allowlisted free items, filters every
`registry.json` down to that allowlist, and fails if a Pro item, Pro source path,
env file, symlink or secret reaches the mirror.
