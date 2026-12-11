// All site content lives here, so updating the portfolio means editing one file.

export const GH = 'https://github.com/yashhhhapexxxx'

export const profile = {
  first: 'Yash',
  full: 'Yash Singh',
  role: ['WEB3', 'ENTHUSIAST'],
  avatar: '/github-avatar.jpg',
  status: 'Building',
  school: 'IIT Roorkee',
}

export const socials = [
  { label: 'GitHub', href: GH, icon: 'github' },
  { label: 'X / Twitter', href: 'https://x.com/YashSingh166431', icon: 'x' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yash-singh-17067b410/', icon: 'linkedin' },
  { label: 'Telegram', href: 'https://t.me/Yashlm1', icon: 'telegram' },
  { label: 'Discord', href: 'https://discord.com/users/yashyt015953', icon: 'discord' },
  { label: 'YouTube', href: 'https://www.youtube.com/@YashSingh-eo4ei', icon: 'youtube' },
]

// Inline tech pills in the hero paragraph. `c` is the pill's dot colour.
export const tech = {
  Solidity: '#a8a8ff',
  Rust: '#f0835a',
  Anchor: '#7dd3fc',
  Foundry: '#f5c451',
  'Uniswap V4': '#ff4fb8',
  Pyth: '#c084fc',
  Solana: '#14f195',
  Monad: '#836ef9',
  NEAR: '#e7e7e7',
  'ERC-4337': '#60a5fa',
  Alloy: '#fb923c',
  TypeScript: '#3b82f6',
  'Next.js': '#e7e7e7',
  Python: '#facc15',
  Pinocchio: '#a3e635',
}

/* ------------------------------ achievements ------------------------------ */

export const highlight = {
  kicker: 'ETHGlobal · Winner',
  title: 'Won ETHGlobal with GPUPool',
  body:
    'GPUPool (RAMX) pools the idle memory of everyday Apple and NVIDIA laptops into one shared AI cloud. Nearby machines each hold a slice of a model’s layers and together serve a model none of them could load alone, with every payment, payout and agent budget settled on chain.',
  href: `${GH}/RAMX`,
  live: 'https://ramx-eight.vercel.app',
}

export const journey = [
  {
    org: 'ETHGlobal',
    role: 'Hackathon Winner · GPUPool',
    when: '2026',
    where: 'Hackathon',
    badge: '🏆',
    tags: ['NEAR', 'x402', 'TypeScript', 'Rust'],
    points: [
      'Won with GPUPool: laptops pool their memory and serve one large model together',
      'OpenAI-compatible gateway with per-request USDC payments over x402',
      'Signed ledger events, Merkle payouts and agent budget contracts on chain',
    ],
    accent: '#c6f432',
  },
  {
    org: 'Rektoff',
    role: 'Security Bootcamp · Cohort 7',
    when: '2026',
    where: 'Remote',
    badge: '🛡️',
    tags: ['Rust', 'Solana', 'Anchor', 'Auditing'],
    points: [
      'Selected for Cohort 7 of the Rektoff Solana Rust Security Bootcamp',
      'Breaking real exploits and vulnerable programs, then writing audit-style findings',
      'Account validation, CPI safety, PDA and signer checks in Anchor and native Rust',
    ],
    accent: '#fb923c',
  },
  {
    org: 'Uniswap Hook Incubator',
    role: 'UHI 11 · Cohort',
    when: '2026',
    where: 'Atrium Academy',
    badge: '🦄',
    img: '/UHI.png',
    tags: ['Uniswap V4', 'Solidity', 'Foundry'],
    points: [
      'Selected for Uniswap Hook Incubator 11 to build production-grade v4 hooks',
      'Shipped AvengeHook (MEV capture for LPs) and HookShield (risk-weighted dynamic fees)',
    ],
    accent: '#ff4fb8',
  },
  {
    org: 'Solana Fall School',
    role: 'Graduate',
    when: '2026',
    where: 'Remote',
    img: '/SOLANA .png',
    tags: ['Anchor', 'Pinocchio', 'Token-2022'],
    points: [
      'Escrows, vaults, transfer hooks and Metaplex Core assignments, all submitted as PRs',
      'Built BackStop Protocol and ArbSwap, a managed market-making vault',
    ],
    accent: '#14f195',
  },
  {
    org: 'Monad Open Source (MOST)',
    role: 'Contributor',
    when: '2026',
    where: 'Remote',
    img: '/MONAD .png',
    tags: ['Rust', 'TypeScript', 'Monad'],
    points: [
      'Selected for the Monad Open Source Program',
      'Merged PRs into NAD Agent, PuddleSwap and Monad-Monitor',
    ],
    accent: '#836ef9',
  },
  {
    org: 'BlocSoc IITR',
    role: 'Member · Plexus contributor',
    when: '2026',
    where: 'IIT Roorkee',
    badge: '⛓️',
    tags: ['Rust', 'EIP-7928'],
    points: [
      'Built most of the Plexus dep-graph crate, from scaffold to block analytics',
      'Dependency graphs, critical-path scheduling and parallelism metrics for EIP-7928',
    ],
    accent: '#34d399',
  },
]

export const honours = [
  { big: '2×', small: 'IOQM qualified, top 5% in state' },
  { big: 'U-16', small: 'State Football Championship' },
  { big: 'IITR', small: 'Sophomore, IIT Roorkee' },
]

/* -------------------------------- projects -------------------------------- */

export const flagship = [
  {
    name: 'GPUPool',
    alias: 'RAMX',
    award: 'ETHGlobal Winner',
    tagline: 'Pool the laptops. Split the model. Settle it on chain.',
    summary:
      'Turns the idle memory of everyday laptops into one shared AI cloud. A gateway routes each request to a pool of machines that each hold a slice of the model, bills it honestly, and records every payment, payout and agent budget on chain. Agents pay per request in USDC with x402 and a guarded agent is held to a budget by a contract it cannot override.',
    stack: ['TypeScript', 'Rust', 'NEAR', 'x402', 'TEE'],
    stats: ['490+ tests', '25-agent swarm', '3 on-chain cycles'],
    links: [
      { label: 'Live', href: 'https://ramx-eight.vercel.app' },
      { label: 'Source', href: `${GH}/RAMX` },
    ],
    accent: '#c6f432',
  },
  {
    name: 'Atomis',
    tagline: 'Perpetual futures on 201 US housing markets, with rent paid as funding.',
    summary:
      'Go long or short any US city with up to 5× leverage, earn its rental yield while you hold and bet on every monthly housing print. Homeowners can hedge the house they live in. Four Anchor programs, a Paradigm pm-AMM for prints and an LP vault instead of an order book.',
    stack: ['Rust', 'Anchor', 'Solana', 'pm-AMM', 'Next.js'],
    stats: ['4 programs', '101 Rust tests', '26 yrs of data'],
    links: [
      { label: 'Live', href: 'https://atomis-gray.vercel.app' },
      { label: 'Demo', href: 'https://www.youtube.com/watch?v=WmmqzA8KIvU' },
      { label: 'Source', href: `${GH}/ATOMIS` },
    ],
    accent: '#e0b45c',
  },
  {
    name: 'Verity',
    tagline: 'A local LLM drives an Ethereum wallet without ever seeing an address.',
    summary:
      'A natural-language layer between a local LLM and an Ethereum wallet. The model reasons only over placeholders, so it cannot leak an address, token contract or counterparty it never held, and cannot name a payee the user did not name. A trusted privacy layer masks the request, the untrusted model emits schema-checked intents, and an NLI entailment check runs before the only code that reads the vault turns placeholders back into values.',
    stack: ['Python', 'vLLM', 'GLiNER', 'NLI', 'Ethereum'],
    stats: ['262 tests', 'model treated as compromised', 'local-only inference'],
    links: [],
    note: 'Private repo',
    accent: '#22d3ee',
  },
  {
    name: 'GhostBundler',
    tagline: 'Adversarial preflight firewall for ERC-4337 / ERC-6900 accounts.',
    summary:
      'Sits in front of a bundler, builds an authority graph of which validator reaches which selector, simulates each UserOperation against Anvil and only then signs an on-chain verifiable Risk Permit. Catches the ERC-6900 privilege-amplification trap before it hits chain.',
    stack: ['Rust', 'Solidity', 'ERC-4337', 'ERC-6900', 'Alloy'],
    stats: ['26 Rust tests', '24 Foundry tests'],
    links: [{ label: 'Source', href: `${GH}/GhostBundler` }],
    accent: '#a78bfa',
  },
  {
    name: 'AvengeHook',
    tagline: 'A Uniswap V4 hook that turns MEV into LP revenue.',
    summary:
      'When a swap executes far from the Pyth price, AvengeHook captures part of the arbitrage and donates it to LPs. Confidence-band checks, capped captures and fail-open on oracle failure, with a Rust CLI for deploys and keepers.',
    stack: ['Solidity', 'Uniswap V4', 'Pyth', 'Foundry', 'Rust'],
    stats: ['70% capture', '80% to LPs'],
    links: [{ label: 'Source', href: `${GH}/AvengeHook` }],
    accent: '#ff4fb8',
  },
  {
    name: 'ArbSwap',
    tagline: 'Next-generation AMM on Solana.',
    summary:
      'AMM pooled capital with propAMM-style active quoting and one promise: the price you are quoted is the price you get. Python reference, Rust keeper and Anchor program share one bit-exact fixed-point core.',
    stack: ['Solana', 'Anchor', 'Rust', 'Python', 'Pyth'],
    stats: ['bit-exact math', 'pre-registered sims'],
    links: [{ label: 'Source', href: `${GH}/ArbSwap` }],
    accent: '#38bdf8',
  },
  {
    name: 'HookShield',
    tagline: 'Adaptive, risk-weighted fees for Uniswap V4 pools.',
    summary:
      'Replaces a static fee tier with a fee computed at execution time from volatility, inventory skew and oracle divergence. Modular signal, risk and policy contracts, deployed on Sepolia with fuzz-tested math.',
    stack: ['Solidity', 'Uniswap V4', 'Foundry'],
    stats: ['0.30–1.20% fees', 'live on Sepolia'],
    links: [{ label: 'Source', href: `${GH}/HookShield` }],
    accent: '#facc15',
  },
  {
    name: 'Vantage',
    tagline: 'Transaction intelligence for Monad.',
    summary:
      'Deterministic pre-sign analysis, explainable AI, autonomous contract monitoring and transparent trust scoring, so users sign with evidence instead of hope.',
    stack: ['Monad', 'Solidity', 'TypeScript'],
    stats: ['pre-sign analysis'],
    links: [
      { label: 'Live', href: 'https://vantage-two-iota.vercel.app/' },
      { label: 'Source', href: `${GH}/VANTAGE` },
    ],
    accent: '#d946ef',
  },
  {
    name: 'BackStop Protocol',
    tagline: 'Permissionless underwriting for Solana fundraisers.',
    summary:
      'A fundraiser that misses its target enters a 7-day underwriting phase. Anyone can fill the shortfall for a bonding-curve-priced claim the maker repays later.',
    stack: ['Rust', 'Anchor', 'Solana', 'SPL'],
    stats: ['7-day backstop'],
    links: [{ label: 'Source', href: `${GH}/BackStop-Protocol` }],
    accent: '#84cc16',
  },
]

export const archive = [
  { name: 'StructuralGeoLab', desc: 'Learn structural geology by moving it: interactive folds, faults and maps.', stack: ['TypeScript'], when: 'Nov 2026' },
  { name: 'CampusGeoQuest', desc: 'A 10-station QR treasure hunt web app for campus.', stack: ['TypeScript'], when: 'Nov 2026' },
  { name: 'MYCHAIN', desc: 'A blockchain from scratch in Rust.', stack: ['Rust'], when: 'Aug 2026' },
  { name: 'MyAAVE', desc: 'A simplified lending protocol built on Aave V3’s core ideas.', stack: ['Solidity'], when: 'Aug 2026' },
  { name: 'UNIV3', desc: 'My own implementation of Uniswap V3.', stack: ['Solidity'], when: 'Aug 2026' },
  { name: 'CURVESTABLESWAP', desc: 'Curve StableSwap invariant, rebuilt.', stack: ['Solidity'], when: 'Aug 2026' },
  { name: 'Account-Abstraction-WALLET', desc: 'ERC-4337 smart account wallet.', stack: ['Solidity'], when: 'Aug 2026' },
  { name: 'simple-amm', desc: 'Uniswap V2-style AMM: Factory, Pair, Router and CREATE2 pairs.', stack: ['Solidity'], when: 'Aug 2026' },
  { name: 'BALANCER-V2', desc: 'An implementation of Balancer V2.', stack: ['Solidity'], when: 'Jul 2026' },
  { name: 'FOUNDRY-DEFI-DSC-STABLECOIN', desc: 'Over-collateralized decentralized stablecoin.', stack: ['Solidity', 'Foundry'], when: 'Jun 2026' },
  { name: 'SeatSwap', desc: 'NFT ticketing with peer-to-peer resale and on-chain ownership.', stack: ['Solidity'], when: 'Apr 2026' },
  { name: 'DiviSafe', desc: 'On-chain dividend declaration, governance and payout.', stack: ['Solidity'], when: 'Jan 2026' },
  { name: 'PULSE', desc: 'Crypto dashboard with markets and portfolio views.', stack: ['Next.js'], when: 'Mar 2026' },
].map((p) => ({ ...p, href: `${GH}/${p.name}` }))

/* ------------------------------ open source ------------------------------- */
// status: merged | open | closed ; kind: pr | issue
//
// These groups give each project its name and blurb. The PRs and issues inside
// them are fetched live from GitHub (see src/github.js), so new PRs and merges
// show up on their own. The `items` below are only a saved snapshot, shown when
// GitHub can't be reached. A repo that matches no group gets a group of its own.

const pr = (repo, num, title, status) => ({
  repo,
  kind: 'pr',
  num,
  title,
  status,
  href: `https://github.com/${repo}/pull/${num}`,
})
const issue = (repo, num, title) => ({
  repo,
  kind: 'issue',
  num,
  title,
  status: 'issue',
  href: `https://github.com/${repo}/issues/${num}`,
})

export const openSource = [
  {
    name: 'Plexus',
    org: 'BlocSoc-iitr',
    repo: 'BlocSoc-iitr/Plexus',
    tag: 'EIP-7928 block access lists · Rust',
    summary:
      'BlocSoc IITR’s pipeline for EIP-7928 block access lists. I built most of the dep-graph crate, from the scaffold to dependency edges, scheduling strategies and block analytics.',
    items: [
      pr('BlocSoc-iitr/Plexus', 63, 'Block-level read analytics module', 'open'),
      pr('BlocSoc-iitr/Plexus', 60, 'Track cancelled trace-fetch tasks in TraceFetchSummary', 'merged'),
      pr('BlocSoc-iitr/Plexus', 58, 'Expose RpcClient::with_config as a public constructor', 'merged'),
      pr('BlocSoc-iitr/Plexus', 53, 'Optimize EIP-7928 BAL memory allocation with Arc', 'merged'),
      pr('BlocSoc-iitr/Plexus', 46, 'Critical path and Greedy/OLS scheduling strategies', 'merged'),
      pr('BlocSoc-iitr/Plexus', 42, 'BlockMetrics and compute_metrics() parallelism stats', 'merged'),
      pr('BlocSoc-iitr/Plexus', 34, 'Dependency graph builder: WAW / RAW / WAR edges', 'merged'),
      pr('BlocSoc-iitr/Plexus', 25, 'Scaffold dep-graph crate and DepGraph wrapper', 'merged'),
      pr('BlocSoc-iitr/Plexus', 62, 'BAL read analytics (superseded by #63)', 'closed'),
    ],
  },
  {
    name: 'NAD Agent',
    org: 'portdeveloper',
    repo: 'portdeveloper/nad-agent',
    tag: 'Local AI agent · Tether QVAC + WDK · Monad',
    summary:
      'A fully local AI agent with a gasless self-custodial wallet on Monad. I work on the wallet-tool layer: NFT actions, tool-schema drift guards and keeping built-in tools alive next to MCP servers.',
    items: [
      pr('portdeveloper/nad-agent', 120, 'Keep built-in wallet tools working with an MCP server connected', 'merged'),
      pr('portdeveloper/nad-agent', 113, 'Declare transfer_nft.fromAddress in getToolDefinitions', 'merged'),
      pr('portdeveloper/nad-agent', 58, 'Add get_nfts and an ERC-721 transfer action', 'merged'),
      issue('portdeveloper/nad-agent', 118, 'Connecting an MCP server silently disables every built-in wallet tool'),
      issue('portdeveloper/nad-agent', 112, 'getToolDefinitions omits transfer_nft.fromAddress'),
      issue('portdeveloper/nad-agent', 111, 'Balance and NFT reads throw a raw ethers checksum error'),
    ],
  },
  {
    name: 'PuddleSwap',
    org: 'portdeveloper',
    repo: 'portdeveloper/puddleswap',
    tag: 'Static no-backend DEX · Monad testnet',
    summary:
      'A DEX that runs entirely from RPC calls, with star routing through core tokens so any pooled token trades against any other.',
    items: [
      pr('portdeveloper/puddleswap', 31, 'Block native MON swaps until balance and gas estimate check out', 'merged'),
      pr('portdeveloper/puddleswap', 30, 'SeedCorePools: mint seed USDT to the broadcaster', 'merged'),
      pr('portdeveloper/puddleswap', 23, 'Unlimited approval toggle for repeat swappers', 'merged'),
      issue('portdeveloper/puddleswap', 27, 'CI compiles unpinned dependency HEAD with ffi = true'),
      issue('portdeveloper/puddleswap', 26, 'Full-balance native MON swap cannot pay gas'),
      issue('portdeveloper/puddleswap', 25, 'SeedCorePools mints to LP_OWNER but spends from the broadcaster'),
    ],
  },
  {
    name: 'Monad-Monitor',
    org: 'portdeveloper',
    repo: 'portdeveloper/monad-monitor',
    tag: 'Rust node monitoring TUI',
    summary:
      'Monitors Monad nodes over JSON-RPC. I replaced hand-rolled hex parsing and request matching with alloy types.',
    items: [
      pr('portdeveloper/monad-monitor', 84, 'Clamp the gas bar for a block that spends more than its limit', 'open'),
      pr('portdeveloper/monad-monitor', 52, 'Use alloy types for RPC hex parsing and request matching', 'merged'),
      issue('portdeveloper/monad-monitor', 62, '--network never reaches the TUI header badge'),
      issue('portdeveloper/monad-monitor', 51, 'Replace hand-rolled JSON-RPC parsing with alloy'),
    ],
  },
  {
    name: 'Reth',
    org: 'paradigmxyz',
    repo: 'paradigmxyz/reth',
    tag: 'Ethereum execution client · Rust',
    summary: 'Fixes proposed to Paradigm’s Rust Ethereum client.',
    items: [
      pr('paradigmxyz/reth', 28161, 'Set London transition base fee and gas limit', 'closed'),
      pr('paradigmxyz/reth', 28154, 'Restrict permissions of stored secrets', 'closed'),
    ],
  },
  {
    name: 'Morpho Blue Liquidation Bot',
    org: 'morpho-org',
    repo: 'morpho-org/morpho-blue-liquidation-bot',
    tag: 'Liquidations · Flashbots',
    summary: 'Fixing Flashbots bundle submission so liquidations actually land on chain.',
    items: [
      pr('morpho-org/morpho-blue-liquidation-bot', 115, 'Encode calldata and attach gasPrice to the bundle transaction', 'open'),
    ],
  },
  {
    name: 'Balancer V3',
    org: 'balancer',
    repo: 'balancer/balancer-v3-monorepo',
    tag: 'Swap routing · Solidity',
    summary: 'A buffer-backed underlying router for Balancer V3’s vault-centric architecture.',
    items: [pr('balancer/balancer-v3-monorepo', 1666, 'Buffer underlying router (+671 lines)', 'closed')],
  },
  {
    name: 'Solana Fall School',
    org: 'decentra1ized · ASCorreia',
    repo: 'decentra1ized/solana-fall-pescrow',
    // every course repo, including ones added later
    match: (r) => /solana-fall|fall-school|anchor-fundraiser/i.test(r),
    tag: 'Anchor · Pinocchio · Token-2022',
    summary: 'Cohort assignments shipped as pull requests to the course repos.',
    items: [
      pr('JavierBonill4/anchor-fundraiser', 53, 'Permissionless underwriting / backstop market', 'open'),
      pr('decentra1ized/solana-fall-fundraiser-codama', 10, 'Codama client verified against the Anchor client', 'open'),
      pr('decentra1ized/solana-fall-pescrow', 45, 'All three escrow challenges in Pinocchio 0.11', 'open'),
      pr('decentra1ized/solana-fall-transfer-hook', 72, 'Transfer Hook challenges 1–4 with a Token-Mover CPI program', 'open'),
      pr('decentra1ized/solana-fall-t22-escrow', 72, '5-minute timelock on escrow cancel', 'open'),
      pr('ASCorreia/fall-school-metaplex-core', 52, 'Soulbound NFT, Anchor CPI program, print editions', 'open'),
      pr('ASCorreia/solana-fall-vault', 49, 'Max withdraw limit with tests', 'open'),
    ],
  },
]

// The saved snapshot as one flat list, used until (or unless) GitHub answers.
export const ossSnapshot = openSource.flatMap((g) => g.items)
