"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.journeyService = exports.JourneyService = void 0;
const uuid_1 = require("uuid");
const in_memory_store_1 = require("../store/in-memory.store");
const enums_1 = require("../models/enums");
class JourneyService {
    getAllJourneys() {
        return in_memory_store_1.store.getAllJourneys();
    }
    getJourneyById(id) {
        return in_memory_store_1.store.getJourneyById(id);
    }
    createJourney(dto) {
        const now = new Date().toISOString();
        const journey = {
            id: (0, uuid_1.v4)(),
            name: dto.name,
            domain: dto.domain,
            status: enums_1.JourneyStatus.Draft,
            description: dto.description,
            createdAt: now,
            updatedAt: now
        };
        return in_memory_store_1.store.createJourney(journey);
    }
    updateJourney(id, dto) {
        const journey = in_memory_store_1.store.getJourneyById(id);
        if (!journey)
            return undefined;
        return in_memory_store_1.store.updateJourney(id, dto);
    }
    deleteJourney(id) {
        return in_memory_store_1.store.deleteJourney(id);
    }
}
exports.JourneyService = JourneyService;
exports.journeyService = new JourneyService();
//# sourceMappingURL=journey.service.js.map