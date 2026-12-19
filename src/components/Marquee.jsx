export default function Marquee() {
  // Repeat the strip text so the existing scroll animation has enough content to move.
  const message = 'EVERYTHING HERE IS FROM MY OWN SHELF • PRICES ARE PRETEND • '

  return (
    <div className="marquee" aria-hidden="true">
      <span>{message.repeat(2)}</span>
    </div>
  )
}