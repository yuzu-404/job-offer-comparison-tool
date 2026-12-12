import { useState } from 'react'
import JobOffer from './models/JobOffer'
import Compensation from './models/Compensation'
import Benefits from './models/Benefits'
import WorkConditions from './models/WorkConditions'
import { getFormErrors } from './utils/formValidation.js'
import { OfferComparison } from './models/OfferComparison.js'
import ComparisonResults from './ComparisonResults'
import PrioritySelection from './PrioritySelection'
import { getCompanyTicker, searchCompanies } from './utils/companyTicker.js';

function OfferIcon({ name }) {
    const paths = {
        building: <><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M10 21v-3h4v3"/></>,
        briefcase: <><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12l9 3 9-3M10 14h4"/></>,
        location: <><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
        wallet: <><rect x="3" y="5" width="18" height="15" rx="2"/><path d="M21 10h-6a3 3 0 0 0 0 6h6M16 13h.01"/></>,
        heart: <path d="M12 21 4 13C-2 6 7 0 12 7c5-7 14-1 8 6Z"/>,
        growth: <><path d="M3 21h18M5 17v-5h4v5M10 17V8h4v9M15 17V3h4v14"/></>,
        load: <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>,
        reset: <path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>,
        check: <path d="m5 12 4 4L19 6"/>,
        chevron: <path d="m6 9 6 6 6-6"/>
    }
    return <svg className="offer-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[name]}</svg>
}

function CareerAccent() {
    return <svg className="offer-botanical" viewBox="0 0 420 200" aria-hidden="true" focusable="false">
        <path d="M0 190Q70 85 170 115T420 30V200H0Z" fill="#FDE7BF"/>
        <circle cx="310" cy="76" r="70" fill="#FFEBCB"/>
        <g fill="#D97706"><path d="M26 155Q4 120 12 93Q45 114 26 155M38 143Q43 105 78 95Q75 130 38 143M24 120Q0 91 8 66Q36 83 24 120M40 105Q36 65 64 45Q79 83 40 105"/></g>
        <path d="M15 184Q45 120 45 65" fill="none" stroke="#92400E" strokeWidth="2"/>
        <g fill="#D97706"><rect x="320" y="132" width="20" height="40" rx="4"/><rect x="349" y="106" width="20" height="66" rx="4"/><rect x="378" y="76" width="20" height="96" rx="4"/></g>
        <path d="M300 104Q350 79 396 29m-23 4 23-4-5 23" fill="none" stroke="#B45309" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="89" y="60" width="172" height="116" rx="16" fill="#92400E"/><path d="M139 60V44Q139 31 153 31H196Q210 31 210 44V60" fill="none" stroke="#92400E" strokeWidth="10"/>
        <path d="M89 77Q89 60 106 60H244Q261 60 261 77V109L175 130 89 109Z" fill="#C66A0A"/><rect x="162" y="109" width="26" height="26" rx="5" fill="#FBBF24"/><rect x="170" y="116" width="10" height="12" rx="2" fill="#92400E"/>
        <g transform="translate(239 77) rotate(-12)"><rect width="64" height="100" rx="5" fill="#FFFDF8" stroke="#D9A45D"/><path d="M12 20H50M12 33H50M12 46H43" stroke="#D9A45D" strokeWidth="4" strokeLinecap="round"/><circle cx="42" cy="76" r="12" fill="#FDE7BF"/><path d="m35 76 5 5 9-11" fill="none" stroke="#B45309" strokeWidth="3"/></g>
        <g transform="translate(287 91) rotate(12)"><rect width="57" height="91" rx="5" fill="#FFFFFF" stroke="#D9A45D"/><path d="M10 20H46M10 32H46M10 44H39" stroke="#D9A45D" strokeWidth="3" strokeLinecap="round"/></g>
    </svg>
}

function CompanyMark({ name }) {
    const ticker = getCompanyTicker(name)

    return (
        <span
            className="company-mark"
            title={ticker ? `Reference ticker: ${ticker} (company or parent)` : undefined}
            aria-hidden={ticker ? undefined : true}
        >
            {ticker || <OfferIcon name="building" />}
        </span>
    )
}

function CompanyNameInput({ value, onChange, inputProps }) {
    const [open, setOpen] = useState(false)
    const [active, setActive] = useState(-1)
    const suggestions = open ? searchCompanies(value) : []
    const listId = `${inputProps.id}-suggestions`
    const visible = open && suggestions.length > 0
    function choose(item) {
        onChange(item.name)
        setOpen(false)
        setActive(-1)
    }
    return <div className="company-autocomplete">
        <input {...inputProps} type="text" role="combobox" autoComplete="off"
            aria-autocomplete="list" aria-expanded={visible}
            aria-controls={visible ? listId : undefined}
            aria-activedescendant={visible && active >= 0 ? `${listId}-${active}` : undefined}
            value={value ?? ''}
            onFocus={() => { setOpen(true); setActive(-1) }}
            onBlur={() => { setOpen(false); setActive(-1) }}
            onChange={e => { onChange(e.target.value); setOpen(true); setActive(-1) }}
            onKeyDown={e => {
                if (e.key === 'Escape') { setOpen(false); setActive(-1); return }
                if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                    e.preventDefault()
                    if (!visible) { setOpen(true); setActive(-1); return }
                    setActive(i => e.key === 'ArrowDown' ? (i + 1) % suggestions.length : (i <= 0 ? suggestions.length - 1 : i - 1))
                } else if (e.key === 'Enter' && visible && active >= 0) {
                    e.preventDefault(); choose(suggestions[active])
                }
            }}/>
        {visible && <ul className="company-suggestions" id={listId} role="listbox" aria-label="Matching companies">
            {suggestions.map((item, i) => <li key={item.ticker} id={`${listId}-${i}`} role="option" aria-selected={active === i}
                onMouseDown={e => e.preventDefault()} onClick={() => choose(item)}>
                <span>{item.name}</span><strong>{item.ticker}</strong>
            </li>)}
        </ul>}
    </div>
}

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
    const [priorities, setPriorities] = useState([])
    const [comparedOffers, setComparedOffers] = useState(null)
    const [comparisonResults, setComparisonResults] = useState(null)
    const [submitted, setSubmitted] = useState(false)
    const [collapsed, setCollapsed] = useState({})
    const [notice, setNotice] = useState('')
    const [saveState, setSaveState] = useState('idle')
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
        setComparedOffers(null)
        setComparisonResults(null)
        setSaveState('dirty')
        setNotice('')
        setOffers(previousOffers =>
            previousOffers.map((offer, i) =>
                i === index
                    ? { ...offer, [field]: value }
                    : offer
            )
        )
    }

function updateNestedOffer(index, section, field, value) {
        setComparedOffers(null)
        setComparisonResults(null)
        setSaveState('dirty')
        setNotice('')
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
        setComparedOffers(null)
        setComparisonResults(null)
        setSubmitted(true)
        setNotice('')
        if (offers.some(offer => getFormErrors(offer).length)) {
            setCollapsed({})
            setSaveState('error')
            setNotice('Please correct the highlighted fields before saving.')
            requestAnimationFrame(() => requestAnimationFrame(() => document.querySelector('[aria-invalid="true"]')?.focus()))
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
            setSubmitted(false)
            setSaveState('saved')
            setNotice('Both offers saved successfully!')
        } catch (error) {
            console.error('Unable to save job offers:', error)
            setSaveState('error')
            setNotice('Unable to save job offers. Please try again.')
            return
        }
        try {
            console.log('Saved Job Offers:', jobOffers)
            const comparison = new OfferComparison(jobOffers[0], jobOffers[1])
            const results = comparison.compareOffers()
            console.log('Comparison Results:', results)
            setComparedOffers(jobOffers)
            setComparisonResults(results)
        } catch (error) {
            console.error('Unable to calculate comparison:', error)
            setNotice('Offers saved, but comparison could not be calculated.')
        }
    }


    function replaceDraft(sample) {
        if (!window.confirm(sample ? 'Replace the current draft with fictional sample offers?' : 'Clear both offer drafts? Previously saved offers remain until you save again.')) return
        setCollapsed({})
        setSaveState('dirty')
        setComparedOffers(null)
        setComparisonResults(null)
        setOffers(sample ? createSamples() : [createEmptyOffer(), createEmptyOffer()])
        setSubmitted(false)
        setNotice(sample ? 'Fictional sample offers loaded. Save to keep them.' : 'Draft cleared. Previously saved offers are unchanged.')
    }

    const errors = offers.map(offer => submitted ? getFormErrors(offer) : [])
    const sections = [
        ['Job details & location', [['companyName', 'Company name', 'text', true], ['positionTitle', 'Position title', 'text', true], ['city', 'City', 'text'], ['region', 'State / region', 'text'], ['workArrangement', 'Work arrangement', 'arrangement', true], ['inOfficeDays', 'Required in-office days / week', 'days']]],
        ['Compensation', [['salary', 'Annual base salary ($)', 'currency', true], ['bonus', 'Annual bonus ($)', 'currency', true], ['stockEquity', 'Annual stock / equity ($)', 'currency'], ['signingBonus', 'One-time signing bonus ($)', 'currency']]],
        ['Benefits', [['healthInsurance', 'Health insurance', 'boolean'], ['retirementPlan', 'Retirement plan (e.g., 401(k))', 'boolean'], ['employerMatch', 'Employer match (% of salary)', 'number'], ['paidTimeOff', 'Annual paid time off (days)', 'number', true], ['benefitsDetails', 'Additional benefits', 'textarea']]],
        ['Work conditions', [['hoursPerWeek', 'Expected weekly working hours', 'number', true], ['flexibleHours', 'Flexible working hours', 'boolean'], ['companyCulture', 'Company culture', 'textarea'], ['careerGrowth', 'Career growth opportunities', 'textarea']]]
    ]
    const groups = {salary:'compensation', bonus:'compensation', stockEquity:'compensation', signingBonus:'compensation', healthInsurance:'benefits', retirementPlan:'benefits', employerMatch:'benefits', paidTimeOff:'benefits', benefitsDetails:'benefits', workArrangement:'workConditions', inOfficeDays:'workConditions', hoursPerWeek:'workConditions', flexibleHours:'workConditions', companyCulture:'workConditions', careerGrowth:'workConditions'}
    const patterns = {companyName:/company name/i, positionTitle:/job title/i, salary:/^(Please enter a salary|Salary)/i, bonus:/^(Please enter a bonus|Bonus)/i, stockEquity:/stock equity/i, signingBonus:/signing bonus/i, healthInsurance:/health insurance/i, retirementPlan:/retirement plan/i, employerMatch:/employer match/i, paidTimeOff:/paid time off|PTO days/i, workArrangement:/work arrangement/i, inOfficeDays:/in-office days/i, hoursPerWeek:/hours per week|weekly working hours/i, flexibleHours:/flexible hours/i}

    function renderField(offer, index, [field, label, type, required]) {
        const id = `${field}-${index}`
        const group = groups[field]
        const value = group ? offer[group][field] : offer[field]
        const hidden = (field === 'inOfficeDays' && offer.workConditions.workArrangement !== 'Hybrid') || (field === 'employerMatch' && offer.benefits.retirementPlan !== true)
        const messages = errors[index].filter(message => patterns[field]?.test(message))
        const change = value => group ? updateNestedOffer(index, group, field, value) : updateOffer(index, field, value)
        const hint = field === 'stockEquity' ? 'Estimated value vesting per year, not the full grant.' : field === 'bonus' || field === 'paidTimeOff' ? 'Enter 0 if none.' : ''
        const props = {id, required: !!required, 'aria-invalid': messages.length > 0, 'aria-describedby': [hint && `${id}-hint`, messages.length && `${id}-error`].filter(Boolean).join(' ') || undefined}
        return <div className="offer-field" key={field}>
            <label htmlFor={hidden ? undefined : id}>{label} {required ? <span className="required-mark">*</span> : <span className="optional-mark">Optional</span>}</label>
            {hidden ? <div className="not-applicable">Not applicable</div> : field === 'companyName' ? <CompanyNameInput value={value} onChange={change} inputProps={props}/> : type === 'textarea' ? <textarea {...props} value={value ?? ''} onChange={e => change(e.target.value)} rows={3}/> : ['boolean','arrangement','days'].includes(type) ? <select {...props} value={value == null ? '' : String(value)} onChange={e => change(type === 'boolean' ? e.target.value === '' ? null : e.target.value === 'true' : type === 'days' ? e.target.value === '' ? null : Number(e.target.value) : e.target.value)}>
                <option value="">{type === 'arrangement' ? 'Select arrangement' : 'Not specified'}</option>
                {(type === 'boolean' ? [['true','Yes'],['false','No']] : type === 'arrangement' ? ['On-site','Hybrid','Remote'].map(v => [v,v]) : Array.from({length:8}, (_,i) => [i,i])).map(([v,t]) => <option key={v} value={v}>{t}</option>)}
            </select> : <input {...props} type={type === 'number' ? 'number' : 'text'} inputMode={type === 'currency' ? 'numeric' : undefined} min={type === 'number' ? field === 'hoursPerWeek' ? 1 : 0 : undefined} max={field === 'hoursPerWeek' ? 168 : field === 'employerMatch' ? 100 : undefined} step={field === 'employerMatch' || field === 'hoursPerWeek' ? 'any' : 1} value={type === 'currency' ? formatNumber(value) : value ?? ''} onChange={e => { const next = type === 'currency' ? parseCurrencyInput(e.target.value) : e.target.value; if (next !== null) change(next) }}/>}
            {hint && <small id={`${id}-hint`} className="field-hint">{hint}</small>}
            {messages.length > 0 && <div id={`${id}-error`} className="field-error">{messages.join(' ')}</div>}
        </div>
    }

    return <main className="job-offer-page">
        <header className="offer-header"><CareerAccent/><div className="offer-hero-icon"><OfferIcon name="briefcase"/></div><div className="offer-hero-copy"><span className="offer-eyebrow">CAREER DECISIONS / OFFER EVALUATION</span><h1>Job Offer Evaluation Tool</h1><p>Compare compensation, benefits and work conditions side by side.</p></div></header>
        <PrioritySelection priorities={priorities} setPriorities={setPriorities} />
        <form noValidate onSubmit={e => {e.preventDefault(); saveOffers()}}>
            <div className="offer-toolbar"><p><span className="required-mark">*</span> Required fields</p><div className="offer-actions"><button type="button" onClick={() => replaceDraft(true)}><OfferIcon name="load"/>Load sample offers</button><button type="button" onClick={() => replaceDraft(false)}><OfferIcon name="reset"/>Reset form</button></div></div>
            <div className="offer-matrix offer-centric">
                {offers.map((offer, index) => <article className={`offer-panel ${saveState === 'saved' ? 'is-saved' : ''}`} key={index}>
                    <header className="offer-heading"><span>OFFER {index+1}</span><h2><CompanyMark name={offer.companyName}/>{offer.companyName.trim() || `Job Offer ${index+1}`}</h2>{saveState === 'saved' && <span className="saved-mark">✓ Saved</span>}</header>
                    {sections.map(([name, fields], sectionIndex) => {
                        const sectionId = `section-${index}-${sectionIndex}`
                        return <section className="offer-section" key={name}>
                            <h3><button type="button" className="section-toggle" aria-expanded={!collapsed[sectionId]} aria-controls={sectionId} onClick={() => setCollapsed(previous => ({...previous, [sectionId]: !previous[sectionId]}))}><OfferIcon name={['location','wallet','heart','growth'][sectionIndex]}/> {name}<span className="section-chevron" aria-hidden="true"><OfferIcon name="chevron"/></span></button></h3>
                            <div id={sectionId} hidden={!!collapsed[sectionId]}>
                                <div className="offer-inner-grid">{fields.map(field => <div className={`offer-cell ${field[2] === 'textarea' ? 'wide-field' : ''}`} key={field[0]}>{renderField(offer,index,field)}</div>)}</div>
                                {name === 'Compensation' && (() => {
                                    const {salary, bonus, stockEquity, signingBonus} = offer.compensation
                                    const valid = [salary, bonus].every(value => value != null && String(value).trim() !== '') && [salary, bonus, stockEquity, signingBonus].every(value => Number.isFinite(Number(value ?? 0)) && Number(value ?? 0) >= 0)
                                    const model = new JobOffer('', '', new Compensation(Number(salary), Number(bonus), Number(stockEquity || 0), Number(signingBonus || 0)))
                                    const currency = value => value.toLocaleString('en-US', {style:'currency', currency:'USD', maximumFractionDigits:0})
                                    return <div className="compensation-summary"><div><small>Estimated annual compensation</small><strong>{valid ? currency(model.getTotalCompensation()) : '—'}</strong></div><div><small>Estimated first-year compensation</small><strong>{valid ? currency(model.getFirstYearCompensation()) : '—'}</strong></div></div>
                                })()}
                            </div>
                        </section>
                    })}
                </article>)}
            </div>
            <footer className={`offer-footer save-${saveState}`}><div className="save-feedback" role="status" aria-live="polite"><strong>{saveState === 'saved' ? '✓ Both offers saved successfully!' : saveState === 'error' ? 'Offers not saved' : saveState === 'dirty' ? 'Unsaved changes' : 'Save your offers'}</strong><p>{saveState === 'saved' ? (notice === 'Both offers saved successfully!' ? 'Your latest offer details are saved in this browser.' : notice) : notice || (saveState === 'dirty' ? 'Save to keep your latest changes.' : 'Offers are saved locally in this browser.')}</p></div><button className="offer-primary" type="submit">{saveState === 'saved' ? '✓ Offers Saved' : 'Compare Offers'}</button></footer>
            {errors.some(list => list.length > 0) && <div className="offer-error-summary" role="alert">{errors.map((list,index) => list.length > 0 && <div key={index}><strong>Offer {index+1}</strong><ul>{list.map(message => <li key={message}>{message}</li>)}</ul></div>)}</div>}
        </form>
        <ComparisonResults offers={comparedOffers} results={comparisonResults} priorities={priorities} />
    </main>
}

function createSamples() {
    return [
        {companyName:'Microsoft',positionTitle:'Software Engineer',city:'Redmond',region:'WA',compensation:{salary:120000,bonus:15000,stockEquity:20000,signingBonus:10000},benefits:{healthInsurance:true,retirementPlan:true,employerMatch:5,paidTimeOff:20,benefitsDetails:'Tuition reimbursement'},workConditions:{workArrangement:'Hybrid',inOfficeDays:3,hoursPerWeek:40,flexibleHours:true,companyCulture:'Collaborative and supportive',careerGrowth:'Mentorship and internal mobility'}},
        {companyName:'Amazon',positionTitle:'Software Development Engineer',city:'Seattle',region:'WA',compensation:{salary:145000,bonus:0,stockEquity:30000,signingBonus:25000},benefits:{healthInsurance:true,retirementPlan:true,employerMatch:3,paidTimeOff:15,benefitsDetails:'Employee discounts'},workConditions:{workArrangement:'Remote',inOfficeDays:null,hoursPerWeek:50,flexibleHours:false,companyCulture:'Fast-paced and results-driven',careerGrowth:'Leadership and advancement opportunities'}}
    ]
}

export default JobOfferForm
