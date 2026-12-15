import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductJurisdictionAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    careLevel: {
      displayName: 'CareLevel';
      multiplicity: false;
      nullable: false;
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regulatoryBody: {
      displayName: 'RegulatoryBody';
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
   * Initiates and records a jurisdiction assessment for a resident based on their intake record and facility location.
   */
  export interface Params {
    readonly assessmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assessmentId: ActionParam.PrimitiveType<'string'>;

    readonly careLevel: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly regulatoryBody?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates and records a jurisdiction assessment for a resident based on their intake record and facility location.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductJurisdictionAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductJurisdictionAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates and records a jurisdiction assessment for a resident based on their intake record and facility location.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentDate]
 * @param {ActionParam.PrimitiveType<"string">} assessmentId
 * @param {ActionParam.PrimitiveType<"integer">} careLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} [regulatoryBody]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductJurisdictionAssessment extends ActionDefinition<conductJurisdictionAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductJurisdictionAssessment';
    description: 'Initiates and records a jurisdiction assessment for a resident based on their intake record and facility location.';
    displayName: 'Conduct Jurisdiction Assessment';
    modifiedEntities: {
      JurisdictionAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: conductJurisdictionAssessment.ParamsDefinition;
    rid: 'ri.action.conduct-jurisdiction-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-jurisdiction-assessment';

    signatures: conductJurisdictionAssessment.Signatures;
  };
  apiName: 'conductJurisdictionAssessment';
  type: 'action';
  unsanitizedApiName: 'conduct-jurisdiction-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductJurisdictionAssessment: conductJurisdictionAssessment = {
  apiName: 'conductJurisdictionAssessment',
  type: 'action',
  unsanitizedApiName: 'conduct-jurisdiction-assessment',
  osdkMetadata: $osdkMetadata,
};
