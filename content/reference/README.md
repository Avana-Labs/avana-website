# Reference page sources

The developer Reference pages render these files at build time:

| File | Page |
| --- | --- |
| `addresses.md` | Contract Addresses, `/developers/reference/addresses` |
| `parameters.md` | Market Parameters, `/developers/reference/parameters` |
| `access-controls.md` | Access Control, `/developers/reference/access-controls` |
| `networks/<network>.json` | Every address the three pages show for one network |

## Where they come from

The three pages are generated in the monorepo by `contracts/script/address-book/address-book.ts` from a network's deployment folder (its release manifest and the deploy outputs beside it); see the monorepo's `docs/address-book/README.md`. Do not edit the generated network sections here; regenerate them and copy the three files in.

The current pages cover Ethereum Sepolia, release `v0.1.0-sepolia.4` (commit `67218b5`). Each network section writes its addresses into the table cells and states its chain ID and explorer, so `networks/ethereum-sepolia.json` holds only the network's metadata and an empty `addresses` object.

`npm run sync:reference` still copies pages that use `@{key}` references from an outside folder (`AVANA_REFERENCE_DIR`); it is not used for the generated pages.

## Network files

```json
{
  "network": "ethereum-sepolia",
  "chainId": 11155111,
  "explorer": "https://sepolia.etherscan.io",
  "addresses": {}
}
```

A page may still name an address as `@{key}` in a network group; the key must then be in that network's `addresses`. Keys starting with `_` are comments. A value must be a 20-byte address or, for a Uniswap v4 PoolId, a 32-byte hash. Placeholders start with 30 zero hex digits (56 for a PoolId): the page shows them without an explorer link.

## Page format

`src/lib/reference/markdown.ts` parses the pages:

- Front matter with `title`, `description` and `updated`.
- `## ` starts a group. A group that opens with a `- network: <id>` line is a network; its chain ID and explorer come from `networks/<id>.json`. The page's network selector switches between network groups. Other groups show on every network.
- `### ` starts a section (one entry in the page's section rail). Sections hold paragraphs, GFM tables and `> ` notes.
- `#### ` inside a section starts a collapsed group, closed by default, that runs to the next `#### ` heading or the end of the section.
- `@{key}` inside a network group is replaced by that key's value from the network's file. A key the file lacks stops the build.
- Table cells allow plain text, inline `code`, `**bold**` and `[links](https://…)`. A link that starts with `/` stays in the reader's language. Escape a literal pipe as `\|`. Every row needs the header's number of cells.
- A cell holding one 20-byte address renders truncated, with a copy button and a link to the network's explorer. A 32-byte hash (for example a Uniswap v4 PoolId) renders truncated with a copy button.

## Icons

The renderer adds icons from `src/lib/reference/icons.ts`: a token or pair cell (`USDC`, `WETH/USDC`) gets its token icons, a row name or section title that starts with a venue (`Uniswap v3`, `Uniswap v4`, `Aero Slipstream`) gets the venue logo, and the network selector shows each chain's logo. Token icons come from `public/Asset-Icons`; tokenized-stock icons are in `public/Stock-Icons`. A token with no icon renders as text.
