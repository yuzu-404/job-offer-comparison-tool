class WorkConditions {
  constructor(workArrangement = "", hoursPerWeek = 40, inOfficeDays = null, flexibleHours = null, companyCulture = "", careerGrowth = "") {
    this.workArrangement = workArrangement;
    this.hoursPerWeek = hoursPerWeek;
    this.inOfficeDays = workArrangement === "Hybrid" ? inOfficeDays : null;
    this.flexibleHours = flexibleHours;
    this.companyCulture = companyCulture;
    this.careerGrowth = careerGrowth;
  }
}

export default WorkConditions;
