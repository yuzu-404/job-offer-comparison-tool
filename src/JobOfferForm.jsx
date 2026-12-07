import { useState } from 'react'
import JobOffer from './models/JobOffer'
import Compensation from './models/Compensation'
import Benefits from './models/Benefits'
import WorkConditions from './models/WorkConditions'
import { getFormErrors } from './utils/formValidation.js'
import { OfferComparison } from './models/OfferComparison.js'
import PrioritySelection from './PrioritySelection'
import PriorityComparison from './PriorityComparison'

function formatNumber(value) {
    const digits = String(value ?? '')

    if (!digits) return ''

    return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

function parseCurrencyInput(value) {
    const digits = value.replace(/,/g, '')

    if (!/^\d*$/.test(digits)) {
        return null
    }

    return digits
}

function createEmptyOffer() {
    return {
        companyName: '',
        positionTitle: '',
        compensation: {
            salary: '',
            bonus: ''
        },
        benefits: {
            healthInsurance: false,
            retirementPlan: false,
            paidTimeOff: ''
        },
        workConditions: {
            workArrangement: '',
            hoursPerWeek: ''
        }
    }
}

function normalizeOffer(offer) {
    const emptyOffer = createEmptyOffer()

    return {
        companyName: offer?.companyName ?? offer?.company ?? '',
        positionTitle: offer?.positionTitle ?? '',
        compensation: {
            salary: offer?.compensation?.salary ?? offer?.salary ?? '',
            bonus: offer?.compensation?.bonus ?? offer?.bonus ?? ''
        },
        benefits: {
            ...emptyOffer.benefits,
            ...(typeof offer?.benefits === 'object' ? offer.benefits : {})
        },
        workConditions: {
            ...emptyOffer.workConditions,
            ...(typeof offer?.workConditions === 'object'
                ? offer.workConditions
                : {})
        }
    }
}

function JobOfferForm() {
    const [priorities, setPriorities] = useState([])
    const [comparedOffers, setComparedOffers] = useState(null)

    const [offers, setOffers] = useState(() => {
        try {
            const savedOffers = JSON.parse(
                localStorage.getItem('jobOffers')
            )

            if (Array.isArray(savedOffers) && savedOffers.length === 2) {
                return savedOffers.map(normalizeOffer)
            }
        } catch (error) {
            console.warn('Unable to load saved offers:', error)
        }

        return [createEmptyOffer(), createEmptyOffer()]
    })

    function updateOffer(index, field, value) {
        setOffers(previousOffers =>
            previousOffers.map((offer, i) =>
                i === index
                    ? { ...offer, [field]: value }
                    : offer
            )
        )
    }

    function updateNestedOffer(index, section, field, value) {
        setOffers(previousOffers =>
            previousOffers.map((offer, i) =>
                i === index
                    ? {
                        ...offer,
                        [section]: {
                            ...offer[section],
                            [field]: value
                        }
                    }
                    : offer
            )
        )
    }

    function saveOffers() {
        const errors = []

        offers.forEach((offer, index) => {
            const offerErrors = getFormErrors(offer)

            offerErrors.forEach(error => {
                errors.push(`Job Offer ${index + 1}: ${error}`)
            })
        })

        if (errors.length > 0) {
            alert(errors.join('\n'))
            return
        }

        const jobOffers = offers.map(offer =>
            new JobOffer(
                offer.companyName.trim(),
                offer.positionTitle.trim(),
                new Compensation(
                    Number(offer.compensation.salary),
                    Number(offer.compensation.bonus)
                ),
                new Benefits(
                    offer.benefits.healthInsurance,
                    offer.benefits.retirementPlan,
                    Number(offer.benefits.paidTimeOff)
                ),
                new WorkConditions(
                    offer.workConditions.workArrangement,
                    Number(offer.workConditions.hoursPerWeek)
                )
            )
        )

        try {
            localStorage.setItem('jobOffers', JSON.stringify(jobOffers))

            console.log('Saved Job Offers:', jobOffers)

            const comparison = new OfferComparison(
                jobOffers[0],
                jobOffers[1]
            )

            const results = comparison.compareOffers()

            console.log('Comparison Results:', results)

            setComparedOffers(jobOffers)

            alert('Job offers saved successfully!')
        } catch (error) {
            console.error('Unable to save job offers:', error)
            alert('Unable to save job offers. Please try again.')
        }
    }

    return (
        <div className="job-offer-page">
            <h1>Job Offer Evaluation Tool</h1>

            <p>Enter the details of two job offers to compare them.</p>

            <PrioritySelection
                priorities={priorities}
                setPriorities={setPriorities}
            />

            <div className="offers-grid">
                {offers.map((offer, index) => (
                    <section key={index} className="offer-card">

                        <h2>Job Offer {index + 1}</h2>

                        <label htmlFor={`company-${index}`}>
                            Company Name:
                        </label>

                        <input
                            id={`company-${index}`}
                            type="text"
                            value={offer.companyName}
                            onChange={(event) =>
                                updateOffer(
                                    index,
                                    'companyName',
                                    event.target.value
                                )
                            }
                        />

                        <label htmlFor={`position-${index}`}>
                            Position Title:
                        </label>

                        <input
                            id={`position-${index}`}
                            type="text"
                            value={offer.positionTitle}
                            onChange={(event) =>
                                updateOffer(
                                    index,
                                    'positionTitle',
                                    event.target.value
                                )
                            }
                        />

                        <label htmlFor={`salary-${index}`}>
                            Annual Salary ($):
                        </label>

                        <input
                            id={`salary-${index}`}
                            type="text"
                            inputMode="numeric"
                            value={formatNumber(offer.compensation.salary)}
                            onChange={(event) => {
                                const value = parseCurrencyInput(
                                    event.target.value
                                )

                                if (value !== null) {
                                    updateNestedOffer(
                                        index,
                                        'compensation',
                                        'salary',
                                        value
                                    )
                                }
                            }}
                        />

                        <label htmlFor={`bonus-${index}`}>
                            Annual Bonus ($):
                        </label>

                        <input
                            id={`bonus-${index}`}
                            type="text"
                            inputMode="numeric"
                            placeholder="Enter 0 if none"
                            value={formatNumber(offer.compensation.bonus)}
                            onChange={(event) => {
                                const value = parseCurrencyInput(
                                    event.target.value
                                )

                                if (value !== null) {
                                    updateNestedOffer(
                                        index,
                                        'compensation',
                                        'bonus',
                                        value
                                    )
                                }
                            }}
                        />

                        <h3>Benefits</h3>

                        <label htmlFor={`healthInsurance-${index}`}>
                            <input
                                id={`healthInsurance-${index}`}
                                type="checkbox"
                                checked={offer.benefits.healthInsurance}
                                onChange={(event) =>
                                    updateNestedOffer(
                                        index,
                                        'benefits',
                                        'healthInsurance',
                                        event.target.checked
                                    )
                                }
                            />
                            Health Insurance
                        </label>

                        <label htmlFor={`retirementPlan-${index}`}>
                            <input
                                id={`retirementPlan-${index}`}
                                type="checkbox"
                                checked={offer.benefits.retirementPlan}
                                onChange={(event) =>
                                    updateNestedOffer(
                                        index,
                                        'benefits',
                                        'retirementPlan',
                                        event.target.checked
                                    )
                                }
                            />
                            Retirement Plan (e.g., 401(k))
                        </label>

                        <label htmlFor={`paidTimeOff-${index}`}>
                            Annual Paid Time Off (Days):
                        </label>

                        <input
                            id={`paidTimeOff-${index}`}
                            type="number"
                            min="0"
                            step="1"
                            placeholder="Enter 0 if none"
                            value={offer.benefits.paidTimeOff}
                            onChange={(event) =>
                                updateNestedOffer(
                                    index,
                                    'benefits',
                                    'paidTimeOff',
                                    event.target.value
                                )
                            }
                        />

                        <h3>Work Conditions</h3>

                        <label htmlFor={`workArrangement-${index}`}>
                            Work Arrangement:
                        </label>

                        <select
                            id={`workArrangement-${index}`}
                            value={offer.workConditions.workArrangement}
                            onChange={(event) =>
                                updateNestedOffer(
                                    index,
                                    'workConditions',
                                    'workArrangement',
                                    event.target.value
                                )
                            }
                        >
                            <option value="">
                                Select work arrangement
                            </option>
                            <option value="On-site">On-site</option>
                            <option value="Hybrid">Hybrid</option>
                            <option value="Remote">Remote</option>
                        </select>

                        <label htmlFor={`hoursPerWeek-${index}`}>
                            Expected Weekly Working Hours:
                        </label>

                        <input
                            id={`hoursPerWeek-${index}`}
                            type="number"
                            min="1"
                            max="168"
                            step="1"
                            placeholder="e.g., 40"
                            value={offer.workConditions.hoursPerWeek}
                            onChange={(event) =>
                                updateNestedOffer(
                                    index,
                                    'workConditions',
                                    'hoursPerWeek',
                                    event.target.value
                                )
                            }
                        />

                    </section>
                ))}
            </div>

            <button
                type="button"
                onClick={saveOffers}
            >
                Save Offers
            </button>

            {comparedOffers && (
                <PriorityComparison
                    offers={comparedOffers}
                    priorities={priorities}
                />
            )}
        </div>
    )
}

export default JobOfferForm
