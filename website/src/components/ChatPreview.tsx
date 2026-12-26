export function ChatPreview() {
  return (
    <div
      className="demo chat"
      role="img"
      aria-label="Sample conversation where a PDF is requested, sent and received"
    >
      <div className="person">
        <strong>Meera</strong>
        <span>online</span>
      </div>
      <div className="bubble">Could you send me the delivery note?</div>
      <div className="bubble mine">Sure, sending it now</div>
      <div className="bubble mine file">
        <svg viewBox="0 0 26 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M2 2h14l8 8v20H2z" />
          <path d="M16 2v8h8M7 17h12M7 23h8" />
        </svg>
        delivery-note.pdf
      </div>
      <div className="bubble">Got it, thank you</div>
      <div className="composer">
        <span>Type a message</span>
        <svg viewBox="0 0 20 20" fill="currentColor">
          <path d="M2 2.5 18.5 10 2 17.5 4.2 11 12 10 4.2 9z" />
        </svg>
      </div>
    </div>
  );
}
