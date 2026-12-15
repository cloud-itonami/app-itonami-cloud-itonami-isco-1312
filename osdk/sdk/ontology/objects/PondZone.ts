import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HarvestBatch } from './HarvestBatch.js';
import type { WaterQualityReading } from './WaterQualityReading.js';
import type { RobotIdentity } from './RobotIdentity.js';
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

export namespace PondZone {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastWaterQualityCheck'
    | 'stockDensityPerM3'
    | 'updatedAt'
    | 'validationDigest'
    | 'waterVolumeM3'
    | 'zoneName';

  export interface Links {
    readonly robot: $SingleLinkAccessor<RobotIdentity>;
    readonly zone: $SingleLinkAccessor<HarvestBatch>;
    readonly zoneRef2: $SingleLinkAccessor<WaterQualityReading>;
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
    readonly entityId: $PropType['string'];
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
     *   display name: 'LastWaterQualityCheck'
     */
    readonly lastWaterQualityCheck: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StockDensityPerM3'
     */
    readonly stockDensityPerM3: $PropType['double'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WaterVolumeM3'
     */
    readonly waterVolumeM3: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ZoneName'
     */
    readonly zoneName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PondZone, PondZone.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PondZone.Props = keyof PondZone.Props,
  > = $Osdk.Instance<PondZone, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PondZone.Props = keyof PondZone.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PondZone extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PondZone';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PondZone.ObjectSet;
    props: PondZone.Props;
    linksType: PondZone.Links;
    strictProps: PondZone.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PondZone';
    description: 'A physical or logical zone within an aquaculture facility where fish are raised, monitored, and harvested.';
    displayName: 'Pond Zone';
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
      robot: $ObjectMetadata.Link<RobotIdentity, false>;
      zone: $ObjectMetadata.Link<HarvestBatch, false>;
      zoneRef2: $ObjectMetadata.Link<WaterQualityReading, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'LastWaterQualityCheck'
       */
      lastWaterQualityCheck: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StockDensityPerM3'
       */
      stockDensityPerM3: $PropertyDef<'double', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WaterVolumeM3'
       */
      waterVolumeM3: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ZoneName'
       */
      zoneName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PondZone';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PondZone = {
  type: 'object',
  apiName: 'PondZone',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PondZone',
  },
} satisfies PondZone & { internalDoNotUseMetadata: { rid: string } } as PondZone;
