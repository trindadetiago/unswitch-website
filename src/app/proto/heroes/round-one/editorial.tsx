import Image from "next/image";
export function Editorial(){return (<section className="hero container">
          <p className="hero-kicker">A personal assistant. A little more room for you.</p>
          <h1>
            <span className="hero-opening">A little help.</span>
            <span className="hero-title-row">
              <span className="hero-photo"><Image src="/images/everyday-work.jpg" alt="" fill sizes="(max-width: 620px) 112px, (max-width: 850px) 150px, 210px" priority /></span>
              <span className="hero-closing">A lot more you.</span>
            </span>
          </h1>
          <div className="hero-story">
            <p>Your email, calendar and notes. One assistant to help with the work, while you keep the final say.</p>
            <div className="hero-actions"><a className="button" href="#get-started">Meet your assistant</a><a className="quiet-link" href="#product">See it at work</a></div>
          </div>
          <div className="hero-signoff"><span>On your computer. On your terms.</span><span>Open source · Choose your model</span></div>
        </section>);}
