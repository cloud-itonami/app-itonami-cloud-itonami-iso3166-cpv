import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerProcurementContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contractId: {
      displayName: 'ContractId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractStatus: {
      displayName: 'ContractStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractValue: {
      displayName: 'ContractValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    procurementMethod: {
      displayName: 'ProcurementMethod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Register a new public-sector procurement contract with ARAP under Lei n.º 88/VIII/2015.
   */
  export interface Params {
    readonly contractId: ActionParam.PrimitiveType<'string'>;

    readonly contractStatus: ActionParam.PrimitiveType<'string'>;

    readonly contractValue: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly procurementMethod?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new public-sector procurement contract with ARAP under Lei n.º 88/VIII/2015.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerProcurementContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerProcurementContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new public-sector procurement contract with ARAP under Lei n.º 88/VIII/2015.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contractId
 * @param {ActionParam.PrimitiveType<"string">} contractStatus
 * @param {ActionParam.PrimitiveType<"double">} contractValue
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [procurementMethod]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerProcurementContract extends ActionDefinition<registerProcurementContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerProcurementContract';
    description: 'Register a new public-sector procurement contract with ARAP under Lei n.º 88/VIII/2015.';
    displayName: 'Register Procurement Contract';
    modifiedEntities: {
      ProcurementContract: {
        created: true;
        modified: false;
      };
    };
    parameters: registerProcurementContract.ParamsDefinition;
    rid: 'ri.action.register-procurement-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-procurement-contract';

    signatures: registerProcurementContract.Signatures;
  };
  apiName: 'registerProcurementContract';
  type: 'action';
  unsanitizedApiName: 'register-procurement-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerProcurementContract: registerProcurementContract = {
  apiName: 'registerProcurementContract',
  type: 'action',
  unsanitizedApiName: 'register-procurement-contract',
  osdkMetadata: $osdkMetadata,
};
