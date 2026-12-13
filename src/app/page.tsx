import "./home.css";
import { SectionMotion } from "@/components/section-motion";
import "./proto/directions/directions.css";
import { MeetingStory } from "@/components/meeting-story";
import Image from "next/image";
import { Icon, Wordmark } from "@/components/brand";
import { Navigation } from "@/components/navigation";
import { ProductDemo } from "@/components/product-demo";
import { PermissionDemo } from "@/components/permission-demo";
import { InstallOptions } from "@/components/install-options";

const faq = [
  ["Is Unswitch free?", "Yes. Unswitch is open source under the MIT license. Cloud providers may charge for model use. You can also run supported local models on your own hardware."],
  ["Where does my data go?", "Chats, notes, memory and files are stored on your computer. When you use a cloud model or an online tool, permitted information can be sent to that service. A fully offline configuration uses local models and on-device features."],
  ["Can it act without asking?", "By default, changes require your approval. Each connection can be read only, ask first, or allow routine edits. Sensitive changes and moving private data between services can still require approval, depending on your settings."],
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
        <section id="product" className="product-section">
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
          </div></div>
        </section>
        <section id="control" className="control-section"><div className="container control-grid"><div className="control-copy"><span className="eyebrow">Permissions</span><h2>You set<br />the limits.</h2><p>Choose what each connection can read or change. Try archiving the same emails with different permissions.</p><a className="quiet-link" href="https://github.com/unswitch-agent/unswitch/blob/HEAD/SECURITY.md" target="_blank" rel="noreferrer">Read the security model</a></div><PermissionDemo /></div></section>
        <section className="ownership-section container"><div className="ownership-heading"><span className="eyebrow">Open source · MIT license</span><h2>What stays in your hands?</h2></div><div className="ownership-details"><article><h3><Icon name="folder" />Your files and memory</h3><p>Chats, files, notes and memory are stored on your computer. With a cloud model, you control which context it can receive.</p></article><article><h3><Icon name="memory" />Your choice of model</h3><p>Connect a supported cloud provider or use a local model. Change your setup as your needs change.</p></article><article><h3><Icon name="document" />The code that runs it</h3><p>Read the source, review the memory, add a skill. Unswitch is open source under the MIT license.</p></article></div></section>
        <section id="get-started" className="get-started"><div className="container start-grid"><div><h2>Set up your assistant.</h2></div><InstallOptions /></div></section>
        <section className="questions container"><div><h2>Common questions</h2></div><div className="faq-list">{faq.map(([question, answer]) => <details key={question}><summary>{question}<Icon name="plus" /></summary><p>{answer}</p></details>)}</div></section>
      </main>
      <footer className="site-footer container"><div className="footer-top"><a className="home-link" href="#top"><Wordmark /></a><nav aria-label="Project links"><a href="https://github.com/unswitch-agent/unswitch" target="_blank" rel="noreferrer">GitHub</a><a href="https://github.com/unswitch-agent/unswitch#documentation" target="_blank" rel="noreferrer">Documentation</a><a href="https://github.com/unswitch-agent/unswitch/blob/HEAD/CONTRIBUTING.md" target="_blank" rel="noreferrer">Contribute</a></nav></div><p className="footer-statement">Your assistant.<br />Your computer.<br /><span>Your call.</span></p><div className="footer-bottom"><span>MIT licensed · Experimental software</span><span>Unswitch · © 2026 Mat Velloso</span></div></footer>
    </div>
  );
}
