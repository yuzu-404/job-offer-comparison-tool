function PrioritySelection({ priorities, setPriorities }) {
    const categories = [
        {
            name: 'Compensation',
            description: 'Salary and annual bonuses'
        },
        {
            name: 'Benefits',
            description: 'Health insurance, retirement and paid time off'
        },
        {
            name: 'Work-life balance',
            description: 'Work arrangements and weekly working hours'
        }
    ]

    function togglePriority(category) {
        setPriorities(previous =>
            previous.includes(category)
                ? previous.filter(item => item !== category)
                : [...previous, category]
        )
    }

    return (
        <section className="priority-selection">
            <h2>What matters most to you?</h2>

            <p>Personalize your comparison by selecting your priorities.</p>

            <div className="priority-grid">
                {categories.map(category => (
                    <label
                        key={category.name}
                        className="priority-option"
                    >
                        <input
                            type="checkbox"
                            checked={priorities.includes(category.name)}
                            onChange={() => togglePriority(category.name)}
                        />

                        <div className="priority-content">
                            <strong>{category.name}</strong>
                            <small>{category.description}</small>
                        </div>
                    </label>
                ))}
            </div>

            <div className="priority-footer">
                <span>
                    {priorities.length} of {categories.length} priorities selected
                </span>

                <button
                    type="button"
                    onClick={() => setPriorities([])}
                >
                    Clear all
                </button>
            </div>
        </section>
    )
}

export default PrioritySelection