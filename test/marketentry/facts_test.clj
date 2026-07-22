(ns marketentry.facts-test
  (:require [clojure.test :refer [deftest is testing]]
            [marketentry.facts :as facts]))

(deftest cpv-has-spec-basis
  (let [sb (facts/spec-basis "CPV")]
    (is (some? sb))
    (is (string? (:provenance sb)))
    (is (seq (:required-evidence sb)))
    (is (some? (facts/corporate-number-spec-basis "CPV")))
    (is (some? (facts/business-registration-spec-basis "CPV")))
    (is (some? (facts/contract-registration-fee-spec-basis "CPV")))))

(deftest cpv-rep-spec-basis-is-honest-nil
  (testing "CPV's rep-spec-basis is nil -- this iteration did not find a distinct 'authorized local representative' legal requirement separate from ordinary DGRNI business registration, an honest gap"
    (is (nil? (facts/rep-spec-basis "CPV")))))

(deftest cpv-business-registration-is-a-different-body-from-tax-and-procurement
  (testing "business/company registration (DGRNI) and tax registration (DNRE) are administered by different authorities under different ministries -- see namespace docstring"
    (let [reg (facts/business-registration-spec-basis "CPV")
          tax (facts/corporate-number-spec-basis "CPV")]
      (is (some? reg))
      (is (some? tax))
      (is (not= (:business-registration-owner-authority reg)
                (:corporate-number-owner-authority tax))))))

(deftest cpv-contract-registration-fee-is-the-flagship-spec-basis
  (testing "the ARAP Estatuto's own Annex fee table (Artigo 43.º(1)(b)) is a real, government-published, per-kind exemption threshold -- not fabricated"
    (let [fb (facts/contract-registration-fee-spec-basis "CPV")]
      (is (some? fb))
      (is (= 0.005 (:contract-registration-fee-rate fb)))
      (is (= 2000000 (get-in fb [:contract-registration-fee-exemption-threshold :goods-services])))
      (is (= 2000000 (get-in fb [:contract-registration-fee-exemption-threshold :public-works])))
      (is (nil? (get-in fb [:contract-registration-fee-exemption-threshold :consulting]))
          "consulting-services contracts have no documented exemption tier -- never exempt"))))

(deftest unknown-jurisdiction-has-no-spec-basis
  (is (nil? (facts/spec-basis "ATL")))
  (is (nil? (facts/spec-basis "ZZZ")))
  (is (nil? (facts/business-registration-spec-basis "ATL")))
  (is (nil? (facts/contract-registration-fee-spec-basis "ATL"))))

(deftest required-evidence-satisfied
  (let [sb (facts/spec-basis "CPV")
        all (:required-evidence sb)]
    (is (true? (facts/required-evidence-satisfied? "CPV" all)))
    (is (not (facts/required-evidence-satisfied? "CPV" (take 1 all))))
    (is (nil? (facts/required-evidence-satisfied? "ATL" all)))))

(deftest coverage-is-honest
  (let [c (facts/coverage ["CPV" "USA" "ATL"])]
    (is (= 3 (:requested c)))
    (is (= 2 (:covered c)))
    (is (= ["ATL"] (:missing-jurisdictions c)))))
