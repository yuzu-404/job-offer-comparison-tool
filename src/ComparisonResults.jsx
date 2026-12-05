function formatMoney(value) {
  return Number(value ?? 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  });
}

function yesNo(value) {
  return value ? "Yes" : "No";
}

function ComparisonResults({ offers, results }) {
  if (!offers || !results) {
    return null;
  }

  const [offer1, offer2] = offers;
  const compensation = results.compensation;

  const moneyBadge = (value, otherValue) => {
    const difference = Number(value ?? 0) - Number(otherValue ?? 0);
    return difference > 0 ? `+${formatMoney(difference)}` : null;
  };

  const ptoBadge = (value, otherValue) => {
    const difference = Number(value ?? 0) - Number(otherValue ?? 0);
    return difference > 0 ? `+${difference} days` : null;
  };

  const benefitBadge = (hasBenefit, otherHasBenefit) => {
    return hasBenefit && !otherHasBenefit ? "Included" : null;
  };

  const overviewRows = [
    {
      label: "Position",
      value1: offer1.positionTitle,
      value2: offer2.positionTitle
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
      label: "Total compensation",
      value1: formatMoney(compensation.offer1.total),
      value2: formatMoney(compensation.offer2.total),
      badge1: moneyBadge(compensation.offer1.total, compensation.offer2.total),
      badge2: moneyBadge(compensation.offer2.total, compensation.offer1.total)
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
    }
  ];

  const differenceRows = [
    {
      label: "Salary difference",
      value: formatMoney(results.salaryDifference)
    },
    {
      label: "Bonus difference",
      value: formatMoney(results.bonusDifference)
    },
    {
      label: "Stock / equity difference",
      value: formatMoney(results.stockEquityDifference)
    }
  ];

  const renderOfferRows = (rows) =>
    rows.map((row) => (
      <tr key={row.label}>
        <th scope="row">{row.label}</th>

        <td className={row.badge1 ? "comparison-winner" : ""}>
          {row.value1}
          {row.badge1 && (
            <span className="comparison-badge">{row.badge1}</span>
          )}
        </td>

        <td className={row.badge2 ? "comparison-winner" : ""}>
          {row.value2}
          {row.badge2 && (
            <span className="comparison-badge">{row.badge2}</span>
          )}
        </td>
      </tr>
    ));

  return (
    <section className="comparison-results">
      <h2>Comparison Results</h2>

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
        <tbody>{renderOfferRows(compensationRows)}</tbody>
      </table>

      <table className="comparison-table">
        <thead>
          <tr className="comparison-table-title">
            <th colSpan="3">Benefits</th>
          </tr>
        </thead>
        <tbody>{renderOfferRows(benefitRows)}</tbody>
      </table>

      <table className="comparison-table">
        <thead>
          <tr className="comparison-table-title">
            <th colSpan="3">Work Conditions</th>
          </tr>
        </thead>
        <tbody>{renderOfferRows(workConditionRows)}</tbody>
      </table>

      <table className="comparison-table comparison-difference-table">
        <thead>
          <tr className="comparison-table-title">
            <th colSpan="2">Difference Summary</th>
          </tr>
        </thead>
        <tbody>
          {differenceRows.map((row) => (
            <tr className="comparison-difference" key={row.label}>
              <th scope="row">{row.label}</th>
              <td>{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default ComparisonResults;