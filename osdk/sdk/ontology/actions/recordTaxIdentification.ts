import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordTaxIdentification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedDate: {
      displayName: 'IssuedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    nifId: {
      displayName: 'NifId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationMethod: {
      displayName: 'RegistrationMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxStatus: {
      displayName: 'TaxStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a new NIF tax registration issued by DNRE under Decreto-Lei n.º 89/2005.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly nifId: ActionParam.PrimitiveType<'string'>;

    readonly registrationMethod: ActionParam.PrimitiveType<'string'>;

    readonly taxStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new NIF tax registration issued by DNRE under Decreto-Lei n.º 89/2005.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordTaxIdentification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordTaxIdentification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new NIF tax registration issued by DNRE under Decreto-Lei n.º 89/2005.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedDate
 * @param {ActionParam.PrimitiveType<"string">} nifId
 * @param {ActionParam.PrimitiveType<"string">} registrationMethod
 * @param {ActionParam.PrimitiveType<"string">} taxStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordTaxIdentification extends ActionDefinition<recordTaxIdentification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordTaxIdentification';
    description: 'Record a new NIF tax registration issued by DNRE under Decreto-Lei n.º 89/2005.';
    displayName: 'Record Tax Identification';
    modifiedEntities: {
      TaxIdentification: {
        created: true;
        modified: false;
      };
    };
    parameters: recordTaxIdentification.ParamsDefinition;
    rid: 'ri.action.record-tax-identification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-tax-identification';

    signatures: recordTaxIdentification.Signatures;
  };
  apiName: 'recordTaxIdentification';
  type: 'action';
  unsanitizedApiName: 'record-tax-identification';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordTaxIdentification: recordTaxIdentification = {
  apiName: 'recordTaxIdentification',
  type: 'action',
  unsanitizedApiName: 'record-tax-identification',
  osdkMetadata: $osdkMetadata,
};
