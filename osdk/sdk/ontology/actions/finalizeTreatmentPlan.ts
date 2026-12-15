import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeTreatmentPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    finalizationDate: {
      displayName: 'FinalizationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewIntervalDays: {
      displayName: 'ReviewIntervalDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    therapeuticGoals: {
      displayName: 'TherapeuticGoals';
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
   * Approves and finalizes a treatment plan, setting the review interval and marking the plan as approved.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalizationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly planId: ActionParam.PrimitiveType<'string'>;

    readonly reviewIntervalDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly therapeuticGoals: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves and finalizes a treatment plan, setting the review interval and marking the plan as approved.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeTreatmentPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeTreatmentPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves and finalizes a treatment plan, setting the review interval and marking the plan as approved.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} finalizationDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} planId
 * @param {ActionParam.PrimitiveType<"integer">} [reviewIntervalDays]
 * @param {ActionParam.PrimitiveType<"string">} therapeuticGoals
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeTreatmentPlan extends ActionDefinition<finalizeTreatmentPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeTreatmentPlan';
    description: 'Approves and finalizes a treatment plan, setting the review interval and marking the plan as approved.';
    displayName: 'Finalize Treatment Plan';
    modifiedEntities: {
      TreatmentPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeTreatmentPlan.ParamsDefinition;
    rid: 'ri.action.finalize-treatment-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-treatment-plan';

    signatures: finalizeTreatmentPlan.Signatures;
  };
  apiName: 'finalizeTreatmentPlan';
  type: 'action';
  unsanitizedApiName: 'finalize-treatment-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeTreatmentPlan: finalizeTreatmentPlan = {
  apiName: 'finalizeTreatmentPlan',
  type: 'action',
  unsanitizedApiName: 'finalize-treatment-plan',
  osdkMetadata: $osdkMetadata,
};
