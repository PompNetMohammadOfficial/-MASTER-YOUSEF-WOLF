# ZEUS core source — owner-authorized import

This file is an exact snapshot of `panel-zeus/Z-E-U-S` `Source.js` at commit `ce47d3b0b859c0a7ebceb582a16802eebccf2009`.

The requester in this ChatGPT session explicitly stated that they are the ZEUS Cloudflare panel creator and authorized use, modification, and redistribution of the source. This statement is recorded as the basis for this import; it is not an independently verified identity claim.

## Runtime integration status

- Imported as a source snapshot only; it is not yet wired into the WOLF Worker request path.
- ZEUS expects a Cloudflare D1 binding named `DB` and creates/uses relational `users` and `settings` tables.
- Current WOLF configuration uses KV binding `KV` and Durable Object `LiveCounter`; it does not currently declare a D1 database.
- Do not replace the current WOLF Worker or point production traffic at this file until a separate D1 database, schema migration, compatibility adapter, and staging smoke tests are complete.
- Existing WOLF KV data and user identifiers must remain untouched during migration.
- Source snapshot origin: https://github.com/panel-zeus/Z-E-U-S/blob/ce47d3b0b859c0a7ebceb582a16802eebccf2009/Source.js
