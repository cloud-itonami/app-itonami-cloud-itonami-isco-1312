import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagWaterAnomaly {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anomalyFlagged: {
      displayName: 'AnomalyFlagged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dissolvedOxygenMgL: {
      displayName: 'DissolvedOxygenMgL';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
      nullable: false;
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
    phLevel: {
      displayName: 'PhLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    readingTimestamp: {
      displayName: 'ReadingTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    salinityPpt: {
      displayName: 'SalinityPpt';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    temperatureCelsius: {
      displayName: 'TemperatureCelsius';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a water quality reading as anomalous and triggers a governor review.
   */
  export interface Params {
    readonly anomalyFlagged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dissolvedOxygenMgL: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly phLevel: ActionParam.PrimitiveType<'double'>;

    readonly readingTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly salinityPpt?: ActionParam.PrimitiveType<'double'> | null;

    readonly temperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a water quality reading as anomalous and triggers a governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagWaterAnomaly.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagWaterAnomaly.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a water quality reading as anomalous and triggers a governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [anomalyFlagged]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} dissolvedOxygenMgL
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} phLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [readingTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} [salinityPpt]
 * @param {ActionParam.PrimitiveType<"double">} temperatureCelsius
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagWaterAnomaly extends ActionDefinition<flagWaterAnomaly.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagWaterAnomaly';
    description: 'Marks a water quality reading as anomalous and triggers a governor review.';
    displayName: 'Flag Water Anomaly';
    modifiedEntities: {
      WaterQualityReading: {
        created: true;
        modified: false;
      };
    };
    parameters: flagWaterAnomaly.ParamsDefinition;
    rid: 'ri.action.flag-water-anomaly';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-water-anomaly';

    signatures: flagWaterAnomaly.Signatures;
  };
  apiName: 'flagWaterAnomaly';
  type: 'action';
  unsanitizedApiName: 'flag-water-anomaly';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagWaterAnomaly: flagWaterAnomaly = {
  apiName: 'flagWaterAnomaly',
  type: 'action',
  unsanitizedApiName: 'flag-water-anomaly',
  osdkMetadata: $osdkMetadata,
};
