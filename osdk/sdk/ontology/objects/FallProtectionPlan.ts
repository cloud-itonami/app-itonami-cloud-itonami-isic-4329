import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InstallationPhase } from './InstallationPhase.js';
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

export namespace FallProtectionPlan {
  export type PropertyKeys =
    | 'approvedByOfficial'
    | 'createdAt'
    | 'egressPermitted'
    | 'elevationRiskLevel'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'planDate'
    | 'protectiveMeasures'
    | 'reviewDate'
    | 'updatedAt'
    | 'validationDigest'
    | 'workAtHeightRequired';

  export interface Links {
    readonly governingPhase: $SingleLinkAccessor<InstallationPhase>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApprovedByOfficial'
     */
    readonly approvedByOfficial: $PropType['boolean'] | undefined;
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
     *   display name: 'ElevationRiskLevel'
     */
    readonly elevationRiskLevel: $PropType['string'] | undefined;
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
     *   display name: 'PlanDate'
     */
    readonly planDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProtectiveMeasures'
     */
    readonly protectiveMeasures: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewDate'
     */
    readonly reviewDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'WorkAtHeightRequired'
     */
    readonly workAtHeightRequired: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FallProtectionPlan, FallProtectionPlan.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FallProtectionPlan.Props = keyof FallProtectionPlan.Props,
  > = $Osdk.Instance<FallProtectionPlan, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FallProtectionPlan.Props = keyof FallProtectionPlan.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FallProtectionPlan extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FallProtectionPlan';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FallProtectionPlan.ObjectSet;
    props: FallProtectionPlan.Props;
    linksType: FallProtectionPlan.Links;
    strictProps: FallProtectionPlan.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FallProtectionPlan';
    description: 'A fall-protection plan addressing attic, roof, and elevator-shaft work hazards, required as a governor hard-gate before any elevated installation work proceeds.';
    displayName: 'Fall Protection Plan';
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
      governingPhase: $ObjectMetadata.Link<InstallationPhase, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApprovedByOfficial'
       */
      approvedByOfficial: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'ElevationRiskLevel'
       */
      elevationRiskLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'PlanDate'
       */
      planDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProtectiveMeasures'
       */
      protectiveMeasures: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewDate'
       */
      reviewDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'WorkAtHeightRequired'
       */
      workAtHeightRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.FallProtectionPlan';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FallProtectionPlan = {
  type: 'object',
  apiName: 'FallProtectionPlan',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FallProtectionPlan',
  },
} satisfies FallProtectionPlan & { internalDoNotUseMetadata: { rid: string } } as FallProtectionPlan;
