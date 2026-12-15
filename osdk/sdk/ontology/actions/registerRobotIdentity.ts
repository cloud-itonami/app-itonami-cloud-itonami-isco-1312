import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRobotIdentity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capabilitiesJson: {
      displayName: 'CapabilitiesJson';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isOnline: {
      displayName: 'IsOnline';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastHeartbeat: {
      displayName: 'LastHeartbeat';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    robotName: {
      displayName: 'RobotName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    trustLevel: {
      displayName: 'TrustLevel';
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
   * Registers a new data-collection robot with capabilities and assigns a governor trust level.
   */
  export interface Params {
    readonly capabilitiesJson: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnline?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastHeartbeat?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly robotName: ActionParam.PrimitiveType<'string'>;

    readonly trustLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new data-collection robot with capabilities and assigns a governor trust level.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRobotIdentity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRobotIdentity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new data-collection robot with capabilities and assigns a governor trust level.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} capabilitiesJson
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnline]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHeartbeat]
 * @param {ActionParam.PrimitiveType<"string">} robotName
 * @param {ActionParam.PrimitiveType<"string">} trustLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerRobotIdentity extends ActionDefinition<registerRobotIdentity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRobotIdentity';
    description: 'Registers a new data-collection robot with capabilities and assigns a governor trust level.';
    displayName: 'Register Robot Identity';
    modifiedEntities: {
      RobotIdentity: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRobotIdentity.ParamsDefinition;
    rid: 'ri.action.register-robot-identity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-robot-identity';

    signatures: registerRobotIdentity.Signatures;
  };
  apiName: 'registerRobotIdentity';
  type: 'action';
  unsanitizedApiName: 'register-robot-identity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRobotIdentity: registerRobotIdentity = {
  apiName: 'registerRobotIdentity',
  type: 'action',
  unsanitizedApiName: 'register-robot-identity',
  osdkMetadata: $osdkMetadata,
};
