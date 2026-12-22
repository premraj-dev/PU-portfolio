import { useScrollReveal } from '../hooks/useScrollReveal';

export default function NeuralVisualization() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.1, '0px', false);

  return (
    <figure
      ref={ref}
      className={`neural-visual ${isVisible ? 'is-visible' : ''}`}
      aria-hidden="true"
    >
      <svg className="neural-visual__svg" viewBox="0 0 560 500" fill="none">
        <defs>
          <radialGradient id="neural-core" cx="0" cy="0" r="1" gradientTransform="matrix(0 56 -56 0 280 250)" gradientUnits="userSpaceOnUse">
            <stop stopColor="rgb(var(--color-accent))" stopOpacity=".24" />
            <stop offset="1" stopColor="rgb(var(--color-accent))" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="neural-link" x1="120" y1="110" x2="440" y2="370" gradientUnits="userSpaceOnUse">
            <stop stopColor="rgb(var(--color-accent))" />
            <stop offset="1" stopColor="rgb(var(--color-accent-secondary))" />
          </linearGradient>
        </defs>

        <circle cx="280" cy="250" r="94" fill="url(#neural-core)" />

        <g className="neural-visual__orbit neural-visual__orbit--outer">
          <ellipse cx="280" cy="250" rx="211" ry="151" transform="rotate(-22 280 250)" className="neural-visual__ring" />
          <circle cx="491" cy="250" r="4.5" className="neural-visual__satellite" />
        </g>
        <g className="neural-visual__orbit neural-visual__orbit--inner">
          <ellipse cx="280" cy="250" rx="159" ry="103" transform="rotate(32 280 250)" className="neural-visual__ring neural-visual__ring--inner" />
          <circle cx="439" cy="250" r="3.5" className="neural-visual__satellite neural-visual__satellite--secondary" />
        </g>

        <g stroke="url(#neural-link)" strokeWidth="1.25" className="neural-visual__connections">
          <path d="M280 250 142 145" className="neural-visual__link neural-visual__flow" />
          <path d="m280 250-115 119" className="neural-visual__link neural-visual__flow neural-visual__flow--delay-1" />
          <path d="m280 250 132-118" className="neural-visual__link neural-visual__flow neural-visual__flow--delay-2" />
          <path d="m280 250 145 75" className="neural-visual__link neural-visual__flow neural-visual__flow--delay-3" />
          <path d="m142 145 78-74m-78 74-43 105m43-105 91 54m-68 174 120 51m-120-51 49-120m-49 120-73-1m247-236 62-54m-62 54 92 34m-92-34-36 118m49 75 79-83m-79 83-98 45m177-128 36-90m-36 90-52-43" className="neural-visual__link" />
        </g>

        <g className="neural-visual__nodes">
          <circle cx="280" cy="250" r="29" className="neural-visual__core-halo" />
          <circle cx="280" cy="250" r="14" className="neural-visual__core" />
          <circle cx="280" cy="250" r="5" className="neural-visual__core-center" />
          <circle cx="142" cy="145" r="7" className="neural-visual__node neural-visual__node--bright" />
          <circle cx="99" cy="250" r="4" className="neural-visual__node" />
          <circle cx="220" cy="71" r="4.5" className="neural-visual__node neural-visual__node--bright" />
          <circle cx="233" cy="199" r="5" className="neural-visual__node" />
          <circle cx="165" cy="369" r="7" className="neural-visual__node neural-visual__node--bright" />
          <circle cx="285" cy="420" r="4.5" className="neural-visual__node" />
          <circle cx="412" cy="132" r="7" className="neural-visual__node neural-visual__node--bright" />
          <circle cx="474" cy="166" r="4" className="neural-visual__node" />
          <circle cx="448" cy="325" r="6" className="neural-visual__node neural-visual__node--bright" />
          <circle cx="350" cy="295" r="4" className="neural-visual__node" />
          <circle cx="327" cy="368" r="4" className="neural-visual__node neural-visual__node--bright" />
        </g>
      </svg>
    </figure>
  );
}
