export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-cpv" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cpvmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Cpv" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cabo Verde Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Cape Verde (CPV) public-sector market-entry and procurement-compliance domain, covering company registration, tax identification, ARAP procurement oversight, and statutory threshold g" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cpv-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CommercialRegistration": "entityId",
  "TaxIdentification": "nifId",
  "ProcurementContract": "contractId",
  "ThresholdBand": "bandId",
  "StatutoryProvision": "provisionId",
  "CompliancePhase": "phaseId"
} as const;
export const ACTION_BINDINGS = {
  "register-commercial-entity": {
    "objectType": "CommercialRegistration",
    "primaryKey": "entityId"
  },
  "classify-threshold-band": {
    "objectType": "ThresholdBand",
    "primaryKey": "bandId"
  },
  "register-procurement-contract": {
    "objectType": "ProcurementContract",
    "primaryKey": "contractId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "phaseId"
  },
  "record-tax-identification": {
    "objectType": "TaxIdentification",
    "primaryKey": "nifId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
