import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-cpv under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCommercialRegistration = defineObject({
  apiName: "CommercialRegistration",
  displayName: "Commercial Registration",
  pluralDisplayName: "Commercial Registrations",
  description: "A company or entity registered with DGRNI via Portal Empresa Online (PEO) under Cabo Verde commercial law.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    registrationDate: ts(),
    registrationStatus: str(),
    entityType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxIdentification = defineObject({
  apiName: "TaxIdentification",
  displayName: "Tax Identification (NIF)",
  pluralDisplayName: "Tax Identification (NIF)s",
  description: "A NIF (Número de Identificação Fiscal) registration issued by DNRE under Decreto-Lei n.º 89/2005.",
  primaryKeyPropertyApiName: "nifId",
  titlePropertyApiName: "nifId",
  implementsInterfaces: interfaceMapping,
  properties: {
    nifId: str(),
    issuedDate: ts(),
    registrationMethod: str(),
    taxStatus: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementContract = defineObject({
  apiName: "ProcurementContract",
  displayName: "Procurement Contract",
  pluralDisplayName: "Procurement Contracts",
  description: "A public-sector procurement contract registered with ARAP under Código da Contratação Pública (Lei n.º 88/VIII/2015).",
  primaryKeyPropertyApiName: "contractId",
  titlePropertyApiName: "contractId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contractId: str(),
    contractValue: dbl(),
    registrationDate: ts(),
    contractStatus: str(),
    procurementMethod: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThresholdBand = defineObject({
  apiName: "ThresholdBand",
  displayName: "Threshold Band",
  pluralDisplayName: "Threshold Bands",
  description: "A de-minimis exemption threshold band defined by ARAP under Decreto-lei nº 55/2015, Artigo 43.º(1)(b) + Annex.",
  primaryKeyPropertyApiName: "bandId",
  titlePropertyApiName: "bandId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bandId: str(),
    lowerBound: dbl(),
    upperBound: dbl(),
    exemptionApplicable: bool(),
    effectiveDate: ts(),
    contractId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryProvision = defineObject({
  apiName: "StatutoryProvision",
  displayName: "Statutory Provision",
  pluralDisplayName: "Statutory Provisions",
  description: "A legal provision from Cabo Verde statute (Lei, Decreto-Lei, or regulation) relevant to market-entry or procurement compliance.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    legalInstrument: str(),
    instrumentNumber: str(),
    articleReference: str(),
    provisionText: str(),
    bandId: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A phase in the market-entry compliance workflow, tracked by the market-entry governor.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    phaseStatus: str(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityTaxRegistration = defineLink({
  apiName: "entityTaxRegistration",
  one: {
    object: objCommercialRegistration,
    metadata: {
      apiName: "taxRegistrations",
      displayName: "taxRegistrations",
      pluralDisplayName: "taxRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxIdentification,
    metadata: {
      apiName: "registeredEntity",
      displayName: "registeredEntity",
      pluralDisplayName: "registeredEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityProcurementContract = defineLink({
  apiName: "entityProcurementContract",
  one: {
    object: objCommercialRegistration,
    metadata: {
      apiName: "procurementContracts",
      displayName: "procurementContracts",
      pluralDisplayName: "procurementContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementContract,
    metadata: {
      apiName: "awardingEntity",
      displayName: "awardingEntity",
      pluralDisplayName: "awardingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractThresholdBand = defineLink({
  apiName: "contractThresholdBand",
  one: {
    object: objProcurementContract,
    metadata: {
      apiName: "applicableThresholdBands",
      displayName: "applicableThresholdBands",
      pluralDisplayName: "applicableThresholdBands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThresholdBand,
    metadata: {
      apiName: "governedContract",
      displayName: "governedContract",
      pluralDisplayName: "governedContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contractId",
});

export const linkThresholdBandStatutoryProvision = defineLink({
  apiName: "thresholdBandStatutoryProvision",
  one: {
    object: objThresholdBand,
    metadata: {
      apiName: "sourceProvisions",
      displayName: "sourceProvisions",
      pluralDisplayName: "sourceProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryProvision,
    metadata: {
      apiName: "governingBand",
      displayName: "governingBand",
      pluralDisplayName: "governingBand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bandId",
});

export const linkPhaseStatutoryProvision = defineLink({
  apiName: "phaseStatutoryProvision",
  one: {
    object: objCompliancePhase,
    metadata: {
      apiName: "requiredProvisions",
      displayName: "requiredProvisions",
      pluralDisplayName: "requiredProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryProvision,
    metadata: {
      apiName: "mandatingPhase",
      displayName: "mandatingPhase",
      pluralDisplayName: "mandatingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const actionRegisterCommercialEntity = defineCreateObjectAction({
  objectType: objCommercialRegistration,
  apiName: "register-commercial-entity",
  displayName: "Register Commercial Entity",
  description: "Create a new commercial registration record for an entity entering the Cabo Verde market via DGRNI/PEO.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    registrationDate: reqTs(),
    registrationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyThresholdBand = defineCreateObjectAction({
  objectType: objThresholdBand,
  apiName: "classify-threshold-band",
  displayName: "Classify Threshold Band",
  description: "Recompute and reclassify a de-minimis exemption threshold band under ARAP Decreto-lei nº 55/2015.",
  status: "active",
  parameterConfiguration: {
    bandId: reqStr(),
    lowerBound: reqDbl(),
    upperBound: reqDbl(),
    exemptionApplicable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterProcurementContract = defineCreateObjectAction({
  objectType: objProcurementContract,
  apiName: "register-procurement-contract",
  displayName: "Register Procurement Contract",
  description: "Register a new public-sector procurement contract with ARAP under Lei n.º 88/VIII/2015.",
  status: "active",
  parameterConfiguration: {
    contractId: reqStr(),
    contractValue: reqDbl(),
    registrationDate: reqTs(),
    contractStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transition a compliance phase to the next stage in the market-entry workflow.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    phaseStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordTaxIdentification = defineCreateObjectAction({
  objectType: objTaxIdentification,
  apiName: "record-tax-identification",
  displayName: "Record Tax Identification",
  description: "Record a new NIF tax registration issued by DNRE under Decreto-Lei n.º 89/2005.",
  status: "active",
  parameterConfiguration: {
    nifId: reqStr(),
    issuedDate: reqTs(),
    registrationMethod: reqStr(),
    taxStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
