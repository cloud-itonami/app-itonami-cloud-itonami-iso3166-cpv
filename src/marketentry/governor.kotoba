(ns marketentry.governor
  "Market-Entry Compliance Governor -- the independent compliance layer
  that earns the MarketEntry-LLM the right to commit. The LLM has no
  notion of Republic of Cabo Verde procurement law, whether a claimed
  engagement fee actually equals base + months x rate, whether the
  engagement's own declared contract value/kind crosses the ARAP
  Estatuto's own contract-registration-fee exemption threshold, whether
  DNRE NIF (Número de Identificação Fiscal) registration has been
  verified for a filing that requires it, or when a draft stops being a
  draft and becomes a real-world eCompras/ePCV tender response, so this
  MUST be a separate system able to *reject* a proposal and fall back to
  HOLD.

  `:itonami.blueprint/governor` is `:market-entry-compliance-governor`
  (shared family keyword on blueprints).

  This blueprint's own text (docs/business-model.md Trust Controls:
  'any actual tender response submission requires Market-Entry
  Compliance Governor clearance and always escalates to human
  sign-off'; 'a false or fabricated regulatory-requirement claim is a
  HARD hold') names exactly the checks below.

  Six checks, in priority order, ALL HARD violations: a human
  approver CANNOT override them. The confidence/actuation gate is
  SOFT: it asks a human to look (low confidence / actuation), and the
  human may approve -- but see `marketentry.phase`: for `:stake
  :actuation/draft-filing`/`:actuation/submit-filing` NO phase ever
  allows auto-commit either. Two independent layers agree that
  actuation is always a human call.

    1. Spec-basis                  -- did the jurisdiction proposal cite
                                       an OFFICIAL source
                                       (`marketentry.facts`), or invent
                                       one?
    2. Evidence incomplete         -- for `:filing/draft`/
                                       `:filing/submit`, has the
                                       jurisdiction actually been
                                       assessed with a full evidence
                                       checklist on file?
    3. Registration-fee threshold
       mismatch                     -- for `:filing/submit`,
                                       INDEPENDENTLY recompute whether
                                       the engagement's own declared
                                       `:registration-fee-exempt?` claim
                                       agrees with the ARAP Estatuto's
                                       own Annex fee-table classification
                                       of the engagement's declared
                                       `:contract-value` +
                                       `:contract-kind`
                                       (`marketentry.facts`/
                                       `marketentry.registry`), and
                                       HARD-hold if not. FLAGSHIP check
                                       for this jurisdiction -- a
                                       THRESHOLD/BAND-CLASSIFICATION
                                       check (no boolean registry-
                                       membership read, no flat
                                       single-number threshold), grounded
                                       in Artigo 43.º(1)(b) of the
                                       Estatuto da ARAP (Decreto-lei
                                       nº 55/2015) and its own Annex --
                                       goods/services and public-works
                                       contracts are exempt up to
                                       2,000,000 CVE, consulting-services
                                       contracts never are. See
                                       `marketentry.facts` /
                                       `marketentry.registry`.
    4. Engagement fee mismatch     -- for `:filing/submit`,
                                       INDEPENDENTLY recompute whether
                                       the engagement's own `:claimed-
                                       fee` equals `base-fee +
                                       monthly-rate x monitoring-
                                       months` -- honest reapplication
                                       of the ground-truth-recompute
                                       discipline sibling actors use.
    5. NIF registration
       unverified                   -- for `:filing/submit`, when the
                                       engagement declares
                                       `:requires-nif-registration?
                                       true`, INDEPENDENTLY check
                                       `:nif-registered?`. CONDITIONAL
                                       on the engagement's own ground
                                       truth. Grounded in Decreto-Lei
                                       n.º 89/2005 (DNRE's own primary
                                       text) -- NIF (Número de
                                       Identificação Fiscal) registration
                                       is, per this iteration's direct
                                       fetch, IN-PERSON ONLY at a
                                       Repartição de Finanças or Casa do
                                       Cidadão counter, NOT an online
                                       self-service system (see
                                       `marketentry.facts`).
    6. Confidence floor / actuation
       gate                          -- LLM confidence below threshold,
                                       OR the op is `:filing/draft`/
                                       `:filing/submit` (REAL acts)
                                       -> escalate.

  Two more guards, double-draft/double-submit prevention, are enforced
  off dedicated `:drafted?`/`:submitted?` facts (never a `:status`
  value)."
  (:require [marketentry.facts :as facts]
            [marketentry.registry :as registry]
            [marketentry.store :as store]))

(def confidence-floor 0.6)

(def high-stakes
  "Stakes grave enough to always require a human, even when clean.
  Drafting a real eCompras/ePCV tender-response package and submitting
  it are the two real-world actuation events this actor performs."
  #{:actuation/draft-filing :actuation/submit-filing})

;; ----------------------------- checks -----------------------------

(defn- spec-basis-violations
  "A `:jurisdiction/assess` (or `:filing/draft`/`:filing/submit`)
  proposal with no spec-basis citation is a HARD violation -- never
  invent a jurisdiction's market-entry requirements."
  [{:keys [op]} proposal]
  (when (contains? #{:jurisdiction/assess :filing/draft :filing/submit} op)
    (let [value (:value proposal)]
      (when (or (empty? (:cites proposal))
                (and (contains? value :spec-basis) (nil? (:spec-basis value))))
        [{:rule :no-spec-basis
          :detail "公式spec-basisの引用が無い提案は法域要件として扱えない"}]))))

(defn- evidence-incomplete-violations
  "For `:filing/draft`/`:filing/submit`, the jurisdiction's required
  registration evidence must actually be satisfied."
  [{:keys [op subject]} st]
  (when (contains? #{:filing/draft :filing/submit} op)
    (let [e (store/engagement st subject)
          assessment (store/assessment-of st subject)]
      (when-not (and assessment
                     (facts/required-evidence-satisfied?
                      (:jurisdiction e) (:checklist assessment)))
        [{:rule :evidence-incomplete
          :detail "法域の必要書類(DGRNI登録/DNRE NIF登録/eCompras・ePCV登録・ARAP非適格者名簿確認等)が充足していない状態での提案"}]))))

(defn- registration-fee-threshold-violations
  "For `:filing/submit`, INDEPENDENTLY recompute whether the engagement's
  own declared `:registration-fee-exempt?` claim agrees with the ARAP
  Estatuto's own Annex fee-table classification of its declared
  `:contract-value` + `:contract-kind` -- the flagship check this
  vertical adds."
  [{:keys [op subject]} st]
  (when (= op :filing/submit)
    (let [e (store/engagement st subject)
          threshold-map (:contract-registration-fee-exemption-threshold
                         (facts/contract-registration-fee-spec-basis (:jurisdiction e)))]
      (when (registry/registration-fee-classification-mismatch? e threshold-map)
        [{:rule :registration-fee-threshold-mismatch
          :detail (str subject " の契約価値(" (:contract-value e) " CVE, kind=" (:contract-kind e)
                      ")と申告された登録免除区分(registration-fee-exempt?=" (:registration-fee-exempt? e)
                      ")がARAP Estatuto (Decreto-lei nº 55/2015) Artigo 43.º(1)(b) 別紙の"
                      "料金表による独立再分類と一致しない")}]))))

(defn- engagement-fee-mismatch-violations
  "For `:filing/submit`, INDEPENDENTLY recompute whether the
  engagement's own claimed fee equals base + months x rate."
  [{:keys [op subject]} st]
  (when (= op :filing/submit)
    (let [e (store/engagement st subject)]
      (when-not (registry/engagement-fee-matches-claim? e)
        [{:rule :engagement-fee-mismatch
          :detail (str subject " の申告手数料(" (:claimed-fee e)
                      ")が独立再計算値(" (registry/compute-engagement-fee e) ")と一致しない")}]))))

(defn- nif-registration-unverified-violations
  "For `:filing/submit`, when the engagement declares
  `:requires-nif-registration? true`, INDEPENDENTLY check
  `:nif-registered?` -- CONDITIONAL on the engagement's own ground
  truth. Grounded in Decreto-Lei n.º 89/2005 NIF (Número de Identificação
  Fiscal) registration duty owed to DNRE (Direção Nacional de Receitas
  do Estado) -- currently in-person only at a Repartição de Finanças or
  Casa do Cidadão counter."
  [{:keys [op subject]} st]
  (when (= op :filing/submit)
    (let [e (store/engagement st subject)]
      (when (and (true? (:requires-nif-registration? e))
                 (not (true? (:nif-registered? e))))
        [{:rule :nif-registration-unverified
          :detail (str subject " はDNRE(Decreto-Lei n.º 89/2005)へのNIF登録確認を要するが未確認 -- 提出提案は進められない")}]))))

(defn- already-drafted-violations
  "For `:filing/draft`, refuses to draft the SAME engagement twice."
  [{:keys [op subject]} st]
  (when (= op :filing/draft)
    (when (store/engagement-already-drafted? st subject)
      [{:rule :already-drafted
        :detail (str subject " は既にドラフト済み")}])))

(defn- already-submitted-violations
  "For `:filing/submit`, refuses to submit the SAME engagement twice."
  [{:keys [op subject]} st]
  (when (= op :filing/submit)
    (when (store/engagement-already-submitted? st subject)
      [{:rule :already-submitted
        :detail (str subject " は既に提出済み")}])))

(defn check
  "Censors a MarketEntry-LLM proposal against the governor rules.
  Returns {:ok? bool :violations [..] :confidence c :escalate? bool
  :high-stakes? bool :hard? bool}."
  [request _context proposal st]
  (let [hard (into []
                   (concat (spec-basis-violations request proposal)
                           (evidence-incomplete-violations request st)
                           (registration-fee-threshold-violations request st)
                           (engagement-fee-mismatch-violations request st)
                           (nif-registration-unverified-violations request st)
                           (already-drafted-violations request st)
                           (already-submitted-violations request st)))
        conf (:confidence proposal 0.0)
        low? (< conf confidence-floor)
        stakes? (boolean (high-stakes (:stake proposal)))
        hard? (boolean (seq hard))]
    {:ok?          (and (not hard?) (not low?) (not stakes?))
     :violations   hard
     :confidence   conf
     :hard?        hard?
     :escalate?    (and (not hard?) (or low? stakes?))
     :high-stakes? stakes?}))

(defn hold-fact
  "The audit fact written when a proposal is rejected (HOLD)."
  [request context verdict]
  {:t          :governor-hold
   :op         (:op request)
   :actor      (:actor-id context)
   :subject    (:subject request)
   :disposition :hold
   :basis      (mapv :rule (:violations verdict))
   :violations (:violations verdict)
   :confidence (:confidence verdict)})
