# cloud-itonami-iso3166-cpv

**CPV**: Republic of Cabo Verde. A Portuguese-speaking civil-law
jurisdiction — NOT the French/OHADA legal family used by many other
African states (no RCCM, no Code de Commerce). An earlier scaffold pass
of this file carried a leftover "RCCM" bullet copied from an OHADA-family
sibling template; it has been corrected below.

- ARAP (Autoridade Reguladora das Aquisições Públicas) public procurement
  regulator, Código da Contratação Pública (Lei n.º 88/VIII/2015); live
  eCompras/ePCV (`epcv.gov.cv`) e-procurement platform
- DGRNI (Direção Geral dos Registos, Notariado e Identificação, Ministério
  da Justiça) company/commercial registration via Portal Empresa Online
  (PEO, currently beta/pilot); DNRE (Direção Nacional de Receitas do
  Estado) NIF tax registration (in-person only, Decreto-Lei n.º 89/2005)
- Flagship governor check: ARAP contract-registration-fee de-minimis
  exemption threshold (Estatuto da ARAP, Decreto-lei nº 55/2015, Artigo
  43.º(1)(b) + Annex) — a threshold/band-classification recompute

AGPL-3.0-or-later.

## Culture catalog

This repo carries a **country-level regional-culture catalog**
(ADR-2607171400 addendum 2, `cloud-itonami-municipality-culture-catalog`
Wave 1, in `com-junkawasaki/root`) — national dishes, protected products,
beverages, crafts, festivals and heritage sites for Cabo Verde:

- `src/culture/facts.kotoba` — the catalog, source of truth (keyed by
  uppercase ISO3, mirroring the fleet's `statute.facts` convention).
- `schema/culture.edn` — DataScript schema.
- `data/culture-tx.edn` — derived DataScript tx-data (regenerated from
  the catalog, never hand-edited).

City-level counterparts live in the `cloud-itonami-municipality-*` repos.
Same provenance discipline as the compliance catalogs: every entry cites a
source URL that was actually fetched and read on `:culture/retrieved-at`;
summaries state only what the cited source confirms. An item not in
`culture.facts/catalog` has no spec-basis — never fabricate one.
