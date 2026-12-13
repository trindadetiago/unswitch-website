import "./home.css";
import { SectionMotion } from "@/components/section-motion";
import "./proto/directions/directions.css";
import { MeetingStory } from "@/components/meeting-story";
import Image from "next/image";
import { Icon, Wordmark } from "@/components/brand";
import { Film } from "@/components/film";
import { Extend } from "@/components/extend";
import { Navigation } from "@/components/navigation";
import { ProductDemo } from "@/components/product-demo";
import { PermissionDemo } from "@/components/permission-demo";
import { InstallOptions } from "@/components/install-options";

const faq = [
  ["Is Unswitch free?", "Yes. Unswitch is open source under the MIT license. Cloud providers may charge for model use. You can also run supported local models on your own hardware."],
  ["Where does my data go?", "Chats, notes, memory and files are stored on your computer. When you use a cloud model or an online tool, permitted information can be sent to that service. A fully offline configuration uses local models and on-device features."],
  ["Can it act without asking?", "By default, changes require your approval. Each connection can be read only, ask first, or allow routine edits. Sensitive changes and moving private data between services can still require approval, depending on your settings."],
  ["Which models can I use?", "Connect ChatGPT, Claude or OpenRouter, or use a supported API key. For offline work, choose a local model that fits your hardware. You can change models during a conversation."],
  ["Can I use it on my phone?", "Yes. With both devices on your Tailscale network, open Privacy and security in Settings and scan the pairing QR code within 60 seconds. Your computer runs the assistant and needs to stay on."],
  ["What happens if I’m away when a task runs?", "A scheduled task uses the model and permissions you chose for it. If a step needs approval, it waits for you to review it."],
  ["Is Unswitch still experimental?", "Yes. Start with read-only access to a folder or account, review the results and expand access when you’re comfortable."],
  ["How can I contribute?", "Try a workflow, report a reproducible issue on GitHub, improve a translation or share a skill. The contribution guide below covers setup and testing."],
  ["Do I need to write code?", "No. Follow the platform’s installation instructions, then use the guided setup to choose a model and connect your tools. Developers can also add skills, plugins and MCP servers."],
];

export default function Home() {
  return (
    <div id="top" className="home-content">
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation />
      <SectionMotion />
      <main id="main">
        <MeetingStory />
        <section id="features" className="product-section"><span id="product" className="anchor-alias" />
          <div className="container"><h2>See Unswitch at work.</h2><ProductDemo /><div className="integration-row">
            <span>Works with</span>
            <ul>
              {[
                ["Gmail", "google-gmail"], ["Outlook", "outlook"], ["Calendar", "google-calendar"],
                ["Slack", "slack-icon"], ["Notion", "notion-icon"], ["Obsidian", "obsidian-icon"],
              ].map(([label, logo]) => (
                <li key={logo}><Image src={`/integrations/${logo}.svg`} alt="" width={24} height={24} />{label}</li>
              ))}
              <li><Icon name="folder" />Local files</li>
            </ul>
          </div>
          <details className="features-more">
            <summary>More ways to use Unswitch <Icon name="plus" /></summary>
            <dl>
              {[
                ["Talk through a draft", "Dictate a note and hear the reply. Whisper transcribes on your device, and Kokoro can read it back offline."],
                ["Schedule a morning brief", "Turn a chat into a weekday routine. Choose its model and decide which steps need your approval."],
                ["Pick up on your phone", "Pair a phone or tablet over Tailscale and continue the conversation running on your computer."],
                ["Work across apps", "Show Unswitch the task on your screen. Press Escape to stop computer control."],
                ["Keep a project together", "Group files, instructions and chats. Turn your notes into a document, slide deck or spreadsheet."],
                ["Review what it remembers", "Inspect saved notes, trace relationships in the memory map and set dates for information to expire."],
                ["Make a chart", "Turn a spreadsheet into a timeline or chart. Export a vector PDF for a report."],
                ["Choose which sites it reads", "Set rules for web search and page access. Review allowed sites and revoke access later."],
              ].map(([title, copy]) => <div key={title}><dt>{title}</dt><dd>{copy}</dd></div>)}
            </dl>
          </details></div>
        </section>
        <Film />
        <section id="security" className="control-section"><span id="control" className="anchor-alias" /><div className="container control-grid"><div className="control-copy"><span className="eyebrow">Security</span><h2>You set<br />the limits.</h2><p>Each connection starts on Ask first. Change the setting to see when Unswitch can archive an email and when it needs your approval.</p><a className="quiet-link" href="https://github.com/unswitch-agent/unswitch/blob/HEAD/SECURITY.md" target="_blank" rel="noreferrer">Read the security model</a></div><PermissionDemo /></div></section>
        <section className="ownership-section container">
          <div className="ownership-heading"><h2>What protects your data?</h2></div>
          <div className="ownership-details">
            <article><h3><Icon name="review" />Permission checks</h3><p>Your computer checks each action against your rules, including requests from plugins. An instruction in an email can’t grant a tool more access.</p></article>
            <article><h3><Icon name="folder" />Isolated code</h3><p>Generated code runs in a separate Linux virtual machine. Your folders aren’t mounted inside it. A local service handles credentials on the model’s behalf.</p></article>
            <article><h3><Icon name="memory" />Memory review</h3><p>Unswitch checks new memories for embedded instructions and secrets before saving them. You can inspect the notes it keeps and remove them.</p></article>
          </div>
        </section>
        <Extend />
        <section id="start" className="get-started"><span id="get-started" className="anchor-alias" /><div className="container start-grid"><div><h2>Set up your assistant.</h2></div><InstallOptions /></div></section>
        <section id="faq" className="questions container"><div><span className="eyebrow">FAQ</span><h2>Common questions</h2><a className="quiet-link" href="https://github.com/unswitch-agent/unswitch/issues">Ask on GitHub ↗</a></div><div className="faq-list">{faq.map(([question, answer]) => <details key={question}><summary>{question}<Icon name="plus" /></summary><p>{answer}</p></details>)}</div></section>
      </main>
      <footer className="site-footer container"><div className="footer-top"><a className="home-link" href="#top"><Wordmark /></a><nav aria-label="Project links"><a href="https://github.com/unswitch-agent/unswitch" target="_blank" rel="noreferrer">GitHub</a><a href="https://github.com/unswitch-agent/unswitch#documentation" target="_blank" rel="noreferrer">Documentation</a><a href="https://github.com/unswitch-agent/unswitch/blob/HEAD/CONTRIBUTING.md" target="_blank" rel="noreferrer">Contribute</a></nav></div><p className="footer-statement">Your assistant.<br />Your computer.<br /><span>Your call.</span></p><div className="footer-bottom"><span>MIT licensed · Experimental software</span><span>Unswitch · © 2026 Mat Velloso</span></div></footer>
    </div>
  );
}
