
import { useState } from 'react'
import './App.css'

const evidence = [
  { id: 'E-01', type: 'EMAIL / 23:41', title: 'The message', detail: 'An employee received an unusual email shortly before the incident.', tag: 'UNVERIFIED' },
  { id: 'E-02', type: 'ACCESS LOG / 00:12', title: 'Unknown login', detail: 'A login was recorded at an unexpected hour from an unfamiliar location.', tag: 'FLAGGED' },
  { id: 'E-03', type: 'SYSTEM ALERT / 00:47', title: 'The breach', detail: 'NovaTech security monitoring recorded an unexplained account event.', tag: 'CRITICAL' },
]

function App() {
  const [selected, setSelected] = useState(null)
  const [unlockedEvidence, setUnlockedEvidence] = useState(['E-01'])
  const [opened, setOpened] = useState(false)
  const [missionStarted, setMissionStarted] = useState(false)
  const [selectedForLink, setSelectedForLink] = useState(null)
const [connections, setConnections] = useState([])
const [emailAnswer, setEmailAnswer] = useState('')
const [emailSubmitted, setEmailSubmitted] = useState(false)
const [emailInspected, setEmailInspected] = useState(false)
const [inspectedEvidence, setInspectedEvidence] = useState([])
const [score, setScore] = useState(0)
const [scoreBreakdown, setScoreBreakdown] = useState({
  evidence: 0,
  email: 0,
  connections: 0,
  report: 0,
})
const [reportFeedback, setReportFeedback] = useState([])
const [emailScored, setEmailScored] = useState(false)
const [verdictAnswer, setVerdictAnswer] = useState('')
const [verdictSubmitted, setVerdictSubmitted] = useState(false)
const [caseClosed, setCaseClosed] = useState(false)
function checkEmailAnswer() {
  if (!emailAnswer || emailSubmitted) return

  setEmailSubmitted(true)

  if (emailAnswer.startsWith('It uses urgency')) {
    setScore(previous => previous + 100)
    setEmailScored(true)
  }
}
function connectEvidence(id) {
  if (!selectedForLink) {
    setSelectedForLink(id)
    return
  }

  if (selectedForLink === id) {
    setSelectedForLink(null)
    return
  }

  const alreadyConnected = connections.some(
    link =>
      (link.from === selectedForLink && link.to === id) ||
      (link.from === id && link.to === selectedForLink)
  )

  if (!alreadyConnected) {
    setConnections([
      ...connections,
      { from: selectedForLink, to: id }
    ])
  }

  setSelectedForLink(null)
}
  return (
    <main className="archive">
      <header className="topbar">
        <a className="wordmark" href="#">
          <span className="mark">U.</span>
          <span>THE UNSOLVED FILES</span>
        </a>
        <div className="topbar-center">DIGITAL FORENSICS ARCHIVE <span> / </span> VOL. 001</div>
        <div className="score-display">
  <span>INVESTIGATOR SCORE</span>
  <strong>{score.toString().padStart(4, '0')}</strong>
  <small>POINTS</small>
</div>
<div className="topbar-status"><i /> ARCHIVE ONLINE</div>
      </header>

      <section className="case-layout">
        <aside className="side-index">
          <p className="index-label">ARCHIVE INDEX</p>
         <div className="index-active">
  <span>01</span> OPEN CASES
  <b>{caseClosed ? '00' : '01'}</b>
</div>

<div className="index-item">
  <span>02</span> CLOSED FILES
  <b>{caseClosed ? '01' : '00'}</b>
</div>

<div className="index-item">
  <span>03</span> FIELD NOTES
  <b>{connections.length + (emailInspected ? 1 : 0)}</b>
</div>
          <div className="index-rule" />
          <p className="index-label">CURRENT SESSION</p>
          <p className="session-name">INVESTIGATOR<br />UNIDENTIFIED</p>
          <div className="session-line">ACCESS LEVEL <strong>TRAINEE</strong></div>
          <div className="side-bottom">EST. 2026<br />INDEPENDENT DIGITAL INVESTIGATION PROJECT</div>
        </aside>

        <div className="main-content">
          <div className="breadcrumb">ARCHIVE / OPEN CASES / <span>CASE 001</span></div>

          <div className="case-heading">
            <div>
              <p className="overline">CASE FILE NO. 001 — ACTIVE INVESTIGATION</p>
              <h1>THE MIDNIGHT<br /><em>BREACH.</em></h1>
            </div>
            <div className="case-stamp">UNSOLVED<br /><strong>FILE 001</strong></div>
          </div>

          <div className="case-meta">
            <div><small>ORGANISATION</small><strong>NOVATECH SYSTEMS</strong></div>
            <div><small>INCIDENT TIME</small><strong>00:47 AM</strong></div>
            <div><small>CASE STATUS</small><strong className="red-status">● UNDER INVESTIGATION</strong></div>
          </div>

          <div className="dossier">
            <div className="dossier-copy">
              <div className="paper-label">INCIDENT BRIEF / 001-A</div>
              <h2>Something happened<br />after everyone left.</h2>
              <p>
                At 00:47 AM, NovaTech Systems recorded suspicious
                activity involving an employee account. The office
                was empty. The account was active. Nobody has
                explained why.
              </p>
              <p className="brief-question">Three digital traces have been recovered. One story connects them.</p>
              <button
  className="open-file"
  onClick={() => {
    setOpened(true)
    setMissionStarted(true)
  }}
>
                <span>OPEN CASE FILE</span><b>↗</b>
              </button>
              <div className="paper-foot">AUTHORISED FOR TRAINING INVESTIGATION ONLY</div>
            </div>

            <div className="dossier-visual">
              <div className="redacted redacted-one">████████████</div>
              <div className="document-title">INCIDENT<br />REPORT</div>
              <div className="document-symbol">◉</div>
              <div className="document-line">NTS / SEC / 001</div>
              <div className="document-line muted">INTERNAL — CONFIDENTIAL</div>
              <div className="redacted redacted-two">████████████████</div>
              <div className="redacted redacted-three">████████</div>
              <div className="paper-corner">001</div>
              <div className="evidence-pin">!</div>
            </div>
          </div>
          {missionStarted && (
  <>
          <div className="evidence-heading" id="evidence">
            <div>
              <p className="overline">RECOVERED MATERIAL</p>
              <h2>Three traces. No answers.</h2>
            </div>
            <span className="evidence-count">03 ITEMS LOGGED</span>
          </div>

          <div className="evidence-list">
            {evidence.map((item) => (
              <button className={`evidence-row ${selected === item.id ? 'selected' : ''}`} key={item.id} onClick={() => {
                  setSelected(selected === item.id ? null : item.id)
                  if (!inspectedEvidence.includes(item.id)) {
                    setInspectedEvidence(previous => [...previous, item.id])
                  }
                }}>
                <span className="evidence-id">{item.id}</span>
                <span className="evidence-type">{item.type}</span>
                <strong>{item.title}</strong>
                <span className={`evidence-tag ${item.tag.toLowerCase()}`}>{item.tag}</span>
                <span className="evidence-arrow">↗</span>
              </button>
            ))}
          </div>

          {selected && (
            <div className="evidence-detail">
              <span className="overline">EVIDENCE INSPECTION / {selected}</span>
              <p>{evidence.find(item => item.id === selected).detail}</p>
              <span className="detail-note">FICTIONAL TRAINING EVIDENCE · CLICK THE ROW AGAIN TO CLOSE</span>
            </div>
          )}
          
<section className="connection-section">
  <div className="connection-heading">
    <div>
      <p className="overline">INVESTIGATION BOARD / 001-B</p>
      <h2>Connect the <em>dots.</em></h2>
      <p className="connection-intro">
        Evidence rarely tells the whole story alone.
        Select two clues to establish a possible connection.
      </p>
    </div>

    <div className="connection-counter">
      <strong>{connections.length.toString().padStart(2, '0')}</strong>
      <span>CONNECTIONS<br />DISCOVERED</span>
    </div>
  </div>

  <div className="board-instruction">
    <span className="instruction-dot"></span>
    {selectedForLink
      ? `NOW SELECT ANOTHER CLUE TO CONNECT WITH ${selectedForLink}`
      : 'SELECT ANY TWO EVIDENCE FILES TO CONNECT'}
  </div>

  <div className="evidence-wall">
    {evidence.map((item, index) => (
      <button
        key={item.id}
        className={`wall-node ${selectedForLink === item.id ? 'node-selected' : ''}`}
        onClick={() => connectEvidence(item.id)}
      >
        <span className="node-number">0{index + 1} / EVIDENCE</span>
        <span className="node-symbol">
          {index === 0 ? '✉' : index === 1 ? '⌘' : '◉'}
        </span>
        <strong>{item.title}</strong>
        <span className="node-id">{item.id}</span>
        <span className="node-action">
          {selectedForLink === item.id ? 'SELECTED ✓' : 'SELECT TO CONNECT ↗'}
        </span>
      </button>
    ))}
  </div>

  <div className="thread-area">
    <div className="thread-title">YOUR INVESTIGATION THREAD</div>

    {connections.length === 0 ? (
      <div className="empty-thread">
        <span>＋</span>
        <p>No connections established yet.</p>
        <small>Your discoveries will appear here.</small>
      </div>
    ) : (
      <div className="thread-list">
        {connections.map((link, index) => {
          const first = evidence.find(item => item.id === link.from)
          const second = evidence.find(item => item.id === link.to)

          return (
            <div className="thread-item" key={`${link.from}-${link.to}`}>
              <span className="thread-index">LINK 0{index + 1}</span>
              <strong>{first.title}</strong>
              <span className="thread-connector">⟷</span>
              <strong>{second.title}</strong>
            </div>
          )
        })}
      </div>
    )}

    <button
      className="reset-board"
      onClick={() => {
        setConnections([])
        setSelectedForLink(null)
      }}
    >
      RESET INVESTIGATION ↺
    </button>
  </div>
</section>
<section className="timeline-section">
  <p className="overline">INCIDENT RECONSTRUCTION / 001-C</p>
  <h2>The night of the <em>breach.</em></h2>
  <p className="challenge-intro">
    Three recorded events. One unexplained incident.
    Review the sequence of recovered digital traces.
  </p>

  <div className="timeline">
    <div className="timeline-event">
      <span className="timeline-time">23:41</span>
      <div>
        <strong>Suspicious email received</strong>
        <p>An employee receives an urgent account verification email.</p>
        <small>EVIDENCE E-01 · EMAIL</small>
      </div>
    </div>

    <div className="timeline-event">
      <span className="timeline-time">00:12</span>
      <div>
        <strong>Unknown login recorded</strong>
        <p>An unfamiliar login appears in the account access records.</p>
        <small>EVIDENCE E-02 · ACCESS LOG</small>
      </div>
    </div>

    <div className="timeline-event">
      <span className="timeline-time">00:47</span>
      <div>
        <strong>Security alert triggered</strong>
        <p>NovaTech monitoring records an unexplained account event.</p>
        <small>EVIDENCE E-03 · SYSTEM ALERT</small>
      </div>
    </div>
  </div>
</section>
<section className="challenge-section">
  <p className="overline">FORENSIC LAB / EMAIL ANALYSIS</p>
  <h2>Inside the <em>message.</em></h2>

  <p className="challenge-intro">
    A suspicious email was recovered from a NovaTech employee's inbox.
    Examine its metadata and identify the suspicious indicators.
  </p>

  <div className="email-document">
    <div className="email-topline">
      RECOVERED EMAIL / MESSAGE ID: NT-001
    </div>

    <p><strong>FROM:</strong> security-novatech@example.test</p>
    <p><strong>TO:</strong> employee@novatech.example</p>
    <p><strong>TIME:</strong> 23:41</p>
    <p><strong>SUBJECT:</strong> URGENT: Verify your account immediately</p>

    <div className="email-divider"></div>

    <p>Hello Employee,</p>
    <p>
      Your account will be suspended tonight. Confirm your account
      details immediately using the link below.
    </p>
    <p className="fake-link">[SIMULATED LINK — NOT CLICKABLE]</p>
    <p>Failure to respond may result in account restrictions.</p>
    <p>IT Support Team</p>

    <div className="email-stamp">FICTIONAL EVIDENCE</div>
  </div>

  <div className="thread-area">
    <div className="thread-title">FORENSIC OBSERVATIONS</div>

    <div className="thread-item">
      <span className="thread-index">INDICATOR 01</span>
      <strong>Urgent language</strong>
      <span>Threatens account suspension to pressure the recipient.</span>
    </div>

    <div className="thread-item">
      <span className="thread-index">INDICATOR 02</span>
      <strong>Unverified sender</strong>
      <span>The sender address alone does not establish that it belongs to NovaTech IT.</span>
    </div>

    <div className="thread-item">
      <span className="thread-index">INDICATOR 03</span>
      <strong>Account verification request</strong>
      <span>Requests immediate action involving account details.</span>
    </div>
  </div>

  <button
    className="submit-answer"
    onClick={() => setEmailInspected(true)}
    disabled={emailInspected}
  >
    {emailInspected ? 'EMAIL INSPECTED ✓' : 'MARK EMAIL AS INVESTIGATED ↗'}
  </button>

  {emailInspected && (
    <div className="answer-feedback">
      <strong>EVIDENCE LOGGED SUCCESSFULLY</strong>
      <p>
        Email NT-001 has been added to your investigation findings.
        Its urgency and account verification request are suspicious
        indicators, but further evidence is needed to confirm the incident.
      </p>
    </div>
  )}
</section>

<section className="verdict-section">
  <p className="overline">FINAL STAGE / CASE 001</p>
  <h2>Investigator's <em>report.</em></h2>

  <p className="verdict-intro">
    Your evidence has been reviewed. Record your findings
    and prepare the final case report.
  </p>

  <div className="verdict-document">
    <span className="verdict-label">
      INVESTIGATOR REPORT / CONFIDENTIAL
    </span>

    <h3>CASE #001 — THE MIDNIGHT BREACH</h3>

    <div className="thread-item">
      <span className="thread-index">EVIDENCE REVIEW</span>
      <strong>Email NT-001</strong>
      <p>
        {emailInspected
          ? 'INSPECTED — Suspicious urgency and account verification request identified.'
          : 'NOT YET INSPECTED — Email evidence remains unreviewed.'}
      </p>
    </div>

    <div className="thread-item">
      <span className="thread-index">INVESTIGATION LINKS</span>
      <strong>{connections.length} connections established</strong>
      <p>Your evidence board contains the connections you discovered.</p>
    </div>

    <div className="thread-item">
      <span className="thread-index">INVESTIGATOR CONCLUSION</span>
      <textarea
        className="verdict-textarea"
        placeholder="Record what you believe happened, which evidence supports your conclusion, and what remains uncertain..."
        value={verdictAnswer}
        onChange={(event) => setVerdictAnswer(event.target.value)}
        rows={5}
      />
    </div>

    <button
      className="verdict-submit"
      disabled={!verdictAnswer.trim() || verdictSubmitted}
      onClick={() => {
        const report = verdictAnswer.trim()
        const hasEnoughDetail = report.length >= 80
        const evidenceReferences = ['E-01', 'E-02', 'E-03'].filter(id =>
          report.toUpperCase().includes(id)
        )
        const hasReasoning = /because|therefore|suggests|indicates|可能|uncertain|cannot confirm|not enough|however|可能性/i.test(report)

        const evidencePoints = Math.min(inspectedEvidence.length, 3) * 10
        const emailPoints = emailInspected ? 20 : 0
        const connectionPoints = connections.length > 0 ? 20 : 0
        const reportLengthPoints = hasEnoughDetail ? 10 : 0
        const referencePoints = evidenceReferences.length > 0 ? 10 : 0
        const reasoningPoints = hasReasoning ? 10 : 0
        const total = Math.min(100, evidencePoints + emailPoints + connectionPoints +
          reportLengthPoints + referencePoints + reasoningPoints)

        const feedback = []
        if (inspectedEvidence.length === 3) feedback.push('You inspected all three evidence records.')
        else feedback.push(`You inspected ${inspectedEvidence.length} of 3 evidence records. Review the remaining evidence in your next investigation.`)
        if (emailInspected) feedback.push('You completed the email forensic inspection.')
        else feedback.push('The recovered email was not marked as inspected.')
        if (connections.length > 0) feedback.push(`You established ${connections.length} evidence connection${connections.length === 1 ? '' : 's'}.`)
        else feedback.push('No evidence connections were recorded. Compare the timestamps and events.')
        if (hasEnoughDetail && evidenceReferences.length > 0 && hasReasoning) {
          feedback.push('Your report includes detail, evidence references, and reasoning.')
        } else {
          feedback.push('To strengthen your report, explain your reasoning, refer to an evidence ID (such as E-01), and describe what remains uncertain.')
        }

        setScore(total)
        setScoreBreakdown({
          evidence: evidencePoints,
          email: emailPoints,
          connections: connectionPoints,
          report: reportLengthPoints + referencePoints + reasoningPoints
        })
        setReportFeedback(feedback)
        setVerdictSubmitted(true)
        setCaseClosed(true)
      }}
    >
      GENERATE FINAL REPORT ↗
    </button>

    {verdictSubmitted && (
      <div className="verdict-feedback">
        <strong>INVESTIGATION REPORT COMPLETED ✓</strong>
        <p>{verdictAnswer}</p>
        <div className="investigator-results">
          <div className="investigator-total">
            <span>FINAL INVESTIGATION SCORE</span>
            <strong>{score}<small> / 100</small></strong>
          </div>
          <div className="score-breakdown">
            <div><span>Evidence inspection</span><strong>{scoreBreakdown.evidence} / 30</strong></div>
            <div><span>Email forensics</span><strong>{scoreBreakdown.email} / 20</strong></div>
            <div><span>Evidence connections</span><strong>{scoreBreakdown.connections} / 20</strong></div>
            <div><span>Final report quality</span><strong>{scoreBreakdown.report} / 30</strong></div>
          </div>
          <div className="investigator-feedback">
            <strong>INVESTIGATOR FEEDBACK</strong>
            {reportFeedback.map((item, index) => (
              <p key={index}>• {item}</p>
            ))}
          </div>
        </div>
        <p>
          This is a rule-based training score based on actions and report elements,
          not an AI assessment. Findings remain preliminary until independently verified.
        </p>
      </div>
    )}
  </div>
</section>

          <footer className="archive-footer">
            <span>THE UNSOLVED FILES © 2026</span>
            <span>EVERY CLUE MATTERS. NOTHING IS ASSUMED.</span>
            <span>END OF EXTRACT — 001</span>
          </footer>
            </>
)}
        </div>
      </section>

      {opened && (
        <div className="modal-backdrop" onClick={() => setOpened(false)}>
          <section className="case-modal" onClick={event => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setOpened(false)}>CLOSE ×</button>
            <p className="overline">CASE 001 / INVESTIGATION BRIEF</p>
            <h2>YOU HAVE BEEN<br /><em>ASSIGNED.</em></h2>
            <p>
              Your task is to investigate the fictional NovaTech incident.
              Inspect the recovered evidence, compare the details and
              decide what happened.
            </p>
            <div className="modal-warning">TRAINING SIMULATION — ALL PEOPLE, RECORDS AND EVENTS ARE FICTIONAL.</div>
            <button className="open-file" onClick={() => { setOpened(false); document.getElementById('evidence')?.scrollIntoView({ behavior: 'smooth' }) }}>
              <span>REVIEW RECOVERED EVIDENCE</span><b>→</b>
            </button>
          </section>
        </div>
      )}
    </main>
  )
}

export default App
