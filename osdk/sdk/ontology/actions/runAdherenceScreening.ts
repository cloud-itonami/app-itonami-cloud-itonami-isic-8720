import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runAdherenceScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adherenceScore: {
      displayName: 'AdherenceScore';
      multiplicity: false;
      nullable: false;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    prescribedMedications: {
      displayName: 'PrescribedMedications';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    screeningDate: {
      displayName: 'ScreeningDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    screeningId: {
      displayName: 'ScreeningId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sideEffectReported: {
      displayName: 'SideEffectReported';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Executes a medication adherence screening for a resident, computing the adherence score and flagging side effects.
   */
  export interface Params {
    readonly adherenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly prescribedMedications?: ActionParam.PrimitiveType<'string'> | null;

    readonly screeningDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly screeningId: ActionParam.PrimitiveType<'string'>;

    readonly sideEffectReported?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a medication adherence screening for a resident, computing the adherence score and flagging side effects.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runAdherenceScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runAdherenceScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a medication adherence screening for a resident, computing the adherence score and flagging side effects.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} adherenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [prescribedMedications]
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningDate
 * @param {ActionParam.PrimitiveType<"string">} screeningId
 * @param {ActionParam.PrimitiveType<"boolean">} [sideEffectReported]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runAdherenceScreening extends ActionDefinition<runAdherenceScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runAdherenceScreening';
    description: 'Executes a medication adherence screening for a resident, computing the adherence score and flagging side effects.';
    displayName: 'Run Medication Adherence Screening';
    modifiedEntities: {
      MedicationAdherenceScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: runAdherenceScreening.ParamsDefinition;
    rid: 'ri.action.run-adherence-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-adherence-screening';

    signatures: runAdherenceScreening.Signatures;
  };
  apiName: 'runAdherenceScreening';
  type: 'action';
  unsanitizedApiName: 'run-adherence-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const runAdherenceScreening: runAdherenceScreening = {
  apiName: 'runAdherenceScreening',
  type: 'action',
  unsanitizedApiName: 'run-adherence-screening',
  osdkMetadata: $osdkMetadata,
};
