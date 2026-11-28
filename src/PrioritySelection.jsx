function PrioritySelection({ priorities, setPriorities }) {
    const categories = [
        'Compensation',
        'Benefits',
        'Work-life balance',
        'Career growth'
    ]

    function togglePriority(category) {
        if (priorities.includes(category)) {
            setPriorities(priorities.filter(item => item !== category))
        } else {
            setPriorities([...priorities, category])
        }
    }

    return (
        <section className="priority-selection">
            <h2>What matters most to you?</h2>
            <p>Select the factors that are important to you.</p>

            <div className="priority-grid">
                {categories.map(category => (
                    <label key={category} className="priority-option">
                        <input
                            type="checkbox"
                            checked={priorities.includes(category)}
                            onChange={() => togglePriority(category)}
                        />
                        {category}
                    </label>
                ))}
            </div>

            <div className="priority-footer">
                <span>{priorities.length} of 4 priorities selected</span>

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