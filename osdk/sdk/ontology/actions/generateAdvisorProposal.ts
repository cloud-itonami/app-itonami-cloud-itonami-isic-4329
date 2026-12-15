import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateAdvisorProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acceptedByOperator: {
      displayName: 'AcceptedByOperator';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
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
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposalType: {
      displayName: 'ProposalType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rationale: {
      displayName: 'Rationale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    summary: {
      displayName: 'Summary';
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
   * Produce a proposal-only artifact from the Installation Advisor (LLM) for scheduling, sequencing, or coordination recommendations. Proposals are advisory and require operator accept
   */
  export interface Params {
    readonly acceptedByOperator?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalType: ActionParam.PrimitiveType<'string'>;

    readonly rationale: ActionParam.PrimitiveType<'string'>;

    readonly summary: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produce a proposal-only artifact from the Installation Advisor (LLM) for scheduling, sequencing, or coordination recommendations. Proposals are advisory and require operator accept
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateAdvisorProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateAdvisorProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produce a proposal-only artifact from the Installation Advisor (LLM) for scheduling, sequencing, or coordination recommendations. Proposals are advisory and require operator accept
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [acceptedByOperator]
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} proposalType
 * @param {ActionParam.PrimitiveType<"string">} rationale
 * @param {ActionParam.PrimitiveType<"string">} summary
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateAdvisorProposal extends ActionDefinition<generateAdvisorProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateAdvisorProposal';
    description: 'Produce a proposal-only artifact from the Installation Advisor (LLM) for scheduling, sequencing, or coordination recommendations. Proposals are advisory and require operator accept';
    displayName: 'Generate Advisor Proposal';
    modifiedEntities: {
      InstallationAdvisorProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: generateAdvisorProposal.ParamsDefinition;
    rid: 'ri.action.generate-advisor-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-advisor-proposal';

    signatures: generateAdvisorProposal.Signatures;
  };
  apiName: 'generateAdvisorProposal';
  type: 'action';
  unsanitizedApiName: 'generate-advisor-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateAdvisorProposal: generateAdvisorProposal = {
  apiName: 'generateAdvisorProposal',
  type: 'action',
  unsanitizedApiName: 'generate-advisor-proposal',
  osdkMetadata: $osdkMetadata,
};
