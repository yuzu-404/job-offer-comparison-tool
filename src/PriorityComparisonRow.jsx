function PriorityComparisonRow({ label, offer1, offer2, highlighted, badge1, badge2 }) {
    return (
        <tr className={highlighted ? 'highlighted-priority' : ''}>
            <th scope="row">
                {label}
                {highlighted && <span className="priority-marker"> ★ Priority</span>}
            </th>

            <td className={badge1 ? 'comparison-winner' : ''}>
                {offer1}
                {badge1 && <span className="comparison-badge">{badge1}</span>}
            </td>
            <td className={badge2 ? 'comparison-winner' : ''}>
                {offer2}
                {badge2 && <span className="comparison-badge">{badge2}</span>}
            </td>
        </tr>
    )
}

export default PriorityComparisonRow