import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcurementContract } from './ProcurementContract.js';
import type { StatutoryProvision } from './StatutoryProvision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ThresholdBand {
  export type PropertyKeys =
    | 'bandId'
    | 'contractId'
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'exemptionApplicable'
    | 'governanceStatus'
    | 'lowerBound'
    | 'updatedAt'
    | 'upperBound'
    | 'validationDigest';

  export interface Links {
    readonly governedContract: $SingleLinkAccessor<ProcurementContract>;
    readonly sourceProvisions: StatutoryProvision.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BandId'
     */
    readonly bandId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ContractId'
     */
    readonly contractId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExemptionApplicable'
     */
    readonly exemptionApplicable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LowerBound'
     */
    readonly lowerBound: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpperBound'
     */
    readonly upperBound: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ThresholdBand, ThresholdBand.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ThresholdBand.Props = keyof ThresholdBand.Props,
  > = $Osdk.Instance<ThresholdBand, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ThresholdBand.Props = keyof ThresholdBand.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ThresholdBand extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ThresholdBand';
  primaryKeyApiName: 'bandId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ThresholdBand.ObjectSet;
    props: ThresholdBand.Props;
    linksType: ThresholdBand.Links;
    strictProps: ThresholdBand.StrictProps;
    requiredProps: 'bandId';
    apiName: 'ThresholdBand';
    description: 'A de-minimis exemption threshold band defined by ARAP under Decreto-lei nº 55/2015, Artigo 43.º(1)(b) + Annex.';
    displayName: 'Threshold Band';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governedContract: $ObjectMetadata.Link<ProcurementContract, false>;
      sourceProvisions: $ObjectMetadata.Link<StatutoryProvision, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bandId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BandId'
       */
      bandId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContractId'
       */
      contractId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExemptionApplicable'
       */
      exemptionApplicable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LowerBound'
       */
      lowerBound: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpperBound'
       */
      upperBound: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ThresholdBand';
    status: 'ACTIVE';
    titleProperty: 'bandId';
    type: 'object';
    visibility: undefined;
  };
}

export const ThresholdBand = {
  type: 'object',
  apiName: 'ThresholdBand',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bandId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ThresholdBand',
  },
} satisfies ThresholdBand & { internalDoNotUseMetadata: { rid: string } } as ThresholdBand;
