/* Shown in place of the form once the enquiry has been sent. */
export function EnquiryDone() {
  return (
    <form className="form-card" id="enquiry" aria-label="Enquiry form">
      <div className="form-done is-active" role="status" aria-live="polite">
        <div className="check" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <h2 className="display h2" style={{ fontSize: "clamp(2.4rem,4.4vw,4rem)" }}>
          Thank you. <em>Your path</em> starts here.
        </h2>
        <p className="lead" style={{ marginTop: 20 }}>
          We have your details. In the conversation we will confirm scope, owners and the first checkpoint.
        </p>
      </div>
    </form>
  );
}
