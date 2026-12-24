// Busca no Google Analytics 4 quantas pessoas (usuários únicos) e quantos cliques no total
// cada revista e cada notícia recebeu, e grava o resultado em metricas.csv.
// Roda no GitHub Actions (.github/workflows/metricas.yml). Não usa dependências externas.
//
// Variáveis de ambiente:
//   GA_PROPERTY_ID           número do "ID da propriedade" do GA4 (só dígitos)
//   GA_SERVICE_ACCOUNT_JSON  conteúdo do arquivo JSON da conta de serviço
import {createSign} from "node:crypto";
import {writeFileSync} from "node:fs";
import {fileURLToPath} from "node:url";

const b64 = o => Buffer.from(typeof o === "string" ? o : JSON.stringify(o)).toString("base64url");

export function makeJwt(sa, now = Math.floor(Date.now() / 1000)) {
  const h = b64({alg: "RS256", typ: "JWT"});
  const c = b64({
    iss: sa.client_email,
    scope: "https://www.googleapis.com/auth/analytics.readonly",
    aud: "https://oauth2.googleapis.com/token",
    iat: now, exp: now + 3600
  });
  const sig = createSign("RSA-SHA256").update(`${h}.${c}`).sign(sa.private_key).toString("base64url");
  return `${h}.${c}.${sig}`;
}

export function toCsv(rows) {
  const q = v => /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
  const sorted = [...rows].sort((a, b) => a.chave.localeCompare(b.chave, "pt-BR"));
  return ["chave,cliques_unicos,cliques_totais", ...sorted.map(r => `${q(r.chave)},${r.u},${r.t}`)].join("\n") + "\n";
}

export async function buscar({prop, sa, fetchImpl = fetch, now}) {
  const tr = await fetchImpl("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: {"Content-Type": "application/x-www-form-urlencoded"},
    body: new URLSearchParams({grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: makeJwt(sa, now)})
  });
  if (!tr.ok) throw new Error(`Falha ao autenticar (${tr.status}): ${await tr.text()}`);
  const {access_token} = await tr.json();

  const out = [];
  let offset = 0;
  for (;;) {
    const r = await fetchImpl(`https://analyticsdata.googleapis.com/v1beta/properties/${prop}:runReport`, {
      method: "POST",
      headers: {Authorization: "Bearer " + access_token, "Content-Type": "application/json"},
      body: JSON.stringify({
        dateRanges: [{startDate: "2020-01-01", endDate: "today"}],
        dimensions: [{name: "customEvent:content_key"}],
        metrics: [{name: "totalUsers"}, {name: "eventCount"}],
        dimensionFilter: {filter: {fieldName: "eventName", stringFilter: {matchType: "EXACT", value: "select_content"}}},
        limit: 10000, offset
      })
    });
    if (!r.ok) throw new Error(`Falha ao consultar o Analytics (${r.status}): ${await r.text()}`);
    const j = await r.json();
    for (const row of j.rows || []) {
      const chave = row.dimensionValues[0].value;
      if (!chave || chave === "(not set)") continue;
      out.push({chave, u: Number(row.metricValues[0].value), t: Number(row.metricValues[1].value)});
    }
    offset += 10000;
    if (offset >= (j.rowCount || 0)) break;
  }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const prop = (process.env.GA_PROPERTY_ID || "").replace(/\D/g, "");
  let sa;
  try { sa = JSON.parse(process.env.GA_SERVICE_ACCOUNT_JSON || ""); } catch { sa = null; }
  if (!prop || !sa || !sa.client_email || !sa.private_key) {
    console.error("Defina os segredos GA_PROPERTY_ID (só o número) e GA_SERVICE_ACCOUNT_JSON (conteúdo do arquivo JSON).");
    process.exit(1);
  }
  const rows = await buscar({prop, sa});
  writeFileSync(new URL("../metricas.csv", import.meta.url), toCsv(rows));
  console.log(`metricas.csv atualizado com ${rows.length} item(ns).`);
}
