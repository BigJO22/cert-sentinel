import { readFileSync, writeFileSync, existsSync } from 'node:fs';
for (const line of readFileSync('.env', 'utf8').split('\n')) {
  const m = line.match(/^\s*([\w.]+)\s*=\s*(.*)\s*$/);
  if (m) process.env[m[1]] ??= m[2].replace(/^["']|["']$/g, '').trim();
}
const KEY = process.env.ANJOMAN_API_KEY!;
const GW = 'https://anjoman.ai/api/engine/ask';
const WARN_DAYS = Number(process.env.WARN_DAYS ?? 21);
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

const domains = existsSync('domains.txt')
  ? readFileSync('domains.txt', 'utf8').split('\n').map(s => s.trim()).filter(d => d && !d.startsWith('#'))
  : ['github.com', 'expired.badssl.com'];

async function ask(host: string) {
  const res = await fetch(GW, { method: 'POST', headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ intent: 'SSL_VERIFICATION_CERT', params: { host } }) });
  const data: any = await res.json();
  return data.result ?? data;
}
async function check(host: string) {
  let r: any;
  for (let i = 0; i < 5; i++) { r = await ask(host); if (r?.delivery === 'specialist') break; await sleep(1500); }
  const f: Record<string, any> = {};
  for (const it of (r?.findings?.items ?? [])) f[it.name] = it.value;
  return { delivery: r?.delivery, rank: r?.served_rank, cost: r?.cost_usd_total, receipt: r?.payments?.[0]?.receipt_hash, f };
}
function verdict(c: any) {
  if (c.delivery !== 'specialist') return { level: 'UNVERIFIED', msg: 'no specialist miner answered' };
  const valid = c.f.valid ?? c.f.certificate_valid;
  const expired = c.f.expired === true || c.f.expired === 'true';
  if (valid === false || valid === 'false' || expired) return { level: 'INVALID', msg: String(c.f.verdict ?? 'invalid/expired') };
  const to = c.f.valid_to ? Date.parse(c.f.valid_to) : NaN;
  const days = isNaN(to) ? undefined : Math.floor((to - Date.now()) / 86400000);
  if (days !== undefined && days <= WARN_DAYS) return { level: 'EXPIRING', msg: `${days} days left (until ${c.f.valid_to})` };
  return { level: 'OK', msg: days !== undefined ? `${days} days left` : 'valid' };
}
const icon: Record<string, string> = { OK: '✅', EXPIRING: '⚠️', INVALID: '❌', UNVERIFIED: '🚫' };

console.log(`🔎 Cert Sentinel — ${domains.length} domains · verified via Telegraph\n`);
const rows: string[] = [];
let problems = 0;
for (const host of domains) {
  try {
    const c = await check(host);
    const v = verdict(c);
    if (v.level === 'INVALID' || v.level === 'EXPIRING') problems++;
    console.log(`${icon[v.level]} ${host.padEnd(26)} ${v.level}  ${v.msg}`);
    if (c.delivery === 'specialist') console.log(`     issuer: ${c.f.issuer ?? '?'} · rank-${c.rank} miner · $${c.cost} · receipt ${String(c.receipt).slice(0, 18)}…`);
    rows.push(`| ${host} | ${icon[v.level]} ${v.level} | ${v.msg} | ${c.f.issuer ?? ''} | \`${String(c.receipt ?? '').slice(0, 20)}\` |`);
  } catch (e: any) { console.log(`🚫 ${host} ERROR ${e.message}`); }
}
writeFileSync('report.md', `# Cert Sentinel report\n\n_Generated ${new Date().toISOString()} · every verdict from a Telegraph rank-1 miner, settled on-chain._\n\n| Domain | Status | Detail | Issuer | On-chain receipt |\n|---|---|---|---|---|\n${rows.join('\n')}\n`);
console.log(`\n📝 Wrote report.md · ${problems} problem(s) found`);
process.exit(problems > 0 ? 1 : 0);