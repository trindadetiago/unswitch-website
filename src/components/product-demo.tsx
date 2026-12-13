"use client";

import { useEffect, useRef, useState } from "react";

const examples = {
  meeting: "Meeting brief",
  podcast: "Inbox podcast",
  deck: "Launch deck",
};
type Example = keyof typeof examples;

export function ProductDemo() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [selected, setSelected] = useState<Example | null>("meeting");

  useEffect(() => {
    function sync(event: MessageEvent) {
      if (event.origin !== location.origin || event.source !== frame.current?.contentWindow ||
          event.data?.type !== "unswitch-selection") return;
      const key = event.data.chat;
      setSelected(Object.hasOwn(examples, key) ? key : null);
    }
    window.addEventListener("message", sync);
    return () => window.removeEventListener("message", sync);
  }, []);

  function select(chat: Example) {
    setSelected(chat);
    frame.current?.contentWindow?.postMessage({ type: "unswitch-example", chat }, location.origin);
  }

  return (
    <div className="product-example">
      <div className="example-bar">
        <div className="example-tabs" role="group" aria-label="Assistant examples">
          {(Object.keys(examples) as Example[]).map(key => (
            <button key={key} aria-pressed={selected === key} onClick={() => select(key)}>
              {examples[key]}
            </button>
          ))}
        </div>
      </div>
      <iframe ref={frame} className="app-example" title="Unswitch workspace"
        src="/reference/unswitch-app-preview.html?embed"
        onLoad={() => { if (selected) select(selected); }} />
    </div>
  );
}
