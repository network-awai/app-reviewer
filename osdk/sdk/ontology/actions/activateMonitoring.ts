import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateMonitoring {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    alertLevel: {
      displayName: 'AlertLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    anomalyCount: {
      displayName: 'AnomalyCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCheckedAt: {
      displayName: 'LastCheckedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    monitorType: {
      displayName: 'MonitorType';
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
   * Activate post-release monitoring for a published application.
   */
  export interface Params {
    readonly alertLevel: ActionParam.PrimitiveType<'string'>;

    readonly anomalyCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCheckedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly monitorType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activate post-release monitoring for a published application.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateMonitoring.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateMonitoring.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activate post-release monitoring for a published application.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} alertLevel
 * @param {ActionParam.PrimitiveType<"integer">} [anomalyCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCheckedAt
 * @param {ActionParam.PrimitiveType<"string">} monitorType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateMonitoring extends ActionDefinition<activateMonitoring.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateMonitoring';
    description: 'Activate post-release monitoring for a published application.';
    displayName: 'Activate Monitoring';
    modifiedEntities: {
      PostReleaseMonitor: {
        created: true;
        modified: false;
      };
    };
    parameters: activateMonitoring.ParamsDefinition;
    rid: 'ri.action.activate-monitoring';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-monitoring';

    signatures: activateMonitoring.Signatures;
  };
  apiName: 'activateMonitoring';
  type: 'action';
  unsanitizedApiName: 'activate-monitoring';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateMonitoring: activateMonitoring = {
  apiName: 'activateMonitoring',
  type: 'action',
  unsanitizedApiName: 'activate-monitoring',
  osdkMetadata: $osdkMetadata,
};
