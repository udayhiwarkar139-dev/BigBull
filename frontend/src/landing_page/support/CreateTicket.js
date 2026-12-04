import React from "react";

function CreateTicket() {
  return (
    <div className="container my-5">
      <div className="row g-4">
        
        <div className="col-lg-8">
          <div className="border rounded p-3 mb-3 d-flex justify-content-between align-items-center bg-white shadow-sm">
            <div className="d-flex align-items-center gap-3">
              <i className="fa fa-plus-circle fs-4 text-primary"></i>
              <span className="fw-medium text-dark">Account Opening</span>
            </div>
            <i className="fa fa-chevron-down text-muted fs-6"></i>
          </div>

          <div className="border rounded p-3 mb-3 d-flex justify-content-between align-items-center bg-white shadow-sm">
            <div className="d-flex align-items-center gap-3">
              <i className="fa fa-user-circle fs-4 text-primary"></i>
              <span className="fw-medium text-dark">Your BigBull Account</span>
            </div>
            <i className="fa fa-chevron-down text-muted fs-6"></i>
          </div>

          <div className="border rounded p-3 mb-3 d-flex justify-content-between align-items-center bg-white shadow-sm">
            <div className="d-flex align-items-center gap-3">
              <i className="fa fa-at fs-4 text-primary"></i>
              <span className="fw-medium text-dark">Kite</span>
            </div>
            <i className="fa fa-chevron-down text-muted fs-6"></i>
          </div>

          <div className="border rounded p-3 mb-3 d-flex justify-content-between align-items-center bg-white shadow-sm">
            <div className="d-flex align-items-center gap-3">
              <i className="fa fa-inr fs-4 text-primary"></i>
              <span className="fw-medium text-dark">Funds</span>
            </div>
            <i className="fa fa-chevron-down text-muted fs-6"></i>
          </div>

          <div className="border rounded p-3 mb-3 d-flex justify-content-between align-items-center bg-white shadow-sm">
            <div className="d-flex align-items-center gap-3">
              <i className="fa fa-bar-chart fs-4 text-primary"></i>
              <span className="fw-medium text-dark">Console</span>
            </div>
            <i className="fa fa-chevron-down text-muted fs-6"></i>
          </div>

          <div className="border rounded p-3 mb-3 d-flex justify-content-between align-items-center bg-white shadow-sm">
            <div className="d-flex align-items-center gap-3">
              <i className="fa fa-circle-thin fs-4 text-primary"></i>
              <span className="fw-medium text-dark">Coin</span>
            </div>
            <i className="fa fa-chevron-down text-muted fs-6"></i>
          </div>
        </div>

        
        <div className="col-lg-4">
          
          <div className="p-3 mb-4 rounded border-start border-4 border-warning bg-light">
            <ul className="list-unstyled mb-0 small lh-lg">
              <li className="mb-2">
                <a href="#" className="text-decoration-underline text-primary">
                  Latest Intraday leverages and Square-off timings
                </a>
              </li>
              <li>
                <a href="#" className="text-decoration-underline text-primary">
                  Surveillance measure on scrips - October 2026
                </a>
              </li>
            </ul>
          </div>

          
          <div className="card border shadow-sm">
            <div className="card-header bg-light border-bottom fw-medium py-2">
              Quick links
            </div>
            <ul className="list-group list-group-flush small">
              <li className="list-group-item py-3">
                <a href="#" className="text-decoration-none text-primary">
                  1. Track account opening
                </a>
              </li>
              <li className="list-group-item py-3">
                <a href="#" className="text-decoration-none text-primary">
                  2. Track segment activation
                </a>
              </li>
              <li className="list-group-item py-3">
                <a href="#" className="text-decoration-none text-primary">
                  3. Intraday margins
                </a>
              </li>
              <li className="list-group-item py-3">
                <a href="#" className="text-decoration-none text-primary">
                  4. Kite user manual
                </a>
              </li>
              <li className="list-group-item py-3">
                <a href="#" className="text-decoration-none text-primary">
                  5. Learn how to create a ticket
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
