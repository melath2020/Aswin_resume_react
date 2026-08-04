export function PdfSection() {
  return (
    <section className="pdf-section">
      <div className="container">
        <div className="txt-pdf">
          <p>Download my Updated Resume Here.</p>
          <a href="/assets/Resume/AswinSResume.pdf" download>
            <button className="btn-pdf">
              <i className="fa-solid fa-download" />
              &nbsp; Pdf Resume
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}
