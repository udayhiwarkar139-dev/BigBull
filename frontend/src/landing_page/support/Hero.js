import React from "react";

function Hero() {
  return (
    <section className="bg-light border-bottom py-5">
      <div className="container">
        {/* Top bar: Title and Button */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-normal fs-3 m-0">Support Portal</h2>
          <button className="btn btn-primary px-3 py-2 fw-medium">
            My tickets
          </button>
        </div>

        {/* Search input bar */}
        <div className="row">
          <div className="col-12">
            <div className="input-group input-group-lg shadow-sm">
              <span className="input-group-text bg-white border-end-0 text-muted">
                <i className="fa fa-search" aria-hidden="true"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0 fs-6 py-3"
                placeholder="Eg: How do I open my account, How do I activate F&O..."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;