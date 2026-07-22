(ns marketentry.registry-test
  (:require [clojure.test :refer [deftest is testing]]
            [marketentry.registry :as registry]))

(def threshold-map
  {:goods-services 2000000 :public-works 2000000 :consulting nil})

(deftest engagement-fee-recompute
  (let [e {:base-fee 400000 :monthly-rate 25000 :monitoring-months 12 :claimed-fee 700000.0}]
    (is (== 700000.0 (registry/compute-engagement-fee e)))
    (is (true? (registry/engagement-fee-matches-claim? e))))
  (let [bad {:base-fee 400000 :monthly-rate 25000 :monitoring-months 12 :claimed-fee 750000.0}]
    (is (false? (registry/engagement-fee-matches-claim? bad)))))

(deftest register-draft-and-submit
  (let [d (registry/register-draft "eng-1" "CPV" 0)
        s (registry/register-submit "eng-1" "CPV" 0)]
    (is (= "CPV-DFT-000000" (get d "draft_number")))
    (is (= "CPV-SUB-000000" (get s "submit_number")))
    (is (nil? (get-in d ["certificate" "proof"])))
    (is (= "draft-unsigned" (get-in s ["certificate" "status"])))))

(deftest register-requires-ids
  (is (thrown? Exception (registry/register-draft "" "CPV" 0)))
  (is (thrown? Exception (registry/register-submit "eng-1" "" 0))))

(deftest registration-fee-exemption-ground-truth
  (testing "ARAP Estatuto Artigo 43.º(1)(b) Annex: goods/services and public-works contracts are exempt up to 2,000,000 CVE"
    (is (true? (registry/registration-fee-exempt-ground-truth?
                {:contract-kind :goods-services :contract-value 1500000} threshold-map)))
    (is (true? (registry/registration-fee-exempt-ground-truth?
                {:contract-kind :goods-services :contract-value 2000000} threshold-map))
        "at the threshold boundary itself is still exempt (<=, not <)")
    (is (false? (registry/registration-fee-exempt-ground-truth?
                 {:contract-kind :goods-services :contract-value 3000000} threshold-map))))
  (testing "consulting-services contracts have no exemption tier -- never exempt regardless of value"
    (is (false? (registry/registration-fee-exempt-ground-truth?
                 {:contract-kind :consulting :contract-value 1000000} threshold-map)))
    (is (false? (registry/registration-fee-exempt-ground-truth?
                 {:contract-kind :consulting :contract-value 100} threshold-map)))))

(deftest registration-fee-classification-mismatch-recompute
  (testing "declared exemption claim disagreeing with ground truth -> mismatch (the flagship check)"
    (is (true? (registry/registration-fee-classification-mismatch?
                {:contract-kind :goods-services :contract-value 3000000 :registration-fee-exempt? true}
                threshold-map))
        "claims exempt but contract value is above the threshold")
    (is (false? (registry/registration-fee-classification-mismatch?
                 {:contract-kind :goods-services :contract-value 3000000 :registration-fee-exempt? false}
                 threshold-map))
        "correctly declares non-exempt")
    (is (false? (registry/registration-fee-classification-mismatch?
                 {:contract-kind :goods-services :contract-value 1500000 :registration-fee-exempt? true}
                 threshold-map))
        "correctly declares exempt"))
  (testing "consulting contract correctly declaring non-exempt at ANY value -- never a mismatch"
    (is (false? (registry/registration-fee-classification-mismatch?
                 {:contract-kind :consulting :contract-value 1000000 :registration-fee-exempt? false}
                 threshold-map)))
    (is (true? (registry/registration-fee-classification-mismatch?
                {:contract-kind :consulting :contract-value 1000000 :registration-fee-exempt? true}
                threshold-map))
        "incorrectly claims exempt for a consulting contract -- always a mismatch"))
  (testing "missing :contract-value/:contract-kind, or an empty/nil threshold-map, is never treated as a mismatch here (evidence-incomplete's job)"
    (is (false? (registry/registration-fee-classification-mismatch?
                 {:registration-fee-exempt? true} threshold-map)))
    (is (false? (registry/registration-fee-classification-mismatch?
                 {:contract-kind :goods-services :contract-value 3000000 :registration-fee-exempt? true} {})))
    (is (false? (registry/registration-fee-classification-mismatch?
                 {:contract-kind :goods-services :contract-value 3000000 :registration-fee-exempt? true} nil)))))
