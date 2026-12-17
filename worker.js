const UPSTREAM = "https://doraselectionway.edgeone.dev";
const UA = "Mozilla/5.0 (Linux; Android 13; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36";

const BATCH_CHUNK_MAP = {"683def9c2f4523ef6c8b18ae":"classes_chunk_1.json","683def9c2f4523ef6c8b18b7":"classes_chunk_1.json","683def9c2f4523ef6c8b18bd":"classes_chunk_1.json","683def9c2f4523ef6c8b18c5":"classes_chunk_1.json","684050f55db342bb13da8211":"classes_chunk_1.json","68a6be03a741c9fd7187fca3":"classes_chunk_1.json","68bc5b80a721af475c9ac115":"classes_chunk_1.json","68bc5ba8a721af475c9ac19b":"classes_chunk_1.json","68bc5bc8a721af475c9ac21f":"classes_chunk_1.json","68bc5c26a721af475c9ac2a5":"classes_chunk_1.json","68be7de9a721af475c9b04b4":"classes_chunk_1.json","68ce5fe8bb3c8f24bb3d4f77":"classes_chunk_1.json","68d6550a99a6043c5d2dbca1":"classes_chunk_1.json","68d7a797209cc08d6e31f672":"classes_chunk_1.json","68dbd51563a1698bf4194573":"classes_chunk_1.json","68dbd603f975d67976534e12":"classes_chunk_1.json","68dbd66763a1698bf4194574":"classes_chunk_1.json","68dbd69163a1698bf4194575":"classes_chunk_1.json","68dbdf3a63a1698bf4194576":"classes_chunk_1.json","68e27174dfde12332485c494":"classes_chunk_1.json","68e7b6e6aaf4383d1192dfb6":"classes_chunk_1.json","68e7b92dd191c00e5c8d713e":"classes_chunk_1.json","68ef76338b84905b84eebde7":"classes_chunk_1.json","690afc8bf48d1caffd0c0319":"classes_chunk_1.json","690b0cdc6aeca24e9397ab6f":"classes_chunk_1.json","690b0e556aeca24e9398c340":"classes_chunk_1.json","690b0ee719fedfd663790697":"classes_chunk_2.json","690b0fa65085387730114664":"classes_chunk_2.json","69150be0932c0deb70330767":"classes_chunk_2.json","691d6de4dd258fd32356421a":"classes_chunk_2.json","69204816dd258fd323a45956":"classes_chunk_2.json","69204beb39642e9188a548b9":"classes_chunk_2.json","69329844dd258fd3230f50d7":"classes_chunk_2.json","6933f35cdd258fd32320c55d":"classes_chunk_2.json","6933f618dd258fd3232fcf33":"classes_chunk_2.json","69367c0233d222e80e32ab9a":"classes_chunk_2.json","69367e9933d222e80e32c6c9":"classes_chunk_2.json","69367ea133d222e80e32c6ce":"classes_chunk_2.json","69367ea733d222e80e32c6d9":"classes_chunk_2.json","69367eb033d222e80e32c6de":"classes_chunk_2.json","693aa8016385517afa84329d":"classes_chunk_2.json","693ff2801f7d472f7eeac163":"classes_chunk_2.json","69416bb56385517afa46f6fe":"classes_chunk_2.json","6943f10fcd0a679bc1207d93":"classes_chunk_2.json","6943f165cd0a679bc120abf4":"classes_chunk_2.json","694403528b3dd15b95906023":"classes_chunk_2.json","6946ab747610406230d5e1b8":"classes_chunk_2.json","695b8c182feca20f81c25e42":"classes_chunk_3.json","695b8c1e2feca20f81c25e48":"classes_chunk_3.json","695b8c232feca20f81c25e4f":"classes_chunk_3.json","695b8c282feca20f81c25e55":"classes_chunk_3.json","695b8c2d2feca20f81c25e5b":"classes_chunk_3.json","69622fc8027f25d29ebca4f6":"classes_chunk_3.json","697df3954ca8c7fbe8f501ee":"classes_chunk_3.json","698481c9fdd21a8a2d18ac5b":"classes_chunk_3.json","698481cefdd21a8a2d18ac6a":"classes_chunk_3.json","698481d5fdd21a8a2d18ac70":"classes_chunk_3.json","698481d9fdd21a8a2d18ac76":"classes_chunk_3.json","698481ddfdd21a8a2d18ac80":"classes_chunk_3.json","698487d5fdd21a8a2d1a5270":"classes_chunk_3.json","69904a6f466e8361a4fb8066":"classes_chunk_3.json","699eb686a2b1ae04330b857f":"classes_chunk_4.json","69ad2434a2b1ae0433673e61":"classes_chunk_4.json","69ae9d8fa2b1ae04337a8875":"classes_chunk_4.json","69ae9d95a2b1ae04337ad475":"classes_chunk_4.json","69ae9da2a2b1ae04337afa76":"classes_chunk_4.json","69ae9da7a2b1ae04337afa89":"classes_chunk_4.json","69ae9daca2b1ae04337afa9a":"classes_chunk_4.json","69b3caab9d14466cd0cb01f6":"classes_chunk_4.json","69bbb54302b07cbc32f33240":"classes_chunk_4.json","69c212d658a075a6c9aef2a6":"classes_chunk_4.json","69c212d958a075a6c9aef2ab":"classes_chunk_4.json","69ce5531059a63537911ff23":"classes_chunk_4.json","69d3ccb430735a1ba7ee7fe6":"classes_chunk_4.json","69d4b8a822cc6f4d5f00837b":"classes_chunk_4.json","69d4b8af22cc6f4d5f008380":"classes_chunk_4.json","69d4b8b422cc6f4d5f008386":"classes_chunk_4.json","69d4b8ba22cc6f4d5f008399":"classes_chunk_4.json","69d4b8c322cc6f4d5f00839f":"classes_chunk_5.json","69e0c897e59683658c6e86e9":"classes_chunk_5.json","69eb26c022cc6f4d5fd1b02e":"classes_chunk_5.json","69f990e0b927c1a84afcbfed":"classes_chunk_5.json","69f990e6b927c1a84afcbff2":"classes_chunk_5.json","69f990eeb927c1a84afcbff8":"classes_chunk_5.json","69f990f3b927c1a84afcf32f":"classes_chunk_5.json","69f990f7b927c1a84afd2673":"classes_chunk_5.json","6a06e470b927c1a84a90a804":"classes_chunk_5.json","6a06e47eb927c1a84a90a809":"classes_chunk_5.json","6a06e488b927c1a84a90a818":"classes_chunk_5.json","6a1d6b27b927c1a84a934528":"classes_chunk_5.json","6a1fe6acb927c1a84abc603d":"classes_chunk_6.json","6a1fe6b3b927c1a84abc6046":"classes_chunk_6.json","6a1fe6b6b927c1a84abc604b":"classes_chunk_6.json","6a1fe6b8b927c1a84abc6051":"classes_chunk_6.json","6a1fe6bbb927c1a84abc606f":"classes_chunk_6.json","6a268a1bb927c1a84afff91b":"classes_chunk_6.json","6a268a23b927c1a84afff921":"classes_chunk_6.json","6a268a2bb927c1a84afff927":"classes_chunk_6.json","6a268a30b927c1a84afff930":"classes_chunk_6.json","6a268a36b927c1a84afff936":"classes_chunk_6.json","6a268ce8b927c1a84a018468":"classes_chunk_6.json","6a3fe6b8b927c1a84a453df2":"classes_chunk_6.json","6a462e48b927c1a84a8b7846":"classes_chunk_6.json","6a462e4eb927c1a84a8b784c":"classes_chunk_6.json","6a462e56b927c1a84a8b7852":"classes_chunk_6.json","6a462e5db927c1a84a8b7858":"classes_chunk_6.json","6a462e62b927c1a84a8b7879":"classes_chunk_6.json","6a4e35315bac0ae4bab52444":"classes_chunk_6.json","6a4e376d5bac0ae4bab5a040":"classes_chunk_6.json","6a5a11608eefdd1ae57e6ae1":"classes_chunk_6.json","6a5a11668eefdd1ae57e6ae7":"classes_chunk_6.json","6a5a116e8eefdd1ae57e6aec":"classes_chunk_7.json","6a5a117b8eefdd1ae57e6b09":"classes_chunk_7.json","6a5a11838eefdd1ae57e6b1e":"classes_chunk_7.json","6a5e38ca8eefdd1ae59a2a2f":"classes_chunk_7.json","6a673b434700100f9d394486":"classes_chunk_7.json","6a673b7e4700100f9d39452d":"classes_chunk_7.json","6a673b824700100f9d394545":"classes_chunk_7.json","6a673b854700100f9d39454b":"classes_chunk_7.json","6a673b894700100f9d394551":"classes_chunk_7.json","6a747d2d8c3766ca13017a97":"classes_chunk_7.json","6a747d308c3766ca13017a9c":"classes_chunk_7.json","6a79b650bf0cd1e453764d46":"classes_chunk_7.json","6a79b653bf0cd1e453764d4b":"classes_chunk_7.json","6a79b656bf0cd1e453764d62":"classes_chunk_7.json","6a7b12ffb50d9d2997e30125":"classes_chunk_7.json","6a8313e14691f0ed5fe23501":"classes_chunk_7.json","6a8313e74691f0ed5fe23507":"classes_chunk_7.json","6a8afd9184792b4078b5f41d":"classes_chunk_7.json","6a8afeacb81ad24d70be0414":"classes_chunk_7.json","6a8d68256a1aff889c4cace7":"classes_chunk_7.json","6a8d686d6a1aff889c4cad17":"classes_chunk_7.json","6a8d694c6a1aff889c4dccdb":"classes_chunk_7.json","6a8d69566a1aff889c4dcce0":"classes_chunk_7.json","6a8d695d6a1aff889c4dccf2":"classes_chunk_7.json","6a9c19044d63c7a671047074":"classes_chunk_7.json","6a9c19224d63c7a671047094":"classes_chunk_7.json","6a9c1a484d63c7a671047177":"classes_chunk_7.json","6a9c1a594d63c7a67104719d":"classes_chunk_7.json","6a9c1a6b4d63c7a6710471a3":"classes_chunk_8.json","6a9c1a754d63c7a6710471af":"classes_chunk_8.json","6a9c1a854d63c7a67104bba6":"classes_chunk_8.json","6aabf366b861d1748aede9fe":"classes_chunk_8.json","6aabf36eb861d1748aedea09":"classes_chunk_8.json","6ab25547b2d758e23476cd2f":"classes_chunk_8.json","6ab25556b2d758e23476cd48":"classes_chunk_8.json","6ab2555bb2d758e23476cd58":"classes_chunk_8.json","6ab2555fb2d758e23476cd5d":"classes_chunk_8.json","6ab25570b2d758e23476cd66":"classes_chunk_8.json","6ab9209e04d63dccd41ed518":"classes_chunk_8.json","6abdfa6804d63dccd4d8a256":"classes_chunk_8.json","6abe39db8bf8e8c5e32cc3d6":"classes_chunk_8.json","6abe39ea8bf8e8c5e32cc3df":"classes_chunk_8.json","6abe72418bf8e8c5e33c8191":"classes_chunk_8.json","6ac36cca8bf8e8c5e3cfb12d":"classes_chunk_8.json","6ac4fe748bf8e8c5e3310736":"classes_chunk_8.json","6ac4ff3c8bf8e8c5e331abf2":"classes_chunk_8.json","6ac4ff498bf8e8c5e3325043":"classes_chunk_8.json","6ac4ff5e8bf8e8c5e332504e":"classes_chunk_8.json","6ac4ff708bf8e8c5e3325054":"classes_chunk_8.json","6ac4ff7f8bf8e8c5e332506a":"classes_chunk_8.json","6ac4ff938bf8e8c5e33250a2":"classes_chunk_8.json","6ac6461f8bf8e8c5e38d1027":"classes_chunk_8.json","english-special-140":"classes_chunk_8.json","gs-special-140":"classes_chunk_8.json","maths-speacial-140":"classes_chunk_8.json","reasoning-special-140":"classes_chunk_8.json","selection-batch-140":"classes_chunk_8.json"};

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "Range, Origin, Accept, Content-Type",
  "Access-Control-Expose-Headers": "Content-Length, Content-Range, Accept-Ranges",
};

let _lastChunkName = "";
let _lastChunkData = null;
let _batchesTextCache = "";
const _batchMem = new Map();

function withCors(headers = {}) {
  return Object.assign({}, CORS_HEADERS, headers);
}

function decodeToken(tok) {
  if (!tok) return null;
  try {
    let t = tok.replace(/-/g, "+").replace(/_/g, "/");
    while (t.length % 4) t += "=";
    const bin = atob(t);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i) ^ 0x5a;
    const raw = new TextDecoder().decode(bytes);
    try {
      const j = JSON.parse(raw);
      if (typeof j === "string" && j.startsWith("http")) return j.replace(/ /g, "%20");
      if (j && typeof j === "object") {
        for (const k of ["u", "v", "url", "src", "link", "file"]) {
          if (typeof j[k] === "string" && j[k].startsWith("http")) return j[k].replace(/ /g, "%20");
        }
      }
    } catch (_) {
      if (raw.startsWith("http")) return raw.replace(/ /g, "%20");
    }
  } catch (_) {}
  return null;
}

function unwrapDirect(urlStr) {
  try {
    const u = new URL(urlStr);
    const t = u.searchParams.get("t");
    if (t) {
      const dec = decodeToken(t);
      if (dec && dec.startsWith("http")) return dec;
    }
    for (const k of ["u", "url", "src"]) {
      const v = u.searchParams.get(k);
      if (v && v.startsWith("http")) return v.replace(/ /g, "%20");
    }
  } catch (_) {}
  return null;
}

function buildCandidates(u) {
  const cands = [];
  const seen = new Set();
  const add = (cu, ref) => {
    if (!cu || !cu.startsWith("http")) return;
    cu = cu.replace(/ /g, "%20");
    const key = cu + "|" + (ref || "");
    if (seen.has(key)) return;
    seen.add(key);
    const h = { "User-Agent": UA, "Accept": "*/*" };
    if (ref) h["Referer"] = ref;
    cands.push({ url: cu, headers: h });
  };

  const unw = unwrapDirect(u);
  for (const cu of [unw, u].filter(Boolean)) {
    let host = "";
    try { host = new URL(cu).hostname.toLowerCase(); } catch (_) {}
    if (host.endsWith("edgeone.dev")) {
      add(cu, UPSTREAM + "/");
      add(cu, null);
    } else if (host.endsWith("hranker.com")) {
      add(cu, "https://hranker.com/");
      add(cu, "https://selectionway.hranker.com/");
      add(cu, null);
    } else {
      add(cu, "https://hranker.com/");
      add(cu, UPSTREAM + "/");
      add(cu, null);
    }
  }
  return cands;
}

function makeProxyUrl(absUrl) {
  const target = unwrapDirect(absUrl) || absUrl;
  return "/api/rawproxy?u=" + encodeURIComponent(target);
}

function rewriteM3u8(text, baseUrl) {
  return text.split(/\r?\n/).map(line => {
    const s = line.trim();
    if (!s) return "";
    if (s.startsWith("#")) {
      if (s.includes('URI="')) {
        return s.replace(/URI="([^"]+)"/g, (_, rawU) => {
          try {
            const absU = new URL(rawU.trim(), baseUrl).toString().replace(/ /g, "%20");
            return 'URI="' + makeProxyUrl(absU) + '"';
          } catch (_) {
            return 'URI="' + rawU + '"';
          }
        });
      }
      return s;
    }
    try {
      const absU = new URL(s, baseUrl).toString().replace(/ /g, "%20");
      return makeProxyUrl(absU);
    } catch (_) {
      return s;
    }
  }).join("\n") + "\n";
}

async function fetchRaceText(cands, requireM3u8) {
  const tryOne = async (c) => {
    const r = await fetch(c.url, { headers: c.headers, redirect: "follow" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const txt = await r.text();
    if (requireM3u8 && !txt.slice(0, 64).includes("#EXTM3U")) throw new Error("Not M3U8");
    return {
      status: r.status,
      ct: r.headers.get("content-type") || "application/vnd.apple.mpegurl; charset=utf-8",
      text: txt,
      finalUrl: r.url || c.url,
    };
  };

  try {
    return await Promise.any(cands.slice(0, 3).map(tryOne));
  } catch (_) {}

  for (const c of cands.slice(3)) {
    try { return await tryOne(c); } catch (_) {}
  }
  return null;
}

async function streamFirstWorking(cands, request, params) {
  const range = request.headers.get("Range");
  const isHead = request.method === "HEAD";

  for (const c of cands) {
    const hdrs = Object.assign({}, c.headers);
    if (range) hdrs["Range"] = range;
    try {
      const r = await fetch(c.url, { method: isHead ? "HEAD" : "GET", headers: hdrs, redirect: "follow" });
      if (r.status === 200 || r.status === 206) {
        const outH = withCors({
          "Content-Type": r.headers.get("content-type") || "application/octet-stream",
          "Accept-Ranges": r.headers.get("accept-ranges") || "bytes",
        });
        const cr = r.headers.get("content-range");
        const cl = r.headers.get("content-length");
        if (cr) outH["Content-Range"] = cr;
        if (cl) outH["Content-Length"] = cl;
        if (params.get("download") === "1") {
          const fname = (params.get("name") || "file.mp4").replace(/"/g, "");
          outH["Content-Disposition"] = `attachment; filename="${fname}"`;
        }
        return new Response(isHead ? null : r.body, { status: r.status, headers: outH });
      }
    } catch (_) {}
  }
  return new Response("Media upstream unavailable", { status: 502, headers: withCors({ "Content-Type": "text/plain" }) });
}

async function serveBatchClasses(bid, url, env) {
  if (_batchMem.has(bid)) {
    return new Response(_batchMem.get(bid), {
      status: 200,
      headers: withCors({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=300" }),
    });
  }

  const chunkFile = BATCH_CHUNK_MAP[bid];
  if (chunkFile) {
    if (_lastChunkName !== chunkFile || !_lastChunkData) {
      const res = await env.ASSETS.fetch(new Request(new URL("/" + chunkFile, url.origin)));
      if (res.ok) {
        _lastChunkData = await res.json();
        _lastChunkName = chunkFile;
      }
    }
    const item = _lastChunkData && _lastChunkData[bid];
    if (item !== undefined) {
      const body = JSON.stringify(item);
      if (body.length < 1500000) {
        if (_batchMem.size >= 25) {
          const oldest = _batchMem.keys().next().value;
          _batchMem.delete(oldest);
        }
        _batchMem.set(bid, body);
      }
      return new Response(body, {
        status: 200,
        headers: withCors({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=300" }),
      });
    }
  }
  return null;
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: withCors() });
    }

    const url = new URL(request.url);
    const path = url.pathname;
    const qs = url.searchParams;

    if (path === "/api/ping") {
      return new Response('{"ok":true,"engine":"cloudflare-workers"}', {
        status: 200,
        headers: withCors({ "Content-Type": "application/json", "Cache-Control": "no-store" }),
      });
    }

    if (path === "/api/warm" || path === "/api/warm-batch" || path === "/api/warm-segs") {
      return new Response('{"ok":true}', {
        status: 200,
        headers: withCors({ "Content-Type": "application/json", "Cache-Control": "no-store" }),
      });
    }

    if (path === "/api/batches" || path === "/api/batches.json") {
      if (_batchesTextCache) {
        return new Response(_batchesTextCache, {
          status: 200,
          headers: withCors({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=180" }),
        });
      }
      const asset = await env.ASSETS.fetch(new Request(new URL("/batches.json", url.origin)));
      if (asset.ok) {
        const txt = await asset.text();
        if (txt.length < 4 * 1024 * 1024) _batchesTextCache = txt;
        return new Response(txt, {
          status: 200,
          headers: withCors({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=180" }),
        });
      }
      return new Response('{"state":"error","message":"batches.json missing"}', {
        status: 404,
        headers: withCors({ "Content-Type": "application/json" }),
      });
    }

    const mCls = path.match(/^\/api\/batches\/([^/]+)\/classes$/) || path.match(/^\/api\/classes\/([^/]+)\.json$/);
    if (mCls) {
      const bid = decodeURIComponent(mCls[1]).replace(/[^a-zA-Z0-9_-]/g, "");
      const localRes = await serveBatchClasses(bid, url, env);
      if (localRes) return localRes;
    }

    if (path === "/api/stream") {
      const tok = qs.get("t") || "";
      const srv = (qs.get("srv") === "2" || qs.get("proxy") === "1") ? "2" : "1";
      if (!tok) return new Response("Missing token", { status: 400, headers: withCors() });

      const direct = decodeToken(tok);
      const edge = `${UPSTREAM}/api/stream?t=${encodeURIComponent(tok)}`;
      const rawList = srv === "2" ? [edge, direct] : [direct, edge];
      const cands = [];
      for (const u of rawList.filter(Boolean)) cands.push(...buildCandidates(u));

      const primary = direct || edge;
      if (primary.toLowerCase().includes("m3u8")) {
        const hit = await fetchRaceText(cands, true);
        if (hit) {
          const rewritten = rewriteM3u8(hit.text, hit.finalUrl);
          return new Response(rewritten, {
            status: 200,
            headers: withCors({ "Content-Type": "application/vnd.apple.mpegurl; charset=utf-8", "Cache-Control": "no-cache" }),
          });
        }
        return new Response("HLS upstream unavailable", { status: 502, headers: withCors() });
      }
      return streamFirstWorking(cands, request, qs);
    }

    if (path === "/api/rawproxy") {
      const u = qs.get("u") || "";
      if (!u.startsWith("http")) return new Response("Bad URL", { status: 400, headers: withCors() });
      const targetU = unwrapDirect(u) || u;
      const cands = buildCandidates(targetU);
      const isM3u8 = targetU.toLowerCase().includes(".m3u8") || targetU.toLowerCase().includes("/api/stream");

      if (isM3u8) {
        const hit = await fetchRaceText(cands, true);
        if (hit) {
          const rewritten = rewriteM3u8(hit.text, hit.finalUrl);
          return new Response(rewritten, {
            status: 200,
            headers: withCors({ "Content-Type": "application/vnd.apple.mpegurl; charset=utf-8", "Cache-Control": "no-cache" }),
          });
        }
      }
      return streamFirstWorking(cands, request, qs);
    }

    if (path === "/api/file") {
      const tok = qs.get("t") || "";
      const dec = decodeToken(tok);
      const edgeFile = `${UPSTREAM}${path}${url.search}`;
      const cands = [];
      for (const u of [dec, edgeFile].filter(Boolean)) cands.push(...buildCandidates(u));
      return streamFirstWorking(cands, request, qs);
    }

    if (path.startsWith("/api/")) {
      const r = await fetch(UPSTREAM + path + url.search, {
        headers: { "User-Agent": UA, "Referer": UPSTREAM + "/" },
        redirect: "follow",
      });
      return new Response(r.body, {
        status: r.status,
        headers: withCors({
          "Content-Type": r.headers.get("content-type") || "application/octet-stream",
          "Cache-Control": "public, max-age=300",
        }),
      });
    }

    return env.ASSETS.fetch(request);
  },
};
