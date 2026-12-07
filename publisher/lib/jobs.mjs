import fs from "fs";
import path from "path";

export function loadJobs(dataDir) {
  const jobsFile = path.join(dataDir, "jobs.json");
  if (!fs.existsSync(jobsFile)) return [];
  try {
    const raw = fs.readFileSync(jobsFile, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveJob(dataDir, job) {
  fs.mkdirSync(dataDir, { recursive: true });
  const jobsFile = path.join(dataDir, "jobs.json");
  const tmpFile = path.join(dataDir, `jobs.${process.pid}.${Date.now()}.tmp`);
  const jobs = loadJobs(dataDir);
  const next = [job, ...jobs.filter((j) => j.id !== job.id)];
  fs.writeFileSync(tmpFile, JSON.stringify(next, null, 2), "utf8");
  fs.renameSync(tmpFile, jobsFile);
  return next;
}
