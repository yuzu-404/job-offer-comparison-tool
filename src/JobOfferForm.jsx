import { useState } from 'react'
import JobOffer from './models/JobOffer'
import Compensation from './models/Compensation'
import Benefits from './models/Benefits'
import WorkConditions from './models/WorkConditions'
import { getFormErrors } from './utils/formValidation.js'
import { OfferComparison } from './models/OfferComparison.js'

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
        city: '',
        region: '',
        compensation: {
            salary: '',
            bonus: '',
            stockEquity: '',
            signingBonus: ''
        },
        benefits: {
            healthInsurance: null,
            retirementPlan: null,
            paidTimeOff: '',
            employerMatch: null,
            benefitsDetails: ''
        },
        workConditions: {
            workArrangement: '',
            hoursPerWeek: '',
            inOfficeDays: null,
            flexibleHours: null,
            companyCulture: '',
            careerGrowth: ''
        }
    }
}

function normalizeOffer(offer) {
    const emptyOffer = createEmptyOffer()

    return {
        companyName: offer?.companyName ?? offer?.company ?? '',
        positionTitle: offer?.positionTitle ?? '',
        city: offer?.city ?? '',
        region: offer?.region ?? '',
        compensation: {
            salary: offer?.compensation?.salary ?? offer?.salary ?? '',
            bonus: offer?.compensation?.bonus ?? offer?.bonus ?? '',
            stockEquity: offer?.compensation?.stockEquity ?? '',
            signingBonus: offer?.compensation?.signingBonus ?? ''
        },
        benefits: {
            ...emptyOffer.benefits,
            ...(typeof offer?.benefits === 'object' ? offer.benefits : {}),
            employerMatch: offer?.benefits?.retirementPlan === true ? offer.benefits.employerMatch ?? null : null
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
                            [field]: value,
                            ...(section === 'workConditions' && field === 'workArrangement' && value !== 'Hybrid'
                                ? { inOfficeDays: null } : {}),
                            ...(section === 'benefits' && field === 'retirementPlan' && value !== true
                                ? { employerMatch: null } : {})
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
                    Number(offer.compensation.bonus),
                    Number(offer.compensation.stockEquity || 0),
                    Number(offer.compensation.signingBonus || 0)
                ),
                new Benefits(
                    offer.benefits.healthInsurance,
                    offer.benefits.retirementPlan,
                    Number(offer.benefits.paidTimeOff),
                    offer.benefits.employerMatch == null || offer.benefits.employerMatch === '' ? null : Number(offer.benefits.employerMatch),
                    offer.benefits.benefitsDetails.trim()
                ),
                new WorkConditions(
                    offer.workConditions.workArrangement,
                    Number(offer.workConditions.hoursPerWeek),
                    offer.workConditions.inOfficeDays == null || offer.workConditions.inOfficeDays === ''
                        ? null : Number(offer.workConditions.inOfficeDays),
                    offer.workConditions.flexibleHours,
                    offer.workConditions.companyCulture.trim(),
                    offer.workConditions.careerGrowth.trim()
                ),
                offer.city.trim(),
                offer.region.trim()
            )
        )

        try {
            localStorage.setItem('jobOffers', JSON.stringify(jobOffers))
            console.log('Saved Job Offers:', jobOffers)
            const comparison = new OfferComparison(jobOffers[0], jobOffers[1])
            const results = comparison.compareOffers()
            console.log('Comparison Results:', results)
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

            <div className="offers-grid">
                {offers.map((offer, index) => (
                    <section key={index} className="offer-card">
                        <h2>Job Offer {index + 1}</h2>


            <label htmlFor={`company-${index}`}>Company Name:</label>
            <input
                id={`company-${index}`}
                type="text"
                value={offer.companyName}
                onChange={(event) =>
                    updateOffer(index, 'companyName', event.target.value)
                }
            />

            <label htmlFor={`position-${index}`}>Position Title:</label>
            <input
                id={`position-${index}`}
                type="text"
                value={offer.positionTitle}
                onChange={(event) =>
                    updateOffer(index, 'positionTitle', event.target.value)
                }
            />

            <h3>Job Location</h3>
            {['city', 'region'].map(field => (
                <div key={field}>
                    <label htmlFor={`${field}-${index}`}>
                        {field === 'city' ? 'City' : 'State / Region'} (optional)
                    </label>
                    <input id={`${field}-${index}`} type="text"
                        value={offer[field]}
                        onChange={event => updateOffer(index, field, event.target.value)} />
                </div>
            ))}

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
                <option value="">Select work arrangement</option>
                <option value="On-site">On-site</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Remote">Remote</option>
            </select>

            {offer.workConditions.workArrangement === 'Hybrid' && (
                <>
                    <label htmlFor={`inOfficeDays-${index}`}>Required in-office days per week (optional)</label>
                    <select id={`inOfficeDays-${index}`}
                        value={offer.workConditions.inOfficeDays ?? ''}
                        onChange={event => updateNestedOffer(index, 'workConditions', 'inOfficeDays',
                            event.target.value === '' ? null : Number(event.target.value))}>
                        <option value="">Not specified</option>
                        {[0, 1, 2, 3, 4, 5, 6, 7].map(days => <option key={days} value={days}>{days}</option>)}
                    </select>
                </>
            )}
            <h3>Compensation</h3>

            <label htmlFor={`salary-${index}`}>Annual Salary ($):</label>
            <input
                id={`salary-${index}`}
                type="text"
                inputMode="numeric"
                value={formatNumber(offer.compensation.salary)}
                onChange={(event) => {
                    const value = parseCurrencyInput(event.target.value)

                    if (value !== null) {
                        updateNestedOffer(index, 'compensation', 'salary', value)
                    }
                }}
            />

            <label htmlFor={`bonus-${index}`}>Annual Bonus ($):</label>
            <input
                id={`bonus-${index}`}
                type="text"
                inputMode="numeric"
                placeholder="Enter 0 if none"
                value={formatNumber(offer.compensation.bonus)}
                onChange={(event) => {
                    const value = parseCurrencyInput(event.target.value)

                    if (value !== null) {
                        updateNestedOffer(index, 'compensation', 'bonus', value)
                    }
                }}
            />

            {['stockEquity', 'signingBonus'].map(field => (
                <div key={field}>
                    <label htmlFor={`${field}-${index}`}>
                        {field === 'stockEquity' ? 'Annual stock / equity ($, optional)' : 'One-time signing bonus ($, optional)'}
                    </label>
                    <input id={`${field}-${index}`} type="text" inputMode="numeric"
                        placeholder="0 if none" value={formatNumber(offer.compensation[field])}
                        onChange={event => {
                            const value = parseCurrencyInput(event.target.value)
                            if (value !== null) updateNestedOffer(index, 'compensation', field, value)
                        }} />
                </div>
            ))}
            <h3>Benefits</h3>
            {['healthInsurance', 'retirementPlan'].map(field => (
                <div key={field}>
                    <label htmlFor={`${field}-${index}`}>
                        {field === 'healthInsurance' ? 'Health insurance' : 'Retirement plan (e.g., 401(k))'}
                    </label>
                    <select id={`${field}-${index}`} value={offer.benefits[field] == null ? '' : String(offer.benefits[field])}
                        onChange={event => updateNestedOffer(index, 'benefits', field,
                            event.target.value === '' ? null : event.target.value === 'true')}>
                        <option value="">Not specified</option>
                        <option value="true">Yes</option>
                        <option value="false">No</option>
                    </select>
                </div>
            ))}
            {offer.benefits.retirementPlan === true && (
                <>
                    <label htmlFor={`employerMatch-${index}`}>Employer match (% of salary, optional)</label>
                    <input id={`employerMatch-${index}`} type="number" min="0" max="100" step="any"
                        value={offer.benefits.employerMatch ?? ''}
                        onChange={event => updateNestedOffer(index, 'benefits', 'employerMatch', event.target.value)} />
                </>
            )}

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


            <label htmlFor={`benefitsDetails-${index}`}>Additional benefits (optional)</label>
            <textarea id={`benefitsDetails-${index}`} value={offer.benefits.benefitsDetails}
                onChange={event => updateNestedOffer(index, 'benefits', 'benefitsDetails', event.target.value)} />

            <h3>Work Conditions</h3>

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


            <label htmlFor={`flexibleHours-${index}`}>Flexible working hours (optional)</label>
            <select id={`flexibleHours-${index}`}
                value={offer.workConditions.flexibleHours == null ? '' : String(offer.workConditions.flexibleHours)}
                onChange={event => updateNestedOffer(index, 'workConditions', 'flexibleHours',
                    event.target.value === '' ? null : event.target.value === 'true')}>
                <option value="">Not specified</option>
                <option value="true">Yes</option>
                <option value="false">No</option>
            </select>
            {['companyCulture', 'careerGrowth'].map(field => (
                <div key={field}>
                    <label htmlFor={`${field}-${index}`}>
                        {field === 'companyCulture' ? 'Company culture' : 'Career growth opportunities'} (optional)
                    </label>
                    <textarea id={`${field}-${index}`} value={offer.workConditions[field]}
                        onChange={event => updateNestedOffer(index, 'workConditions', field, event.target.value)} />
                </div>
            ))}

                </section>
            ))}
        </div>

        <button
            type="button"
            onClick={saveOffers}
        >
            Save Offers
        </button>
    </div>
    )
}

export default JobOfferForm





        