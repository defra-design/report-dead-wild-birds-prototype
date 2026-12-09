//
// Welsh translations of the v6 validation error messages.
//
// The validators in v6/journey.js are language-independent and return English
// messages. The Welsh version (v6-cy) reuses that journey, so routes.js runs
// each returned message through translate() when the version sets
// `errorMessages` (see app/lib/versions.js). Anything not found falls back to
// the English text, so a new validator message is never hidden — it just shows
// in English until its Welsh is added here.
//
// Welsh comes from the approved translation grid. A few messages have no grid
// entry (plural condition, the touched-bird question, photo/description limits,
// the bare telephone prompt) and are composed from approved terms — marked
// "composed" below and worth confirming with the translator.
//

const MAP = {
  // are-you-reporting-a-dead-bird
  'Select the reason for your report.': 'Dewiswch y rheswm dros eich adroddiad.',

  // bird-type-and-number
  'Enter a number for at least one species.': 'Rhowch nifer ar gyfer o leiaf un rhywogaeth.',

  // date-seen (the "must include a …" message is handled below, it is dynamic)
  'Enter the date you saw the bird.': 'Nodwch y dyddiad y gwelsoch chi\'r aderyn.',
  'The date you saw the bird must be a real date.': 'Rhaid i\'r dyddiad y gwelsoch chi\'r aderyn fod yn ddyddiad go iawn.',
  'The date you saw the bird must be today or in the past.': 'Rhaid i\'r dyddiad y gwelsoch chi\'r aderyn fod heddiw neu yn y gorffennol.',

  // accessible
  'Select if the bird can be reached safely.': 'Dewiswch a ellir cyrraedd yr aderyn yn ddiogel.',

  // condition (singular, and plural when more than one bird was reported)
  'Select the condition of the bird.': 'Dewiswch gyflwr yr aderyn.',
  'Select the condition of the birds.': 'Dewiswch gyflwr yr adar.', // composed (plural)

  // touched-bird
  'Select whether you touched the bird.': 'Dewiswch a wnaethoch chi gyffwrdd â\'r aderyn.', // composed

  // location chooser and the three method pages
  'Use one of the options to tell us where you saw the bird.': 'Defnyddiwch un o\'r opsiynau i ddweud wrthym ble y gwelsoch chi\'r aderyn.',
  'No location selected yet': 'Ni ddewiswyd lleoliad eto',
  'Enter a full UK postcode': 'Nodwch god post llawn yn y DU.',
  'Enter a what3words location.': 'Nodwch leoliad \'what3words\'.',

  // blackbirds
  'Select whether any of the dead birds were blackbirds': 'Dewiswch a oedd unrhyw un o\'r adar marw yn fwyalchen',

  // photo
  'You can upload up to 3 photos.': 'Gallwch lanlwytho hyd at 3 llun.', // composed

  // anything-else and the location "other information" field
  'Description must be 500 characters or less.': 'Rhaid i\'r disgrifiad fod yn 500 o nodau neu lai.', // composed

  // contact
  'Enter your name.': 'Nodwch eich enw.',
  'Enter your email address.': 'Nodwch eich cyfeiriad e-bost.',
  'Enter an email address in the correct format, like name@example.com': 'Nodwch gyfeiriad e-bost yn y fformat cywir, fel enw@enghraifft.com',
  'Enter a telephone number.': 'Rhowch rif ffôn.', // composed
  'Enter a telephone number, like 01632 960 001, 07700 900 982 or +44 808 157 0192': 'Rhowch rif ffôn, fel 01632 960 001, 07700 900 982 neu +44 808 157 0192'
}

// Welsh for the date parts named in the "must include a …" message.
const PARTS = { day: 'diwrnod', month: 'mis', year: 'blwyddyn' }

// Join parts the Welsh way: "a, b and c" -> "a, b a c".
function joinWelsh (parts) {
  if (parts.length <= 1) return parts.join('')
  return parts.slice(0, -1).join(', ') + ' a ' + parts[parts.length - 1]
}

function translate (message) {
  if (MAP[message]) return MAP[message]

  // date-seen: "The date you saw the bird must include a day and year." — the
  // named parts are built at runtime, so translate them and rebuild.
  const m = message.match(/^The date you saw the bird must include a (.+)\.$/)
  if (m) {
    const parts = m[1].split(/,\s*|\s+and\s+/).map(function (p) { return p.trim() }).filter(Boolean)
    const welsh = parts.map(function (p) { return PARTS[p] || p })
    return 'Rhaid i\'r dyddiad y gwelsoch chi\'r aderyn gynnwys ' + joinWelsh(welsh) + '.'
  }

  // Fallback: leave the English message rather than hide the error.
  return message
}

module.exports = { translate: translate }
