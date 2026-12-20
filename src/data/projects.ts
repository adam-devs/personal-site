export interface Project {
  slug: string;
  name: string;
  year: string;
  blurb: string;
  tags: string[];
  /** Post in src/content/writing that tells the story, if any. */
  post?: string;
  repo?: string;
  featured?: boolean;
}

// Order = display order. `featured` ones appear on the home page.
export const projects: Project[] = [
  {
    slug: 'window-seat',
    name: 'WindowSeat',
    year: '2026',
    blurb:
      'A lightweight live flight tracker. Draw a box on the map and watch the aircraft inside it glide between feed updates.',
    tags: ['React', 'TypeScript', 'Leaflet', 'OpenSky'],
    post: 'window-seat',
    repo: 'https://github.com/adam-devs/window-seat',
    featured: true,
  },
  {
    slug: 'dss',
    name: 'Retro, a distributed systems simulator',
    year: '2024',
    blurb:
      'A lightweight Scala/Akka library for writing distributed algorithms as simulations, plus a web dashboard to replay every message step by step.',
    tags: ['Scala', 'Akka', 'React', 'Tailwind'],
    post: 'distributed-systems-simulator',
    featured: true,
  },
  {
    slug: 'stablecoin',
    name: 'RCoin, an auditable stablecoin',
    year: '2023',
    blurb:
      'Third-year group project: a real-time auditable stablecoin for Eswatini, demoed to the Minister of Finance. Scored 90%.',
    tags: ['Mobile', 'Blockchain', 'Group project'],
    post: 'stablecoin-for-eswatini',
    repo: 'https://github.com/adam-devs/R-Coin',
    featured: true,
  },
  {
    slug: 'multi-paxos',
    name: 'Multi-Paxos',
    year: '2023',
    blurb:
      'A replicated banking service built on Multi-Paxos, following “Paxos Made Moderately Complex”.',
    tags: ['Elixir', 'Distributed algorithms'],
    repo: 'https://github.com/adam-devs/Multi-Paxos',
    featured: true,
  },
  {
    slug: 'fuzzer',
    name: 'SAT solver fuzzer',
    year: '2024',
    blurb: 'A coverage-guided fuzzer that hunts for crashes and undefined behaviour in C SAT solvers.',
    tags: ['C++', 'Software reliability'],
    repo: 'https://github.com/adam-devs/Fuzzer',
  },
  {
    slug: 'wacc',
    name: 'WACC compiler',
    year: '2022',
    blurb: 'A compiler for a While-like language, written in Scala with the Parsley parser-combinator library.',
    tags: ['Scala', 'Compilers', 'Group project'],
  },
  {
    slug: 'pintos',
    name: 'Pintos',
    year: '2021',
    blurb: 'Scheduling, user programs and virtual memory for a teaching operating system.',
    tags: ['C', 'Operating systems', 'Group project'],
  },
];
