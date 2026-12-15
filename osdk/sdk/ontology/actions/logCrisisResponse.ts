import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logCrisisResponse {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crisisId: {
      displayName: 'CrisisId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    debriefCompleted: {
      displayName: 'DebriefCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    escalationLevel: {
      displayName: 'EscalationLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    onsetTimestamp: {
      displayName: 'OnsetTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    responseDurationMinutes: {
      displayName: 'ResponseDurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Records a crisis event with response duration, escalation level, and debriefing status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crisisId: ActionParam.PrimitiveType<'string'>;

    readonly debriefCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly onsetTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly responseDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a crisis event with response duration, escalation level, and debriefing status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logCrisisResponse.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logCrisisResponse.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a crisis event with response duration, escalation level, and debriefing status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crisisId
 * @param {ActionParam.PrimitiveType<"boolean">} [debriefCompleted]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [escalationLevel]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} onsetTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} responseDurationMinutes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logCrisisResponse extends ActionDefinition<logCrisisResponse.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logCrisisResponse';
    description: 'Records a crisis event with response duration, escalation level, and debriefing status.';
    displayName: 'Log Crisis Response';
    modifiedEntities: {
      CrisisResponseRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logCrisisResponse.ParamsDefinition;
    rid: 'ri.action.log-crisis-response';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-crisis-response';

    signatures: logCrisisResponse.Signatures;
  };
  apiName: 'logCrisisResponse';
  type: 'action';
  unsanitizedApiName: 'log-crisis-response';
  osdkMetadata: typeof $osdkMetadata;
}

export const logCrisisResponse: logCrisisResponse = {
  apiName: 'logCrisisResponse',
  type: 'action',
  unsanitizedApiName: 'log-crisis-response',
  osdkMetadata: $osdkMetadata,
};
