class Benefits {
  constructor(healthInsurance = null, retirementPlan = null, paidTimeOff = 0, employerMatch = null, benefitsDetails = "") {
    this.healthInsurance = healthInsurance;
    this.retirementPlan = retirementPlan;
    this.paidTimeOff = paidTimeOff;
    this.employerMatch = retirementPlan === true ? employerMatch : null;
    this.benefitsDetails = benefitsDetails;
  }
}

export default Benefits;