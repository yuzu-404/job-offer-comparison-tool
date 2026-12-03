export function validateJobOffer(offer) {
  const errors = [];

  const isBlank = (value) =>
    value === null ||
    value === undefined ||
    (typeof value === "string" && value.trim() === "");

  if (!offer) {
    errors.push("Job offer is required.");
    return errors;
  }

  if (!offer.compensation) {
    errors.push("Compensation information is required.");
  } else {
    const salary = Number(offer.compensation.salary);
    const bonus = Number(offer.compensation.bonus);

    if (
      isBlank(offer.compensation.salary) ||
      !Number.isFinite(salary) ||
      salary < 0
    ) {
      errors.push("Salary must be a valid non-negative number.");
    }

    if (
      isBlank(offer.compensation.bonus) ||
      !Number.isFinite(bonus) ||
      bonus < 0
    ) {
      errors.push("Bonus must be a valid non-negative number.");
    }
  }

  if (offer.compensation) {
    for (const [field, label] of [["stockEquity", "Stock equity"], ["signingBonus", "Signing bonus"]]) {
      const value = offer.compensation[field];
      if (!isBlank(value) && (!Number.isSafeInteger(Number(value)) || Number(value) < 0)) {
        errors.push(`${label} must be a valid non-negative whole dollar amount.`);
      }
    }
  }

  if (!offer.benefits) {
    errors.push("Benefits information is required.");
  } else {
    const paidTimeOff = Number(offer.benefits.paidTimeOff);
    for (const field of ["healthInsurance", "retirementPlan"]) {
      if (offer.benefits[field] != null && typeof offer.benefits[field] !== "boolean") {
        errors.push(`Select a valid ${field === "healthInsurance" ? "health insurance" : "retirement plan"} option.`);
      }
    }
    const match = offer.benefits.employerMatch;
    if (offer.benefits.retirementPlan === true && !isBlank(match) &&
        (!Number.isFinite(Number(match)) || Number(match) < 0 || Number(match) > 100)) {
      errors.push("Employer match must be between 0 and 100 percent.");
    }

    if (
      isBlank(offer.benefits.paidTimeOff) ||
      !Number.isSafeInteger(paidTimeOff) ||
      paidTimeOff < 0
    ) {
      errors.push("Paid time off must be a whole number (0 or higher).");
    }
  }

  if (!offer.workConditions) {
    errors.push("Work conditions information is required.");
  } else {
    const hours = Number(offer.workConditions.hoursPerWeek);

    const { workArrangement, inOfficeDays, flexibleHours } = offer.workConditions;
    if (!isBlank(workArrangement) && !["Remote", "Hybrid", "On-site"].includes(workArrangement)) {
      errors.push("Select a valid work arrangement.");
    }
    if (workArrangement === "Hybrid" && !isBlank(inOfficeDays) &&
        (!Number.isInteger(Number(inOfficeDays)) || Number(inOfficeDays) < 0 || Number(inOfficeDays) > 7)) {
      errors.push("In-office days must be a whole number from 0 to 7.");
    }
    if (flexibleHours != null && typeof flexibleHours !== "boolean") {
      errors.push("Select a valid flexible hours option.");
    }
    if (isBlank(offer.workConditions.workArrangement)) {
      errors.push("Work arrangement is required.");
    }

    if (
      isBlank(offer.workConditions.hoursPerWeek) ||
      !Number.isFinite(hours) ||
      hours <= 0
    ) {
      errors.push("Hours per week must be greater than 0.");
    }
  }

  return errors;
}