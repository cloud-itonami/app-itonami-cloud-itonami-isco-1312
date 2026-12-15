import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1312 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHarvestBatch = defineObject({
  apiName: "HarvestBatch",
  displayName: "Harvest Batch",
  pluralDisplayName: "Harvest Batchs",
  description: "A single harvest event logged by the data-collection robot, recording yield weight, species, and timing for a pond or cage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    speciesCode: str(),
    yieldWeightKg: dbl(),
    harvestTimestamp: ts(),
    robotOperatorId: str(),
    governorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPondZone = defineObject({
  apiName: "PondZone",
  displayName: "Pond Zone",
  pluralDisplayName: "Pond Zones",
  description: "A physical or logical zone within an aquaculture facility where fish are raised, monitored, and harvested.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneName: str(),
    waterVolumeM3: dbl(),
    stockDensityPerM3: dbl(),
    lastWaterQualityCheck: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "An order for feed, seedlings, or equipment proposed by the robot and gated by the governor before procurement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderType: str(),
    quantityKg: dbl(),
    estimatedCostUsd: dbl(),
    orderTimestamp: ts(),
    governorDecision: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaterQualityReading = defineObject({
  apiName: "WaterQualityReading",
  displayName: "Water Quality Reading",
  pluralDisplayName: "Water Quality Readings",
  description: "A sensor measurement of water parameters in a pond zone, used for anomaly detection and stock health monitoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dissolvedOxygenMgL: dbl(),
    phLevel: dbl(),
    temperatureCelsius: dbl(),
    salinityPpt: dbl(),
    readingTimestamp: ts(),
    anomalyFlagged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionSchedule = defineObject({
  apiName: "ProductionSchedule",
  displayName: "Production Schedule",
  pluralDisplayName: "Production Schedules",
  description: "A time-bound plan for harvest cycles, stocking rotations, and maintenance windows across pond zones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleName: str(),
    startDate: ts(),
    endDate: ts(),
    isActive: bool(),
    governorRevisionCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotIdentity = defineObject({
  apiName: "RobotIdentity",
  displayName: "Robot Identity",
  pluralDisplayName: "Robot Identitys",
  description: "A registered data-collection robot with credentials, capabilities, and governor trust level.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotName: str(),
    trustLevel: str(),
    capabilitiesJson: str(),
    lastHeartbeat: ts(),
    isOnline: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHarvestBatchInZone = defineLink({
  apiName: "harvestBatchInZone",
  one: {
    object: objHarvestBatch,
    metadata: {
      apiName: "harvestBatches",
      displayName: "harvestBatches",
      pluralDisplayName: "harvestBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPondZone,
    metadata: {
      apiName: "zone",
      displayName: "zone",
      pluralDisplayName: "zone",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWaterQualityReadingInZone = defineLink({
  apiName: "waterQualityReadingInZone",
  one: {
    object: objWaterQualityReading,
    metadata: {
      apiName: "waterQualityReadings",
      displayName: "waterQualityReadings",
      pluralDisplayName: "waterQualityReadings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPondZone,
    metadata: {
      apiName: "zoneRef2",
      displayName: "zoneRef2",
      pluralDisplayName: "zoneRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderForSchedule = defineLink({
  apiName: "supplyOrderForSchedule",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionSchedule,
    metadata: {
      apiName: "schedule",
      displayName: "schedule",
      pluralDisplayName: "schedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotOperatesInZone = defineLink({
  apiName: "robotOperatesInZone",
  one: {
    object: objRobotIdentity,
    metadata: {
      apiName: "operatedZones",
      displayName: "operatedZones",
      pluralDisplayName: "operatedZones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPondZone,
    metadata: {
      apiName: "robot",
      displayName: "robot",
      pluralDisplayName: "robot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHarvestBatchByRobot = defineLink({
  apiName: "harvestBatchByRobot",
  one: {
    object: objHarvestBatch,
    metadata: {
      apiName: "harvestBatchesViaHarvestBatchByRobot",
      displayName: "harvestBatchesViaHarvestBatchByRobot",
      pluralDisplayName: "harvestBatchesViaHarvestBatchByRobot",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotIdentity,
    metadata: {
      apiName: "robot",
      displayName: "robot",
      pluralDisplayName: "robot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogHarvestBatch = defineCreateObjectAction({
  objectType: objHarvestBatch,
  apiName: "log-harvest-batch",
  displayName: "Log Harvest Batch",
  description: "Creates a new harvest batch record from robot sensor data, pending governor approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    speciesCode: reqStr(),
    yieldWeightKg: reqDbl(),
    harvestTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "approve-supply-order",
  displayName: "Approve Supply Order",
  description: "Governor action to approve or reject a robot-proposed supply order.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderType: reqStr(),
    quantityKg: reqDbl(),
    estimatedCostUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagWaterAnomaly = defineCreateObjectAction({
  objectType: objWaterQualityReading,
  apiName: "flag-water-anomaly",
  displayName: "Flag Water Anomaly",
  description: "Marks a water quality reading as anomalous and triggers a governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dissolvedOxygenMgL: reqDbl(),
    phLevel: reqDbl(),
    temperatureCelsius: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateProductionSchedule = defineCreateObjectAction({
  objectType: objProductionSchedule,
  apiName: "update-production-schedule",
  displayName: "Update Production Schedule",
  description: "Adjusts harvest cycles, stocking rotations, or maintenance windows in the schedule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleName: reqStr(),
    startDate: reqTs(),
    endDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterRobotIdentity = defineCreateObjectAction({
  objectType: objRobotIdentity,
  apiName: "register-robot-identity",
  displayName: "Register Robot Identity",
  description: "Registers a new data-collection robot with capabilities and assigns a governor trust level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotName: reqStr(),
    trustLevel: reqStr(),
    capabilitiesJson: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
