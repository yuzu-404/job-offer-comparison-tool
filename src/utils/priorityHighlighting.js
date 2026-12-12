export function getPriorityHighlights(priorities) {
    return {
        salaryDifference: priorities.includes('Compensation'),
        bonusDifference: priorities.includes('Compensation'),
        benefits: priorities.includes('Benefits'),
        workConditions: priorities.includes('Work-life balance')
    }
}