import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyThresholdBand {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bandId: {
      displayName: 'BandId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractId: {
      displayName: 'ContractId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exemptionApplicable: {
      displayName: 'ExemptionApplicable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lowerBound: {
      displayName: 'LowerBound';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    upperBound: {
      displayName: 'UpperBound';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Recompute and reclassify a de-minimis exemption threshold band under ARAP Decreto-lei nº 55/2015.
   */
  export interface Params {
    readonly bandId: ActionParam.PrimitiveType<'string'>;

    readonly contractId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exemptionApplicable: ActionParam.PrimitiveType<'boolean'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lowerBound: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly upperBound: ActionParam.PrimitiveType<'double'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recompute and reclassify a de-minimis exemption threshold band under ARAP Decreto-lei nº 55/2015.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyThresholdBand.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyThresholdBand.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recompute and reclassify a de-minimis exemption threshold band under ARAP Decreto-lei nº 55/2015.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bandId
 * @param {ActionParam.PrimitiveType<"string">} [contractId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} exemptionApplicable
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} lowerBound
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"double">} upperBound
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyThresholdBand extends ActionDefinition<classifyThresholdBand.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyThresholdBand';
    description: 'Recompute and reclassify a de-minimis exemption threshold band under ARAP Decreto-lei nº 55/2015.';
    displayName: 'Classify Threshold Band';
    modifiedEntities: {
      ThresholdBand: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyThresholdBand.ParamsDefinition;
    rid: 'ri.action.classify-threshold-band';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-threshold-band';

    signatures: classifyThresholdBand.Signatures;
  };
  apiName: 'classifyThresholdBand';
  type: 'action';
  unsanitizedApiName: 'classify-threshold-band';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyThresholdBand: classifyThresholdBand = {
  apiName: 'classifyThresholdBand',
  type: 'action',
  unsanitizedApiName: 'classify-threshold-band',
  osdkMetadata: $osdkMetadata,
};
