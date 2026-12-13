export function Film() {
  return (
    <section className="film" id="video" aria-labelledby="film-title">
      <div className="container">
        <div className="film-heading">
          <h2 id="film-title">Meet Unswitch.</h2>
          <a href="https://www.youtube.com/watch?v=9-x7w2LLVQg" target="_blank" rel="noopener">
            YouTube
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5M14 3h7v7M21 3 10 14" />
            </svg>
          </a>
        </div>
        <iframe
          title="Unswitch: An open source agent for humans"
          src="https://www.youtube-nocookie.com/embed/9-x7w2LLVQg?rel=0&playsinline=1"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    </section>
  );
}
