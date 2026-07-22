(ns statute.facts
  "General-law compliance catalog for the Republic of Cabo Verde (CPV) --
  extends this repo's existing `marketentry.facts` (public-procurement
  market-entry only, narrow scope) with a second, orthogonal catalog of
  statutes a company operating in this jurisdiction must generally
  track for compliance. Mirrors cloud-itonami-iso3166-aze/-bih/-jpn/
  -deu/-bgr/-blr/-bol/-blz/-atg/-brb/-brn/-btn's `statute.facts`
  (ADR-2607141700, cloud-itonami-compliance-fact-federation).

  This catalog is DELIBERATELY SMALLER than several siblings' -- an
  honest outcome, not a shortcut. This iteration searched extensively
  (curl/WebFetch on `arap.cv`, `mf.gov.cv`, `justica.gov.cv`,
  `governo.cv`, `oacv.cv` [Ordem dos Advogados de Cabo Verde], `stj.cv`,
  WIPO Lex's Cabo Verde legislation profile, and ILO NATLEX's Cabo Verde
  country profile; a DuckDuckGo HTML fallback search hit an anti-bot
  'anomaly' wall and was abandoned per this iteration's own operating
  instructions rather than retried) and could NOT find or verify a
  primary or reliable-secondary source for a dedicated Cabo Verde
  Commercial/Companies Code (Código das Empresas Comerciais / Código
  Comercial) OR a dedicated Labour Code (Código Laboral / Código do
  Trabalho): several `.gov.cv` hosts this iteration tried for these
  (`igt.gov.cv` -- presumed Inspeção Geral do Trabalho -- and `rni.cv`)
  had expired/self-signed TLS certificates the fetch tooling refused to
  trust; `mtief.gov.cv`/`emprego.gov.cv`/`dgt.gov.cv`-as-labour (the
  latter resolved but to the Treasury, Direção Geral do Tesouro, a
  DIFFERENT 'DGT') did not resolve or were the wrong body; WIPO Lex's
  own Cabo Verde profile page (`wipolex/en/members/profile/CV`) lists a
  Penal Code, Civil Code, Industrial Property Code and Copyright Law but
  explicitly no Commercial/Companies Code and no Labour Code; ILO
  NATLEX's Cabo Verde profile and the Ordem dos Advogados de Cabo Verde's
  own 'Legislação' page (checked directly) likewise did not surface
  either. Per this repo's own discipline ('if you genuinely cannot find
  and verify primary or reliable secondary sources for a given law, it
  is honest and correct to leave that entry out entirely rather than
  guess'), NEITHER is included below -- a real, explicitly-documented
  gap, not a fabricated entry.

  What this iteration COULD verify (both entries below), curl/WebFetch-
  verified 2026-07-22:

  - **The Código da Contratação Pública (Public Procurement Code),
    approved by Lei n.º 88/VIII/2015, de 14 de Abril.** This iteration
    downloaded the Estatuto da ARAP (Decreto-lei n.º 55/2015, de 9 de
    Outubro) directly from ARAP's own hosting path
    (`arap.cv/images/centro_conhecimento/legislacao/decretos/
    ARAP_Estatutos.pdf`) -- a scanned Boletim Oficial page with NO
    embedded text layer, read in full via `pdftoppm` + `tesseract
    --lang por` OCR after downloading the Portuguese `tessdata_fast`
    language model (only `eng` was preinstalled) -- and confirmed the
    Código da Contratação Pública's own approving citation appears
    verbatim in the Estatuto's own preamble: 'a aprovação do Código da
    Contratação Pública, pela Lei n.º 88/VIII/2015, de 14 de Abril',
    independently cross-confirmed on ARAP's own 'Regulamentos' listing
    page (`arap.cv/index.php/competencia/regulamentar/regulamentos`).
    This is the statute this repo's `marketentry.facts` `:legal-basis`
    and `:contract-registration-fee-legal-basis` cite for the entire
    procurement + contract-registration-fee framework (see
    `marketentry.facts` namespace docstring for the fee-table detail,
    including this iteration's own Artigo 43.º(1)(b) + Annex OCR
    reading).
  - **Decreto-Lei n.º 47/2016, de 27 de setembro** -- the organic
    structural decree of the Ministério da Justiça, own primary text via
    `justica.gov.cv/dgrni`'s own page (fetched directly): 'estabelece a
    estrutura, a organização e as normas de funcionamento do Ministério
    da Justiça', under which DGRNI (Direção Geral dos Registos, Notariado
    e Identificação) administers the commercial registry and the
    registry of collective/corporate entities. This is honestly labeled
    here as the REGISTRY-ESTABLISHING organic law, NOT a substantive
    Commercial/Companies Code -- this iteration found no evidence of a
    separate Cabo Verde companies-law code text distinct from this
    organic decree and the ordinary Civil Code's general contract/
    obligations provisions (the Civil Code itself was NOT independently
    verified by this iteration to a citation precise enough to include
    here -- WIPO Lex's own profile page named an approving instrument
    but this iteration could not reach WIPO Lex's underlying legislation-
    detail page to confirm the exact citation, another honest gap). This
    is the statute this repo's `marketentry.facts`
    `business-registration-spec-basis` cites for DGRNI's Chapter-
    equivalent grounding.

  A law not in this table has NO spec-basis, full stop; extend
  `catalog`, do not invent an id/url.")

(def catalog
  "iso3 -> vector of statute entries. `:statute/url` + `:statute/law-number`
  are the citation the governor requires before any compliance-fact
  proposal referencing this law can commit."
  {"CPV"
   [{:statute/id "cpv.public-procurement-code-2015"
     :statute/title "Código da Contratação Pública (Public Procurement Code)"
     :statute/jurisdiction "CPV"
     :statute/kind :law
     :statute/law-number "Lei n.º 88/VIII/2015, de 14 de Abril -- own text confirmed both in the Estatuto da ARAP's own preamble (Decreto-lei n.º 55/2015, de 9 de Outubro, OCR-read from the scanned Boletim Oficial) and on ARAP's own 'Regulamentos' listing page; administered by the Autoridade Reguladora das Aquisições Públicas (ARAP), an independent administrative authority, Ministry of Finance sector"
     :statute/url "https://www.arap.cv/index.php/competencia/regulamentar/regulamentos"
     :statute/url-provenance :arap-official-site
     :statute/enacted-date "2015-04-14"
     :statute/retrieved-at "2026-07-22"
     :statute/topic #{:public-finance :procurement}}
    {:statute/id "cpv.mj-organic-law-2016"
     :statute/title "Decreto-Lei n.º 47/2016, de 27 de setembro (Estrutura Orgânica do Ministério da Justiça)"
     :statute/jurisdiction "CPV"
     :statute/kind :decree-law
     :statute/law-number "Own primary text (via justica.gov.cv/dgrni's own page): 'estabelece a estrutura, a organização e as normas de funcionamento do Ministério da Justiça' -- establishes DGRNI (Direção Geral dos Registos, Notariado e Identificação), which administers the commercial registry ('registo comercial') and the registry of collective/corporate entities; NOT itself a substantive Commercial/Companies Code (this iteration found no verifiable separate code text -- see namespace docstring)"
     :statute/url "https://justica.gov.cv/dgrni"
     :statute/url-provenance :mj-official-site
     :statute/enacted-date "2016-09-27"
     :statute/retrieved-at "2026-07-22"
     :statute/topic #{:corporate-governance :registries}}]})

(defn spec-basis
  "The jurisdiction's statute vector, or nil -- nil means NO spec-basis
  for that jurisdiction yet."
  [iso3]
  (get catalog iso3))

(defn coverage
  "Honest coverage report, same shape/discipline as `marketentry.facts/coverage`:
  never report a missing jurisdiction as covered."
  ([] (coverage (keys catalog)))
  ([iso3s]
   (let [have (filter catalog iso3s)
         missing (remove catalog iso3s)]
     {:requested (count iso3s)
      :covered (count have)
      :covered-jurisdictions (vec (sort have))
      :missing-jurisdictions (vec (sort missing))
      :note (str "cloud-itonami-iso3166-cpv statute.facts Wave 0 (ADR-2607141700): "
                 (count (get catalog "CPV")) " CPV statutes seeded with an "
                 "official citation (deliberately narrower than several "
                 "siblings' -- no verifiable Commercial/Companies Code or "
                 "Labour Code source was found, an honest gap, see "
                 "namespace docstring). Extend "
                 "`statute.facts/catalog`, never fabricate a law-id or URL.")})))

(defn by-topic
  "Statutes for `iso3` tagged with `topic` (e.g. :labor, :public-finance)."
  [iso3 topic]
  (filterv #(contains? (:statute/topic %) topic) (spec-basis iso3)))
