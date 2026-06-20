/**
 * Renders the introductory Loader component.
 */
export const Loader = () => `
  <div class="loader">
    <div class="loader-center">
      <div class="loader-d-wrapper">
        <svg class="loader-d" viewBox="0 0 100 100" width="300" height="300">
          <defs>
            <linearGradient id="d-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#246BFD" />
              <stop offset="50%" stop-color="#7000FF" />
              <stop offset="100%" stop-color="#FF007A" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          
          <!-- Stylized background ring -->
          <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="1" />
          
          <!-- Stem and loop of D -->
          <path class="loader-d-stem" d="M 32 20 L 32 80" stroke="url(#d-grad)" stroke-width="12" stroke-linecap="round" pathLength="100" />
          <path class="loader-d-loop" d="M 32 20 C 65 20, 82 35, 82 50 C 82 65, 65 80, 32 80" fill="none" stroke="url(#d-grad)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" pathLength="100" />
        </svg>
      </div>
    </div>
  </div>
`;

