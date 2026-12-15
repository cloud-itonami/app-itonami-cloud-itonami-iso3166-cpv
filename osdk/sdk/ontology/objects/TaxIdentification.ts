import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CommercialRegistration } from './CommercialRegistration.js';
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

export namespace TaxIdentification {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'issuedDate'
    | 'nifId'
    | 'registrationMethod'
    | 'taxStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly registeredEntity: $SingleLinkAccessor<CommercialRegistration>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuedDate'
     */
    readonly issuedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NifId'
     */
    readonly nifId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RegistrationMethod'
     */
    readonly registrationMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaxStatus'
     */
    readonly taxStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TaxIdentification, TaxIdentification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxIdentification.Props = keyof TaxIdentification.Props,
  > = $Osdk.Instance<TaxIdentification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxIdentification.Props = keyof TaxIdentification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TaxIdentification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TaxIdentification';
  primaryKeyApiName: 'nifId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TaxIdentification.ObjectSet;
    props: TaxIdentification.Props;
    linksType: TaxIdentification.Links;
    strictProps: TaxIdentification.StrictProps;
    requiredProps: 'nifId';
    apiName: 'TaxIdentification';
    description: 'A NIF (Número de Identificação Fiscal) registration issued by DNRE under Decreto-Lei n.º 89/2005.';
    displayName: 'Tax Identification (NIF)';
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
      registeredEntity: $ObjectMetadata.Link<CommercialRegistration, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'nifId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuedDate'
       */
      issuedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NifId'
       */
      nifId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationMethod'
       */
      registrationMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxStatus'
       */
      taxStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TaxIdentification';
    status: 'ACTIVE';
    titleProperty: 'nifId';
    type: 'object';
    visibility: undefined;
  };
}

export const TaxIdentification = {
  type: 'object',
  apiName: 'TaxIdentification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'nifId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TaxIdentification',
  },
} satisfies TaxIdentification & { internalDoNotUseMetadata: { rid: string } } as TaxIdentification;
