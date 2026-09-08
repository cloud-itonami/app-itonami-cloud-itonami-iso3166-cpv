(ns statute.facts-test
  (:require [kotoba.lang.text :as str]
            [clojure.test :refer [deftest is]]
            [statute.facts :as facts]))

(deftest cpv-has-spec-basis
  (let [sb (facts/spec-basis "CPV")]
    (is (= 2 (count sb)))
    (is (every? #(str/starts-with? (:statute/url %) "https://") sb))
    (is (every? :statute/law-number sb))))

(deftest unknown-jurisdiction-has-no-spec-basis
  (is (nil? (facts/spec-basis "ATL")))
  (is (nil? (facts/spec-basis "ZZZ"))))

(deftest coverage-is-honest
  (let [c (facts/coverage ["CPV" "JPN" "ATL"])]
    (is (= 3 (:requested c)))
    (is (= 1 (:covered c)))
    (is (= ["ATL" "JPN"] (:missing-jurisdictions c)))))

(deftest by-topic-filters
  (is (= ["cpv.public-procurement-code-2015"]
         (mapv :statute/id (facts/by-topic "CPV" :procurement))))
  (is (= ["cpv.mj-organic-law-2016"]
         (mapv :statute/id (facts/by-topic "CPV" :registries))))
  (is (empty? (facts/by-topic "CPV" :labor)))
  (is (empty? (facts/by-topic "ATL" :procurement))))
