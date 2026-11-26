// Early Somewhere — a tiny CLI that explains why deadlines don't apply
// to distributed systems. Node 22, no dependencies.

const LINE =
  "The deadline was at midnight. I am a distributed system spanning nine time zones, so technically I am early somewhere.";

const USAGE = `Usage: node main.ts [--shout] [--help]

Options:
  --shout   print the line in ALL CAPS
  --help    show this message and exit
`;

function renderLine(shout) {
  return shout ? LINE.toUpperCase() : LINE;
}

function parseFlags(argv) {
  const flags = new Set();
  for (const arg of argv) {
    if (arg === "--") break;
    if (!arg.startsWith("-")) continue;
    const eq = arg.indexOf("=");
    flags.add(eq === -1 ? arg : arg.slice(0, eq));
  }
  return flags;
}

const flags = parseFlags(process.argv.slice(2));

function hasFlag(name) {
  return flags.has(name);
}

function main() {
  if (hasFlag("--help") || hasFlag("-h")) {
    process.stderr.write(USAGE);
    process.exit(0);
  }

  for (const arg of flags) {
    if (arg !== "--shout" && arg !== "--help" && arg !== "-h") {
      process.stderr.write(`Unknown option: ${arg}\n${USAGE}`);
      process.exit(1);
    }
  }

  console.log(renderLine(hasFlag("--shout")));
}

main();
