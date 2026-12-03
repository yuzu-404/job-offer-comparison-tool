
import Compensation from "./Compensation.js";
import Benefits from "./Benefits.js";
import WorkConditions from "./WorkConditions.js";

class JobOffer {
    constructor(
        companyName = "",
        positionTitle = "",
        compensation = new Compensation(),
        benefits = new Benefits(),
        workConditions = new WorkConditions(),
        city = "",
        region = ""
    ) {
        this.city = city;
        this.region = region;
        this.companyName = companyName;
        this.positionTitle = positionTitle;
        this.compensation = compensation;
        this.benefits = benefits;
        this.workConditions = workConditions;
    }

    getTotalCompensation() {
        return Number(this.compensation.salary) +
               Number(this.compensation.bonus);
    }
}

export default JobOffer;
