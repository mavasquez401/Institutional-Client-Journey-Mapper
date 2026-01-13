"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RootCauseCategory = exports.RiskFlag = exports.Actor = exports.JourneyStatus = exports.Domain = void 0;
var Domain;
(function (Domain) {
    Domain["Onboarding"] = "Onboarding";
    Domain["Trade"] = "Trade";
    Domain["Servicing"] = "Servicing";
})(Domain || (exports.Domain = Domain = {}));
var JourneyStatus;
(function (JourneyStatus) {
    JourneyStatus["Draft"] = "Draft";
    JourneyStatus["Reviewed"] = "Reviewed";
    JourneyStatus["Ready"] = "Ready";
})(JourneyStatus || (exports.JourneyStatus = JourneyStatus = {}));
var Actor;
(function (Actor) {
    Actor["Client"] = "Client";
    Actor["Ops"] = "Ops";
    Actor["Compliance"] = "Compliance";
    Actor["System"] = "System";
})(Actor || (exports.Actor = Actor = {}));
var RiskFlag;
(function (RiskFlag) {
    RiskFlag["PII"] = "PII";
    RiskFlag["FINRA"] = "FINRA";
    RiskFlag["SOX"] = "SOX";
})(RiskFlag || (exports.RiskFlag = RiskFlag = {}));
var RootCauseCategory;
(function (RootCauseCategory) {
    RootCauseCategory["Data"] = "Data";
    RootCauseCategory["Process"] = "Process";
    RootCauseCategory["UX"] = "UX";
    RootCauseCategory["Integration"] = "Integration";
    RootCauseCategory["Access"] = "Access";
    RootCauseCategory["Policy"] = "Policy";
})(RootCauseCategory || (exports.RootCauseCategory = RootCauseCategory = {}));
//# sourceMappingURL=enums.js.map