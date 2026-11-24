/**
 * Mobile-First Trading & IPO Copilot Dashboard Server
 * Runs a clean, zero-latency dark-mode web interface accessible on both Mac and Phone.
 */
import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { fetchLiveIpos } from "../scrapers/ipoScraper.mjs";
import { fetchStockTechnicals } from "../scrapers/yahooFinance.mjs";
import { calculateTradeSetup } from "../engine/riskManager.mjs";
import { deepResearchStock } from "../engine/aiDeepResearcher.mjs";
import { screenStockUniverse } from "../engine/quantitativeFilter.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "../..");

const settings = JSON.parse(
  fs.readFileSync(path.join(rootDir, "config", "settings.json"), "utf-8")
);
const universe = JSON.parse(
  fs.readFileSync(path.join(rootDir, "config", "universe.json"), "utf-8")
);

const PORT = settings.server?.port || 3300;
const HOST = "0.0.0.0"; // Accessible on local Wi-Fi from mobile phone

// Find the latest saved report
function getLatestReport() {
  const dir = path.join(rootDir, "data", "daily_picks");
  if (!fs.existsSync(dir)) return null;
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.startsWith("report_") && f.endsWith(".json"))
    .sort()
    .reverse();

  if (files.length === 0) return null;
  try {
    return JSON.parse(fs.readFileSync(path.join(dir, files[0]), "utf-8"));
  } catch {
    return null;
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  // 1. API: Get latest scan data
  if (url.pathname === "/api/picks") {
    res.writeHead(200, { "Content-Type": "application/json" });
    const report = getLatestReport();
    res.end(JSON.stringify(report || { topPicks: [], ipos: [] }));
    return;
  }

  // 2. API: Trigger scan on demand
  if (url.pathname === "/api/scan") {
    res.writeHead(200, { "Content-Type": "application/json" });
    try {
      const topCandidates = await screenStockUniverse(universe.symbols.slice(0, 15), settings);
      const selectedPicks = topCandidates.slice(0, 3);
      const fullReports = [];

      for (const candidate of selectedPicks) {
        const setup = calculateTradeSetup(candidate, settings);
        const aiResearch = await deepResearchStock(candidate, setup);
        fullReports.push({ stock: candidate, setup, aiResearch });
      }

      const ipos = await fetchLiveIpos();

      const todayStr = new Date().toISOString().split("T")[0];
      const reportPath = path.join(rootDir, "data", "daily_picks", `report_${todayStr}.json`);
      fs.mkdirSync(path.dirname(reportPath), { recursive: true });
      const payload = {
        date: todayStr,
        generatedAt: new Date().toISOString(),
        topPicks: fullReports,
        ipos,
      };
      fs.writeFileSync(reportPath, JSON.stringify(payload, null, 2));

      res.end(JSON.stringify({ success: true, payload }));
    } catch (e) {
      res.end(JSON.stringify({ success: false, error: e.message }));
    }
    return;
  }

  // 3. API: Single Stock Analysis on demand
  if (url.pathname === "/api/analyze-stock") {
    const sym = url.searchParams.get("symbol") || "BEL";
    const fullSym = sym.toUpperCase().includes(".NS") ? sym.toUpperCase() : `${sym.toUpperCase()}.NS`;
    res.writeHead(200, { "Content-Type": "application/json" });
    try {
      const stock = await fetchStockTechnicals(fullSym);
      const setup = calculateTradeSetup(stock, settings);
      const aiResearch = await deepResearchStock(stock, setup);
      res.end(JSON.stringify({ success: true, stock, setup, aiResearch }));
    } catch (e) {
      res.end(JSON.stringify({ success: false, error: e.message }));
    }
    return;
  }

  // 4. HTML Dashboard UI (Mobile Optimized, Dark Theme, Tailwind CSS)
  if (url.pathname === "/" || url.pathname === "/index.html") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(renderDashboardHtml());
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("Not Found");
});

function renderDashboardHtml() {
  const htmlPath = path.join(__dirname, "index.html");
  if (fs.existsSync(htmlPath)) {
    return fs.readFileSync(htmlPath, "utf-8");
  }
  return "<h1>Dashboard UI Not Found</h1>";
}

server.listen(PORT, HOST, () => {
  console.log(`
╔══════════════════════════════════════════════════════════════╗
  🚀 GROWW AI COPILOT DASHBOARD RUNNING!
  💻 Mac Browser:    http://localhost:${PORT}
  📱 Phone Browser:  http://10.10.40.93:${PORT} (Same Wi-Fi)
╚══════════════════════════════════════════════════════════════╝`);
});
