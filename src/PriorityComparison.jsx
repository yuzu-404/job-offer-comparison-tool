import PriorityComparisonRow from './PriorityComparisonRow'
import { getPriorityHighlights } from './utils/priorityHighlighting.js'

function PriorityComparison({ offers, priorities }) {
    const [a, b] = offers
    const h = getPriorityHighlights(priorities)

    const money = value => '$' + Number(value).toLocaleString('en-US')
    const yesNo = value => value ? 'Yes' : 'No'

    const rows = [
        ['Annual Salary', money(a.compensation.salary), money(b.compensation.salary), h.salaryDifference],
        ['Annual Bonus', money(a.compensation.bonus), money(b.compensation.bonus), h.bonusDifference],
        ['Health Insurance', yesNo(a.benefits.healthInsurance), yesNo(b.benefits.healthInsurance), h.benefits],
        ['Retirement Plan', yesNo(a.benefits.retirementPlan), yesNo(b.benefits.retirementPlan), h.benefits],
        ['Paid Time Off', a.benefits.paidTimeOff + ' days', b.benefits.paidTimeOff + ' days', h.benefits],
        ['Work Arrangement', a.workConditions.workArrangement, b.workConditions.workArrangement, h.workConditions],
        ['Weekly Hours', a.workConditions.hoursPerWeek, b.workConditions.hoursPerWeek, h.workConditions]
    ]

    return (
        <section className="priority-comparison">
            <h2>Personalized Offer Comparison</h2>
            <p>Highlighted categories reflect your selected priorities.</p>

            <table className="priority-comparison-table">
                <thead>
                    <tr>
                        <th>Category</th>
                        <th>{a.companyName}</th>
                        <th>{b.companyName}</th>
                    </tr>
                </thead>

                <tbody>
                    {rows.map(([label, first, second, highlighted]) => (
                        <PriorityComparisonRow
                            key={label}
                            label={label}
                            offer1={first}
                            offer2={second}
                            highlighted={highlighted}
                        />
                    ))}
                </tbody>
            </table>

            <p>Your priorities are highlighted without recommending a winning offer.</p>
        </section>
    )
}

export default PriorityComparison