const LENGTHS = String.raw`(?=.{1,254}$)(?=[^@]{1,64}@)`

const ATEXT = String.raw`[A-Za-z0-9!#$%&'*+\/=?^_\x60\{\|\}~\-]`
const LOCAL_PART = String.raw`${ATEXT}+(?:\.${ATEXT}+)*`

const LABEL = String.raw`[A-Za-z0-9](?:[A-Za-z0-9\-]{0,61}[A-Za-z0-9])?`
const TLD = String.raw`(?:[A-Za-z]{2,63}|xn--[A-Za-z0-9\-]{0,57}[A-Za-z0-9])`
const DOMAIN = String.raw`(?:${LABEL}\.)+${TLD}`

const EMAIL_REGEX = new RegExp(`^(?:${LENGTHS}${LOCAL_PART}@${DOMAIN})$`)
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])[!-~]{8,15}$/

const normalizeEmail = email => typeof email === 'string' ? email.trim().toLowerCase() : ''
const isValidEmail = email => EMAIL_REGEX.test(email)
const isValidPassword = password => typeof password === 'string' && PASSWORD_REGEX.test(password)

module.exports = {normalizeEmail, isValidEmail, isValidPassword}