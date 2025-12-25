import './arcDesign.css'
export default function ArcDesign() {
  return (
<div className="arc-design-container">
  <svg viewBox="0 0 1200 120" className="arc-design-img">
    <defs>
      <filter id="softBlur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
    </defs>

    {/* Shadow */}
    <path
      d="M 0 70 Q 500 15 1200 70"
      stroke="rgba(102, 1, 102, 0.45)"
      strokeWidth="8"
      fill="none"
      filter="url(#softBlur)"
      transform="translate(0, 6)"
    />

    {/* Main curve */}
    <path
      d="M 0 70 Q 500 15 1200 70"
      stroke="currentColor"
      strokeWidth="8"
      fill="none"
    />
  </svg>
</div>



  )
}   