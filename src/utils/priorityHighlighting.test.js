import assert from 'node:assert/strict'
import { getPriorityHighlights } from './priorityHighlighting.js'

// Test 1: No priorities selected
assert.deepEqual(getPriorityHighlights([]), {
    salaryDifference: false,
    bonusDifference: false,
    benefits: false,
    workConditions: false
})

// Test 2: Multiple priorities selected
assert.deepEqual(
    getPriorityHighlights(['Compensation', 'Benefits']),
    {
        salaryDifference: true,
        bonusDifference: true,
        benefits: true,
        workConditions: false
    }
)

// Test 3: Change selected priorities
assert.deepEqual(
    getPriorityHighlights(['Work-life balance']),
    {
        salaryDifference: false,
        bonusDifference: false,
        benefits: false,
        workConditions: true
    }
)

console.log('All priority highlighting tests passed!')