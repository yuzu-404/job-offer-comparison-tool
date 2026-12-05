
import { OfferComparison } from "./src/models/OfferComparison.js";
import { getFormErrors } from "./src/utils/formValidation.js";
import { getErrorMessage } from "./src/utils/errorMessages.js";

const offer1 = {
    companyName: "Microsoft",
    positionTitle: "Software Engineer",
    compensation: {
        salary: 100000,
        bonus: 10000,
        stockEquity: 25000
    },
    benefits: {
        healthInsurance: true,
        paidTimeOff: 20
    },
    workConditions: {
        workArrangement: "Remote",
        hoursPerWeek: 40
    }
};

const offer2 = {
    companyName: "Amazon",
    positionTitle: "Software Engineer",
    compensation: {
        salary: 120000,
        bonus: 5000,
        stockEquity: 40000
    },
    benefits: {
        healthInsurance: true,
        paidTimeOff: 15
    },
    workConditions: {
        workArrangement: "On-site",
        hoursPerWeek: 45
    }
};

// TEAM-24: Error messages
console.log("\n--- TEAM-24: ERROR MESSAGES ---");
console.log(getErrorMessage("salaryInvalid"));
console.log(getErrorMessage("companyNameRequired"));

// TEAM-25: Valid input
console.log("\n--- TEAM-25: VALID INPUT ---");
console.log(getFormErrors(offer1));

// TEAM-25: Invalid input
console.log("\n--- TEAM-25: INVALID INPUT ---");

const invalidOffer = {
    ...offer1,
    companyName: "",
    compensation: {
        salary: -5000,
        bonus: ""
    }
};

console.log(getFormErrors(invalidOffer));

// TEAM-29: Offer comparison
console.log("\n--- TEAM-29: COMPARISON ---");

const comparison = new OfferComparison(offer1, offer2);
console.log(comparison.compareOffers());
