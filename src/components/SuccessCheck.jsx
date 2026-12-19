export default function SuccessCheck() {
  return (
    <div className="success-check" aria-hidden="true">
      <div className="success-confetti">
        {Array.from({ length: 16 }, (_, index) => <span key={index} />)}
      </div>
      <svg className="success-check-icon" viewBox="0 0 100 100" focusable="false">
        <circle cx="50" cy="50" r="46" />
        <path d="M27 51 L43 67 L74 34" />
      </svg>
    </div>
  )
}
