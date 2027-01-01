// Highest memory and process use of a running compose project, with suggestions for limits.yaml.
//
//   npm run measure -- <compose project> [seconds]      default: 120 seconds
//
// Use the application while it runs (sign in, upload something, run a job). Memory is what `docker stats` counts: the
// file cache that the kernel can drop is left out. One-time services are only seen while they run.
import { execFileSync } from 'node:child_process';

const [project, seconds = '120'] = process.argv.slice(2);
const MIB = 1024 ** 2;
const UNITS = { b: 1, kib: 1024, mib: MIB, gib: 1024 ** 3 };

if (!project || !(Number(seconds) > 0)) {
  console.error('Usage: npm run measure -- <compose project> [seconds]');
  process.exit(1);
}

const docker = (...args) => execFileSync('docker', args, { encoding: 'utf8' }).split('\n').filter(Boolean);
const peaks = new Map();

function bytes(text) {
  const [, value, unit] = /^([\d.]+)\s*([a-z]+)$/i.exec(text.trim()) ?? [];

  return Number(value ?? 0) * (UNITS[unit?.toLowerCase()] ?? 1);
}

/** Twice the peak, in steps people would choose. */
function suggestedMemory(peak) {
  const mib = Math.max(128, (peak * 2) / MIB);
  const step = mib <= 512 ? 128 : mib <= 2048 ? 256 : 512;
  const rounded = Math.ceil(mib / step) * step;

  return rounded % 1024 === 0 ? `${rounded / 1024}G` : `${rounded}M`;
}

const suggestedPids = (peak) => Math.max(256, 2 ** Math.ceil(Math.log2(peak * 4)));

for (const end = Date.now() + Number(seconds) * 1000; Date.now() < end; ) {
  const services = new Map(
    docker('ps', '--filter', `label=com.docker.compose.project=${project}`, '--format', '{{.ID}} {{.Label "com.docker.compose.service"}}').map((line) => line.split(' ')),
  );

  if (services.size === 0) {
    if (peaks.size > 0) break;
    console.error(`No running containers of the project ${project}`);
    process.exit(1);
  }

  try {
    for (const line of docker('stats', '--no-stream', '--format', '{{.ID}}|{{.MemUsage}}|{{.PIDs}}', ...services.keys())) {
      const [id, usage, pids] = line.split('|');
      const service = services.get(id);
      const peak = peaks.get(service) ?? { memory: 0, pids: 0 };

      peaks.set(service, { memory: Math.max(peak.memory, bytes(usage.split('/')[0])), pids: Math.max(peak.pids, Number(pids) || 0) });
    }
  } catch {
    // A container ended in between: the next round sees the others.
  }
}

for (const [service, { memory, pids }] of peaks) {
  console.log(`      ${service}: { memory: ${suggestedMemory(memory)}, pids: ${suggestedPids(pids)} } # peak ${Math.ceil(memory / MIB)} MiB, ${pids} processes`);
}
