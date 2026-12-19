const quickBanks = ['SBI', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra Bank']
const otherBanks = ['Bank of Baroda', 'Canara Bank', 'Punjab National Bank', 'Union Bank of India',
  'IndusInd Bank', 'IDBI Bank', 'Indian Bank', 'Bank of India', 'Federal Bank', 'Yes Bank']

export default function NetBankingPanel({ form, update, error, touch }) {
  return (
    <div className="checkout-fields">
      <p>Choose a bank</p>
      <div className="checkout-chips">
        {quickBanks.map((bank) => (
          <button key={bank} type="button" className="chip" aria-pressed={form.bank === bank}
            onClick={() => update({ bank })}>{form.bank === bank && '✓ '}{bank}</button>
        ))}
      </div>
      <div className="checkout-field">
        <label htmlFor="bank">Other banks</label>
        <select id="bank" value={form.bank} onChange={(event) => update({ bank: event.target.value })}
          onBlur={() => touch('bank')} aria-invalid={Boolean(error)} aria-describedby={error ? 'bank-error' : undefined}>
          <option value="">Select a bank</option>
          {[...quickBanks, ...otherBanks].map((bank) => <option key={bank} value={bank}>{bank}</option>)}
        </select>
        {error && <p id="bank-error" className="checkout-error" aria-live="polite">{error}</p>}
      </div>
    </div>
  )
}
