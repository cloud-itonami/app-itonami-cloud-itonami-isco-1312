export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1312" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-131-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aquacultureproductionmanagement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1312" as const;
export const ONTOLOGY_DISPLAY_NAME = "Aquaculture Production Management Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for aquaculture and fisheries production operations where a data-collection robot proposes harvest, yield, and supply actions under an independent management governor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/aquaculture-production-management-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HarvestBatch": "entityId",
  "PondZone": "entityId",
  "SupplyOrder": "entityId",
  "WaterQualityReading": "entityId",
  "ProductionSchedule": "entityId",
  "RobotIdentity": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-harvest-batch": {
    "objectType": "HarvestBatch",
    "primaryKey": "entityId"
  },
  "approve-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "flag-water-anomaly": {
    "objectType": "WaterQualityReading",
    "primaryKey": "entityId"
  },
  "update-production-schedule": {
    "objectType": "ProductionSchedule",
    "primaryKey": "entityId"
  },
  "register-robot-identity": {
    "objectType": "RobotIdentity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
