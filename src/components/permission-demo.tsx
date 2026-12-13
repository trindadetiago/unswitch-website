"use client";

import { useState } from "react";
import { Icon } from "./brand";

const levels = [
  { name: "Read only", description: "Look things up, without changing your email.", archive: "Blocked", forward: "Blocked" },
  { name: "Ask first", description: "Prepare the change, then wait for your approval.", archive: "Needs your OK", forward: "Needs your OK" },
  { name: "Read and write", description: "Allow routine edits. Sensitive changes can still need your approval.", archive: "Allowed", forward: "Needs your OK" },
];

export function PermissionDemo() {
  const [level, setLevel] = useState(1);
  const [result, setResult] = useState("");
  const [review, setReview] = useState(false);
  function select(index: number) { setLevel(index); setResult(""); setReview(false); }
  function tryAction() {
    setReview(level === 1);
    setResult(["Blocked: this connection is read only.", "12 newsletters are ready to archive. Waiting for your approval.", "Archiving is allowed as a routine edit in this example."][level]);
  }
  return (
    <div className="permission-demo">
      <div className="permission-heading"><span><Icon name="mail" />Your email</span><small>Access settings</small></div>
      <div className="permission-levels" data-index={level} role="group" aria-label="Email permission example">{levels.map((item, index) => <button key={item.name} aria-pressed={index === level} onClick={() => select(index)}>{item.name}</button>)}</div>
      <p className="permission-description">{levels[level].description}</p>
      <div className="permission-action"><span>Archive newsletters</span><strong key={level} data-state={levels[level].archive}>{levels[level].archive}</strong></div>
      <div className="permission-action"><span>Create a forwarding rule</span><strong key={level} data-state={levels[level].forward}>{levels[level].forward}</strong></div>
      <div className="permission-try"><button className="button secondary" onClick={tryAction}>Try archiving</button>{review && <button className="button" onClick={() => { setReview(false); setResult("Approved in this example. No email was changed."); }}>Approve example</button>}</div>
      <p className="permission-result" role="status">{result || "Choose a setting, then try archiving 12 newsletters."}</p>
      <p className="example-disclaimer">Demo only · Your inbox is disconnected.</p>
    </div>
  );
}
