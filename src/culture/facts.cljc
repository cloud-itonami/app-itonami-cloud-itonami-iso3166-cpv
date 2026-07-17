(ns culture.facts
  "Country-level regional-culture catalog for Cabo Verde (CPV) -- national
  dishes, protected products, beverages, crafts, festivals and heritage
  sites, per ADR-2607171400 addendum 2 (cloud-itonami-municipality-
  culture-catalog Wave 1, in com-junkawasaki/root). First facts namespace
  in this blueprint-stage repo; the marketentry/statute catalogs land with
  :implemented (ADR-2607141700). City-level counterparts live in the
  cloud-itonami-municipality-* repos.

  Catalog is keyed by UPPERCASE ISO3 (mirrors the fleet's `statute.facts`
  convention); entries carry no :culture/municipality (that attribute is
  city-level only).

  Every entry cites a source URL that was actually fetched and read on
  :culture/retrieved-at -- never fabricated. Summaries state only what the
  cited source confirms. An item not in this table has NO spec-basis, full
  stop; extend `catalog`, do not invent an id/url.")

(def catalog
  "iso3 -> vector of culture entries."
  {"CPV"
   [{:culture/id "cpv.dish.cachupa"
     :culture/name "Cachupa"
     :culture/country "CPV"
     :culture/kind :dish
     :culture/summary "Stew of corn, beans and fish or meat from the Cape Verde islands, referred to as the country's national dish; each island has its own regional variation."
     :culture/url "https://en.wikipedia.org/wiki/Cachupa"
     :culture/url-provenance :wikipedia-en
     :culture/retrieved-at "2026-07-17"}
    {:culture/id "cpv.dish.xerem"
     :culture/name "Xerém"
     :culture/country "CPV"
     :culture/kind :dish
     :culture/summary "Corn dish served with soup, part of Cape Verdean cuisine."
     :culture/url "https://en.wikipedia.org/wiki/Cape_Verdean_cuisine"
     :culture/url-provenance :wikipedia-en
     :culture/retrieved-at "2026-07-17"}
    {:culture/id "cpv.dish.buzio-cabra"
     :culture/name "Búzio cabra"
     :culture/country "CPV"
     :culture/kind :dish
     :culture/summary "Seafood dish of Cape Verdean cuisine made from a conch sea snail."
     :culture/url "https://en.wikipedia.org/wiki/Cape_Verdean_cuisine"
     :culture/url-provenance :wikipedia-en
     :culture/retrieved-at "2026-07-17"}
    {:culture/id "cpv.dish.filhoses"
     :culture/name "Filhoses"
     :culture/country "CPV"
     :culture/kind :dish
     :culture/summary "Fried banana balls made with flour and sugar (also called fdjoss), a dessert of Cape Verdean cuisine."
     :culture/url "https://en.wikipedia.org/wiki/Cape_Verdean_cuisine"
     :culture/url-provenance :wikipedia-en
     :culture/retrieved-at "2026-07-17"}
    {:culture/id "cpv.beverage.grogue"
     :culture/name "Grogue"
     :culture/country "CPV"
     :culture/kind :beverage
     :culture/summary "Cape Verdean alcoholic beverage, an aguardente made from sugarcane, produced primarily on Santo Antão and Santiago."
     :culture/url "https://en.wikipedia.org/wiki/Grogue"
     :culture/url-provenance :wikipedia-en
     :culture/retrieved-at "2026-07-17"}
    {:culture/id "cpv.festival.baia-das-gatas-festival"
     :culture/name "Baía das Gatas Music Festival"
     :culture/name-local "Festival de Música da Baía das Gatas"
     :culture/country "CPV"
     :culture/kind :festival
     :culture/summary "Music festival held every year since 1984 on a full-moon weekend in August on the beach of Baía das Gatas, São Vicente, Cape Verde."
     :culture/url "https://en.wikipedia.org/wiki/Ba%C3%ADa_das_Gatas"
     :culture/url-provenance :wikipedia-en
     :culture/retrieved-at "2026-07-17"}
    {:culture/id "cpv.heritage.cidade-velha"
     :culture/name "Cidade Velha"
     :culture/country "CPV"
     :culture/kind :heritage
     :culture/summary "Oldest settlement in Cape Verde, founded in 1462 on Santiago island as the first European colonial settlement in the tropics; a UNESCO World Heritage Site since 2009."
     :culture/url "https://en.wikipedia.org/wiki/Cidade_Velha"
     :culture/url-provenance :wikipedia-en
     :culture/retrieved-at "2026-07-17"}]})

(defn spec-basis [iso3] (get catalog iso3))

(defn coverage
  ([] (coverage (keys catalog)))
  ([iso3s]
   (let [have (filter catalog iso3s)
         missing (remove catalog iso3s)]
     {:requested (count iso3s)
      :covered (count have)
      :covered-jurisdictions (vec (sort have))
      :missing-jurisdictions (vec (sort missing))
      :note (str "cloud-itonami-iso3166-cpv culture catalog "
                 "(ADR-2607171400 addendum 2, Wave 1): " (count (get catalog "CPV"))
                 " CPV entries, each with a fetched-and-read citation. "
                 "Extend `culture.facts/catalog`, never fabricate an id/url.")})))

(defn by-kind [iso3 kind]
  (filterv #(= (:culture/kind %) kind) (spec-basis iso3)))
