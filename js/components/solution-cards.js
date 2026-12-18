// Component: Solution Cards | /js/components/solution-cards.js

class SolutionCards extends HTMLElement {
  connectedCallback() {
    const root = window.getProjectRoot ? window.getProjectRoot() : '/';
    this.innerHTML = `
    <div class="sol-cards">
      <!-- Predictive Vehicle Intelligence -->
      <div class="sol-card reveal">
        <div class="sol-card-img">
          <img src="${root}assets/images/1a-copy.png" alt="Predictive Vehicle Intelligence" />
        </div>
        <div class="sol-card-body">
          <h3>Predictive Vehicle Intelligence</h3>
          <p>DiagnoX continuously monitors ECU signals to detect subtle changes in vehicle performance before
            they escalate into failures. By analyzing pressure, temperature, and fault trends, the platform
            identifies early mechanical risks and alerts operations teams in time to plan maintenance
            instead of reacting to breakdowns.</p>
          <a href="${root}pages/solutions.html#predictive-intelligence" class="sol-btn">
            <span class="sol-btn-lbl">Explore Predictive Intelligence</span>
            <svg class="sol-btn-arrow" width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg" style="transform: rotate(-90deg);">
              <path d="M6.5 1V12M1 6.5L6.5 12L12 6.5" stroke="#757575" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
      </div>
      <!-- Fleet Operations Intelligence -->
      <div class="sol-card reveal">
        <div class="sol-card-img">
          <img src="${root}assets/images/b3-copy.png" alt="Fleet Operations Intelligence" />
        </div>
        <div class="sol-card-body">
          <h3>Fleet Operations Intelligence</h3>
          <p>DiagnoX provides real-time visibility and control across fleet operations beyond vehicle health.
            From fuel usage and GPS location to driver behaviour and trip activity, the platform keeps teams
            informed while geo-fencing and over-speed alerts help maintain safety, compliance, and
            operational discipline.</p>
          <a href="${root}pages/solutions.html#operations-intelligence" class="sol-btn">
            <span class="sol-btn-lbl">Explore Operations Intelligence</span>
            <svg class="sol-btn-arrow" width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg" style="transform: rotate(-90deg);">
              <path d="M6.5 1V12M1 6.5L6.5 12L12 6.5" stroke="#757575" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </div>
    `;
  }
}
customElements.define('solution-cards', SolutionCards);
