import "./PlatformDiagram.css";

function Node({ x, y, w, h, title, sub }) {
  return (
    <g className="pd-node">
      <rect x={x} y={y} width={w} height={h} rx="14" />
      <text className="pd-title" x={x + w / 2} y={y + h / 2 - (sub ? 4 : -6)} textAnchor="middle">
        {title}
      </text>
      {sub && (
        <text className="pd-sub" x={x + w / 2} y={y + h / 2 + 18} textAnchor="middle">
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ d, label, lx, ly }) {
  return (
    <g>
      <path className="pd-arrow" d={d} markerEnd="url(#pd-head)" />
      {label && (
        <text className="pd-label" x={lx} y={ly} textAnchor="middle">
          {label}
        </text>
      )}
    </g>
  );
}

// Architecture of the recruitment platform, drawn with theme variables so it works in dark and light.
export default function PlatformDiagram() {
  return (
    <svg
      className="pd"
      viewBox="0 0 1000 625"
      role="img"
      aria-label="Architecture diagram. Applicants use a public website that talks to the agency API. Agency staff use an admin dashboard on the same API. Approved applicants are pushed to the client API by signed requests, and the client's reviewers use their own hub. Decisions return to the agency API by signed callback. Each side has its own database and private file storage."
    >
      <defs>
        <marker
          id="pd-head"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path className="pd-head" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <g className="pd-zone">
        <rect x="245" y="40" width="330" height="545" rx="22" />
        <text className="pd-zone-label" x="410" y="76" textAnchor="middle">
          AGENCY (3DEES)
        </text>
      </g>
      <g className="pd-zone">
        <rect x="685" y="40" width="300" height="545" rx="22" />
        <text className="pd-zone-label" x="835" y="76" textAnchor="middle">
          CLIENT (ECO GREEN)
        </text>
      </g>

      <text className="pd-who" x="115" y="236" textAnchor="middle">
        Applicants
      </text>
      <Node x={30} y={252} w={170} h={92} title="Public website" sub="React 19 and Vite" />

      <Node
        x={270}
        y={104}
        w={280}
        h={84}
        title="Admin dashboard"
        sub="React, admin and superadmin roles"
      />
      <Node
        x={270}
        y={252}
        w={280}
        h={110}
        title="Agency API"
        sub="Express, email one-time codes, outbox"
      />
      <Node x={270} y={448} w={130} h={92} title="PostgreSQL" sub="Raw SQL, audit trail" />
      <Node x={420} y={448} w={130} h={92} title="Private files" sub="Signed URLs" />

      <Node x={710} y={104} w={250} h={84} title="Applicant hub" sub="TanStack Start, reviewers" />
      <Node
        x={710}
        y={252}
        w={250}
        h={110}
        title="Client API"
        sub="Express, cookie sessions, workers"
      />
      <Node x={710} y={448} w={115} h={92} title="PostgreSQL" sub="Own database" />
      <Node x={845} y={448} w={115} h={92} title="Private files" sub="Own storage" />

      <Arrow d="M200 298 L268 298" label="apply" lx={234} ly={288} />
      <Arrow d="M410 188 L410 250" label="REST and JWT" lx={470} ly={224} />
      <Arrow d="M335 362 L335 446" />
      <Arrow d="M485 362 L485 446" />
      <Arrow d="M835 188 L835 250" label="session cookie" lx={905} ly={224} />
      <Arrow d="M770 362 L770 446" />
      <Arrow d="M902 362 L902 446" />

      <Arrow d="M552 284 L708 284" label="Signed push" lx={630} ly={272} />
      <Arrow d="M708 332 L552 332" label="Signed decision" lx={630} ly={358} />

      <line className="pd-divider" x1="630" y1="400" x2="630" y2="585" />
      <text className="pd-note" x="630" y="472" textAnchor="middle">
        No shared
      </text>
      <text className="pd-note" x="630" y="492" textAnchor="middle">
        database
      </text>
    </svg>
  );
}
