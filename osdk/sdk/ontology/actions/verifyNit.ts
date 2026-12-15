import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyNit {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    msmeClassification: {
      displayName: 'MsmeClassification';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    nitNumber: {
      displayName: 'NitNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nitVerified: {
      displayName: 'NitVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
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
  };

  /**
   * Verify the supplier's NIT against DIAN tax records and update the nitVerified flag.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly msmeClassification?: ActionParam.PrimitiveType<'string'> | null;

    readonly nitNumber: ActionParam.PrimitiveType<'string'>;

    readonly nitVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verify the supplier's NIT against DIAN tax records and update the nitVerified flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyNit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyNit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verify the supplier's NIT against DIAN tax records and update the nitVerified flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"string">} [msmeClassification]
 * @param {ActionParam.PrimitiveType<"string">} nitNumber
 * @param {ActionParam.PrimitiveType<"boolean">} [nitVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyNit extends ActionDefinition<verifyNit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyNit';
    description: "Verify the supplier's NIT against DIAN tax records and update the nitVerified flag.";
    displayName: 'Verify NIT';
    modifiedEntities: {
      SupplierRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyNit.ParamsDefinition;
    rid: 'ri.action.verify-nit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-nit';

    signatures: verifyNit.Signatures;
  };
  apiName: 'verifyNit';
  type: 'action';
  unsanitizedApiName: 'verify-nit';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyNit: verifyNit = {
  apiName: 'verifyNit',
  type: 'action',
  unsanitizedApiName: 'verify-nit',
  osdkMetadata: $osdkMetadata,
};
