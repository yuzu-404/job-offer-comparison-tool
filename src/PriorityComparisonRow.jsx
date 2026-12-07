function PriorityComparisonRow({ label, offer1, offer2, highlighted }) {
    return (
        <tr className={highlighted ? 'highlighted-priority' : ''}>
            <th scope="row">
                {label}
                {highlighted && <span> ★ Priority</span>}
            </th>

            <td>{offer1}</td>
            <td>{offer2}</td>
        </tr>
    )
}

export default PriorityComparisonRow