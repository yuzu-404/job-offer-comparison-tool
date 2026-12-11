import PriorityComparisonRow from "./PriorityComparisonRow";
import { getPriorityHighlights } from "./utils/priorityHighlighting.js";

function formatMoney(value) {
  return Number(value ?? 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  });
}

function yesNo(value) {
  return value == null ? "Not specified" : value ? "Yes" : "No";
}

function ComparisonResults({ offers, results, priorities = [] }) {
  if (!offers || !results) {
    return null;
  }

  const [offer1, offer2] = offers;
  const compensation = results.compensation;
  const highlights = getPriorityHighlights(priorities);
  const textValue = (value) => value == null || value === "" ? "Not specified" : value;
  const location = (offer) => [offer.city, offer.region].filter(Boolean).join(", ") || "Not specified";

  const moneyBadge = (value, otherValue) => {
    const difference = Number(value ?? 0) - Number(otherValue ?? 0);
    return difference > 0 ? `+${formatMoney(difference)}` : null;
  };

  const ptoBadge = (value, otherValue) => {
    const difference = Number(value ?? 0) - Number(otherValue ?? 0);
    return difference > 0 ? `+${difference} days` : null;
  };

  const benefitBadge = (hasBenefit, otherHasBenefit) => {
    return hasBenefit === true && otherHasBenefit === false ? "Included" : null;
  };

  const overviewRows = [
    {
      label: "Position",
      value1: offer1.positionTitle,
      value2: offer2.positionTitle
    },
    {
      label: "Location",
      value1: location(offer1),
      value2: location(offer2)
    }
  ];

  const compensationRows = [
    {
      label: "Annual salary",
      value1: formatMoney(compensation.offer1.salary),
      value2: formatMoney(compensation.offer2.salary),
      badge1: moneyBadge(compensation.offer1.salary, compensation.offer2.salary),
      badge2: moneyBadge(compensation.offer2.salary, compensation.offer1.salary)
    },
    {
      label: "Annual bonus",
      value1: formatMoney(compensation.offer1.bonus),
      value2: formatMoney(compensation.offer2.bonus),
      badge1: moneyBadge(compensation.offer1.bonus, compensation.offer2.bonus),
      badge2: moneyBadge(compensation.offer2.bonus, compensation.offer1.bonus)
    },
    {
      label: "Annual stock / equity",
      value1: formatMoney(compensation.offer1.stockEquity),
      value2: formatMoney(compensation.offer2.stockEquity),
      badge1: moneyBadge(
        compensation.offer1.stockEquity,
        compensation.offer2.stockEquity
      ),
      badge2: moneyBadge(
        compensation.offer2.stockEquity,
        compensation.offer1.stockEquity
      )
    },
    {
      label: "Annual total compensation",
      value1: formatMoney(compensation.offer1.total),
      value2: formatMoney(compensation.offer2.total),
      badge1: moneyBadge(compensation.offer1.total, compensation.offer2.total),
      badge2: moneyBadge(compensation.offer2.total, compensation.offer1.total)
    },
    {
      label: "Signing bonus (one-time)",
      value1: formatMoney(compensation.offer1.signingBonus),
      value2: formatMoney(compensation.offer2.signingBonus),
      badge1: moneyBadge(compensation.offer1.signingBonus, compensation.offer2.signingBonus),
      badge2: moneyBadge(compensation.offer2.signingBonus, compensation.offer1.signingBonus)
    },
    {
      label: "First-year total compensation",
      value1: formatMoney(compensation.offer1.firstYearTotal),
      value2: formatMoney(compensation.offer2.firstYearTotal),
      badge1: moneyBadge(compensation.offer1.firstYearTotal, compensation.offer2.firstYearTotal),
      badge2: moneyBadge(compensation.offer2.firstYearTotal, compensation.offer1.firstYearTotal)
    }
  ];

  const benefitRows = [
    {
      label: "Health insurance",
      value1: yesNo(offer1.benefits.healthInsurance),
      value2: yesNo(offer2.benefits.healthInsurance),
      badge1: benefitBadge(
        offer1.benefits.healthInsurance,
        offer2.benefits.healthInsurance
      ),
      badge2: benefitBadge(
        offer2.benefits.healthInsurance,
        offer1.benefits.healthInsurance
      )
    },
    {
      label: "Retirement plan",
      value1: yesNo(offer1.benefits.retirementPlan),
      value2: yesNo(offer2.benefits.retirementPlan),
      badge1: benefitBadge(
        offer1.benefits.retirementPlan,
        offer2.benefits.retirementPlan
      ),
      badge2: benefitBadge(
        offer2.benefits.retirementPlan,
        offer1.benefits.retirementPlan
      )
    },
    {
      label: "Paid time off",
      value1: `${offer1.benefits.paidTimeOff} days`,
      value2: `${offer2.benefits.paidTimeOff} days`,
      badge1: ptoBadge(offer1.benefits.paidTimeOff, offer2.benefits.paidTimeOff),
      badge2: ptoBadge(offer2.benefits.paidTimeOff, offer1.benefits.paidTimeOff)
    },
    {
      label: "Employer match",
      value1: offer1.benefits.employerMatch == null ? "Not specified" : `${offer1.benefits.employerMatch}%`,
      value2: offer2.benefits.employerMatch == null ? "Not specified" : `${offer2.benefits.employerMatch}%`
    },
    {
      label: "Additional benefits",
      value1: textValue(offer1.benefits.benefitsDetails),
      value2: textValue(offer2.benefits.benefitsDetails)
    }
  ];

  const workConditionRows = [
    {
      label: "Work arrangement",
      value1: offer1.workConditions.workArrangement,
      value2: offer2.workConditions.workArrangement
    },
    {
      label: "Hours per week",
      value1: offer1.workConditions.hoursPerWeek,
      value2: offer2.workConditions.hoursPerWeek
    },
    {
      label: "In-office days per week",
      value1: offer1.workConditions.workArrangement === "Hybrid" ? textValue(offer1.workConditions.inOfficeDays) : "Not applicable",
      value2: offer2.workConditions.workArrangement === "Hybrid" ? textValue(offer2.workConditions.inOfficeDays) : "Not applicable"
    },
    {
      label: "Flexible hours",
      value1: yesNo(offer1.workConditions.flexibleHours),
      value2: yesNo(offer2.workConditions.flexibleHours)
    },
    {
      label: "Company culture",
      value1: textValue(offer1.workConditions.companyCulture),
      value2: textValue(offer2.workConditions.companyCulture)
    },
    {
      label: "Career growth",
      value1: textValue(offer1.workConditions.careerGrowth),
      value2: textValue(offer2.workConditions.careerGrowth)
    }
   ];
  const renderOfferRows = (rows, highlighted = false) =>
    rows.map((row) => (
      <PriorityComparisonRow
        key={row.label}
        label={row.label}
        offer1={row.value1}
        offer2={row.value2}
        badge1={row.badge1}
        badge2={row.badge2}
        highlighted={highlighted}
      />
    ));

  return (
    <section className="comparison-results">
      <h2>Comparison Results</h2>
      <p>Highlighted rows reflect your selected priorities, not an overall winning offer.</p>

      <table className="comparison-table">
        <thead>
          <tr>
            <th>Category</th>
            <th>{offer1.companyName || "Offer 1"}</th>
            <th>{offer2.companyName || "Offer 2"}</th>
          </tr>
        </thead>
        <tbody>{renderOfferRows(overviewRows)}</tbody>
      </table>

      <table className="comparison-table">
        <thead>
          <tr className="comparison-table-title">
            <th colSpan="3">Compensation</th>
          </tr>
        </thead>
        <tbody>{renderOfferRows(compensationRows, highlights.salaryDifference || highlights.bonusDifference)}</tbody>
      </table>

      <table className="comparison-table">
        <thead>
          <tr className="comparison-table-title">
            <th colSpan="3">Benefits</th>
          </tr>
        </thead>
        <tbody>{renderOfferRows(benefitRows, highlights.benefits)}</tbody>
      </table>

      <table className="comparison-table">
        <thead>
          <tr className="comparison-table-title">
            <th colSpan="3">Work Conditions</th>
          </tr>
        </thead>
        <tbody>{renderOfferRows(workConditionRows, highlights.workConditions)}</tbody>
      </table>
    </section>
  );
}

export default ComparisonResults;