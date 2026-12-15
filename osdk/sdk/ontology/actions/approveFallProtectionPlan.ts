import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveFallProtectionPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvedByOfficial: {
      displayName: 'ApprovedByOfficial';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    elevationRiskLevel: {
      displayName: 'ElevationRiskLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    planDate: {
      displayName: 'PlanDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    protectiveMeasures: {
      displayName: 'ProtectiveMeasures';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewDate: {
      displayName: 'ReviewDate';
      multiplicity: false;
      nullable: true;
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
    workAtHeightRequired: {
      displayName: 'WorkAtHeightRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Record approval of a fall protection plan by the site supervisor or building official. This action is exclusively for recording the approval decision -- the Installation Advisor ne
   */
  export interface Params {
    readonly approvedByOfficial?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly elevationRiskLevel: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly planDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly protectiveMeasures?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workAtHeightRequired: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record approval of a fall protection plan by the site supervisor or building official. This action is exclusively for recording the approval decision -- the Installation Advisor ne
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveFallProtectionPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveFallProtectionPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record approval of a fall protection plan by the site supervisor or building official. This action is exclusively for recording the approval decision -- the Installation Advisor ne
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [approvedByOfficial]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} elevationRiskLevel
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} planDate
 * @param {ActionParam.PrimitiveType<"string">} [protectiveMeasures]
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} workAtHeightRequired
 */
export interface approveFallProtectionPlan extends ActionDefinition<approveFallProtectionPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveFallProtectionPlan';
    description: 'Record approval of a fall protection plan by the site supervisor or building official. This action is exclusively for recording the approval decision -- the Installation Advisor ne';
    displayName: 'Approve Fall Protection Plan';
    modifiedEntities: {
      FallProtectionPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: approveFallProtectionPlan.ParamsDefinition;
    rid: 'ri.action.approve-fall-protection-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-fall-protection-plan';

    signatures: approveFallProtectionPlan.Signatures;
  };
  apiName: 'approveFallProtectionPlan';
  type: 'action';
  unsanitizedApiName: 'approve-fall-protection-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveFallProtectionPlan: approveFallProtectionPlan = {
  apiName: 'approveFallProtectionPlan',
  type: 'action',
  unsanitizedApiName: 'approve-fall-protection-plan',
  osdkMetadata: $osdkMetadata,
};
