import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHazmatSurvey {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    asbestosDetected: {
      displayName: 'AsbestosDetected';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    containmentRequired: {
      displayName: 'ContainmentRequired';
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
    fiberExposureRisk: {
      displayName: 'FiberExposureRisk';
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
    remediationCostEstimate: {
      displayName: 'RemediationCostEstimate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    surveyDate: {
      displayName: 'SurveyDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    surveyorNotes: {
      displayName: 'SurveyorNotes';
      multiplicity: false;
      nullable: true;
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
   * Log a pre-work hazardous-materials survey result, including asbestos detection, fiber-exposure risk assessment, and containment requirements. This is a governor hard-gate prerequis
   */
  export interface Params {
    readonly asbestosDetected: ActionParam.PrimitiveType<'boolean'>;

    readonly containmentRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fiberExposureRisk: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly remediationCostEstimate?: ActionParam.PrimitiveType<'double'> | null;

    readonly surveyDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly surveyorNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a pre-work hazardous-materials survey result, including asbestos detection, fiber-exposure risk assessment, and containment requirements. This is a governor hard-gate prerequis
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHazmatSurvey.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHazmatSurvey.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a pre-work hazardous-materials survey result, including asbestos detection, fiber-exposure risk assessment, and containment requirements. This is a governor hard-gate prerequis
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} asbestosDetected
 * @param {ActionParam.PrimitiveType<"boolean">} [containmentRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fiberExposureRisk
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [remediationCostEstimate]
 * @param {ActionParam.PrimitiveType<"timestamp">} surveyDate
 * @param {ActionParam.PrimitiveType<"string">} [surveyorNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordHazmatSurvey extends ActionDefinition<recordHazmatSurvey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHazmatSurvey';
    description: 'Log a pre-work hazardous-materials survey result, including asbestos detection, fiber-exposure risk assessment, and containment requirements. This is a governor hard-gate prerequis';
    displayName: 'Record Hazmat Survey';
    modifiedEntities: {
      HazmatSurvey: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHazmatSurvey.ParamsDefinition;
    rid: 'ri.action.record-hazmat-survey';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-hazmat-survey';

    signatures: recordHazmatSurvey.Signatures;
  };
  apiName: 'recordHazmatSurvey';
  type: 'action';
  unsanitizedApiName: 'record-hazmat-survey';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHazmatSurvey: recordHazmatSurvey = {
  apiName: 'recordHazmatSurvey',
  type: 'action',
  unsanitizedApiName: 'record-hazmat-survey',
  osdkMetadata: $osdkMetadata,
};
