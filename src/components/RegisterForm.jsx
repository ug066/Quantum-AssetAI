import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { ChevronDown, Search } from './Icons.jsx'
import { countries, timezones } from '../data/countries.json'

const ENDPOINT = 'https://meridianc-au.com/webactive-gb.php'
const OFFER_NAME = 'QuantumAssetAi-Site'

const NAME_RE = /^(?!.*(?:tg|telegram|traffic|bot))[^@\d]{2,20}$/i
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function flagUrl(code) {
  return `https://flagcdn.com/w20/${code.toLowerCase()}.png`
}

function dialFor(code) {
  const found = countries.find(([c]) => c === code)
  return found ? found[2] : 1
}

function countryByTimezone() {
  try {
    return timezones[Intl.DateTimeFormat().resolvedOptions().timeZone] || 'US'
  } catch {
    return 'US'
  }
}

/* Detect the visitor's country from their IP, with a timezone fallback. */
async function detectCountry() {
  try {
    const res = await fetch('https://ipapi.co/json/')
    const data = await res.json()
    if (data && data.country_code) {
      const code = String(data.country_code).toUpperCase()
      if (countries.some(([c]) => c === code)) return code
    }
  } catch {
    /* fall through to timezone detection */
  }
  return countryByTimezone()
}

function buildPhone(code, raw) {
  let n = String(raw ?? '').replace(/[^\d]/g, '')
  if (n.startsWith('0')) n = n.slice(1)
  const dial = String(dialFor(code))
  return n.startsWith(dial) ? n : `${dial}${n}`
}

export default function RegisterForm() {
  const router = useRouter()
  const [values, setValues] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')
  const [country, setCountry] = useState('US')
  const [pickerOpen, setPickerOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [agreed, setAgreed] = useState(false)

  useEffect(() => {
    detectCountry().then(setCountry)
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return countries
    return countries.filter(
      ([code, name, dial]) =>
        name.toLowerCase().includes(q) ||
        code.toLowerCase().includes(q) ||
        String(dial).includes(q)
    )
  }, [query])

  const handleChange = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }))
    setErrors((v) => ({ ...v, [field]: false }))
  }

  const handleCountryPick = (code) => {
    setCountry(code)
    setPickerOpen(false)
    setQuery('')
  }

  const fieldClass = (hasError) =>
    hasError ? 'input-error' : ''

  const handleSubmit = async (e) => {
    e.preventDefault()
    const firstName = values.first_name.trim()
    const lastName = values.last_name.trim()
    const email = values.email.trim()
    const nextErrors = {
      first_name: !NAME_RE.test(firstName),
      last_name: !NAME_RE.test(lastName),
      email: !EMAIL_RE.test(email),
      phone: !(String(values.phone).replace(/[^\d]/g, '').length >= 6 && String(values.phone).replace(/[^\d]/g, '').length <= 15),
    }
    setErrors(nextErrors)
    if (nextErrors.first_name || nextErrors.last_name || nextErrors.email || nextErrors.phone) {
      setStatus('err')
      setMessage('Please check the highlighted fields and try again.')
      return
    }
    const phone = buildPhone(country, values.phone)
    setStatus('sending')
    setMessage('')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          firstName,
          lastName,
          phone,
          offerName: OFFER_NAME,
          offerWebsite: window.location.href,
          custom1: window.location.origin + '/',
          custom2: window.location.href,
          custom3: 'a',
        }),
      })
      const data = await res.json()
      if (data && data.status === 'success') {
        router.push('/thank-you/')
      } else {
        setStatus('err')
        setMessage(data && data.message ? data.message : 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('err')
      setMessage('Something went wrong. Please try again.')
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="form-card">
      <h3 className="form-heading">Create Your Account</h3>
      <div className="form-grid-2">
        <div className="field" style={{ marginTop: 0 }}>
          <label htmlFor="first_name">
            First Name <span className="req">*</span>
          </label>
          <input
            id="first_name"
            type="text"
            name="first_name"
            placeholder="Enter First Name"
            autoComplete="given-name"
            value={values.first_name}
            onChange={handleChange('first_name')}
            aria-required="true"
            aria-invalid={errors.first_name ? 'true' : 'false'}
            className={fieldClass(errors.first_name)}
          />
          {errors.first_name && (
            <p className="field-error">Please enter a valid first name.</p>
          )}
        </div>
        <div className="field" style={{ marginTop: 0 }}>
          <label htmlFor="last_name">
            Last Name <span className="req">*</span>
          </label>
          <input
            id="last_name"
            type="text"
            name="last_name"
            placeholder="Enter Last Name"
            autoComplete="family-name"
            value={values.last_name}
            onChange={handleChange('last_name')}
            aria-required="true"
            aria-invalid={errors.last_name ? 'true' : 'false'}
            className={fieldClass(errors.last_name)}
          />
          {errors.last_name && (
            <p className="field-error">Please enter a valid last name.</p>
          )}
        </div>
      </div>

      <div className="field">
        <label htmlFor="email">
          Email <span className="req">*</span>
        </label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="Enter your Email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange('email')}
          aria-required="true"
          aria-invalid={errors.email ? 'true' : 'false'}
          className={fieldClass(errors.email)}
        />
        {errors.email && (
          <p className="field-error">Please enter a valid email address.</p>
        )}
      </div>

      <div className="field">
        <label htmlFor="phone">
          Phone <span className="req">*</span>
        </label>
        <div className="country-popover">
          <div className={`phone-wrap ${fieldClass(errors.phone)}`}>
            <button
              type="button"
              onClick={() => setPickerOpen((v) => !v)}
              aria-label="Choose country code"
              className="phone-code-btn"
            >
              <img src={flagUrl(country)} alt="" width="20" height="15" />
              <span>+{dialFor(country)}</span>
              <ChevronDown />
            </button>
            <input
              id="phone"
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              autoComplete="tel"
              value={values.phone}
              onChange={handleChange('phone')}
              aria-required="true"
              aria-invalid={errors.phone ? 'true' : 'false'}
            />
          </div>
          {pickerOpen && (
            <>
              <div
                className="country-backdrop"
                onClick={() => setPickerOpen(false)}
                aria-hidden="true"
              />
              <div className="country-menu">
                <div className="country-search">
                  <Search />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search country"
                    autoComplete="off"
                  />
                </div>
                <ul className="country-list">
                  {filtered.map(([code, name, dial]) => (
                    <li key={code}>
                      <button
                        type="button"
                        onClick={() => handleCountryPick(code)}
                        className={code === country ? 'selected' : ''}
                      >
                        <img src={flagUrl(code)} alt="" width="20" height="15" />
                        <span className="country-name">{name}</span>
                        <span className="country-code">+{dial}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
        {errors.phone && (
          <p className="field-error">Please enter a valid phone number.</p>
        )}
      </div>

      <div className="field">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
          <span>
            I agree to the{' '}
            <Link href="/terms-and-conditions/">Terms And Conditions</Link> and{' '}
            <Link href="/privacy-policy/">Privacy Policy</Link>.
          </span>
        </label>
      </div>

      <button
        type="submit"
        disabled={status === 'sending' || !agreed}
        className="btn btn-primary btn-block btn-lg form-submit"
      >
        {status === 'sending' ? 'Signing Up…' : 'Sign Up Now'}
      </button>

      {message && (
        <p role="alert" className="form-alert">
          {message}
        </p>
      )}

      <p className="form-terms">
        By signing up, you agree to our{' '}
        <Link href="/terms-and-conditions/">Terms And Conditions</Link> and{' '}
        <Link href="/privacy-policy/">Privacy Policy</Link>.
      </p>
    </form>
  )
}
