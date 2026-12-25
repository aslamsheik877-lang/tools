"use strict";
// Frontend talks only to /api/* on this same origin. The Cloudflare Pages
// Function proxy adds the secret token server-side — no secret lives here.
const $ = (id) => document.getElementById(id);
const statusEl = $("status");

function setStatus(text) {
  statusEl.textContent = text || "";
}

async function api(path, options) {
  const res = await fetch(path, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "Request fail ho gayi — dobara try karein.");
  }
  return data;
}

function postJson(path, body) {
  return api(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

$("infoBtn").addEventListener("click", async () => {
  const url = $("url").value.trim();
  if (!url) return setStatus("Pehle video link paste karein.");
  $("infoBtn").disabled = true;
  setStatus("Checking...");
  $("meta").hidden = true;
  try {
    const d = await postJson("/api/info", { url });
    $("title").textContent = d.title || "";
    const mins = d.duration ? Math.round(d.duration / 60) + " min" : "";
    $("uploader").textContent = [d.uploader || "", mins].filter(Boolean).join(" · ");
    const thumb = $("thumb");
    if (d.thumbnail && /^https:\/\//.test(d.thumbnail)) {
      thumb.src = d.thumbnail;
      thumb.hidden = false;
    } else {
      thumb.hidden = true;
      thumb.removeAttribute("src");
    }
    $("meta").hidden = false;
    setStatus("");
  } catch (err) {
    setStatus(err.message);
  } finally {
    $("infoBtn").disabled = false;
  }
});

function showProgress(pct, text) {
  $("progressWrap").hidden = false;
  $("barFill").style.width = Math.max(0, Math.min(100, pct)) + "%";
  $("progressText").textContent = text;
}

$("dlBtn").addEventListener("click", async () => {
  const url = $("url").value.trim();
  if (!url) return setStatus("Pehle video link paste karein.");
  $("dlBtn").disabled = true;
  setStatus("");
  showProgress(0, "Job start ho raha hai...");
  try {
    const { job_id } = await postJson("/api/jobs", {
      url,
      quality: $("quality").value,
    });
    const deadline = Date.now() + 10 * 60 * 1000;
    for (;;) {
      if (Date.now() > deadline) {
        throw new Error("Bohat dair lag gayi — dobara try karein.");
      }
      await new Promise((r) => setTimeout(r, 2000));
      const job = await api("/api/jobs/" + encodeURIComponent(job_id));
      if (job.status === "queued") {
        showProgress(0, "Queue mein hai — pehla download khatam honay ka wait...");
      } else if (job.status === "downloading") {
        showProgress(job.progress || 0,
          "Server par download ho raha hai... " + (job.progress || 0) + "%");
      } else if (job.status === "ready") {
        showProgress(100, "Tayyar hai — file download ho rahi hai.");
        const a = document.createElement("a");
        a.href = job.download_url; // short-lived signed link, direct from backend
        a.download = job.file_name || "video";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setStatus("Ho gaya — file download ho rahi hai.");
        break;
      } else if (job.status === "error") {
        throw new Error(job.error || "Download fail ho gaya.");
      }
    }
  } catch (err) {
    $("progressWrap").hidden = true;
    setStatus(err.message);
  } finally {
    $("dlBtn").disabled = false;
  }
});
