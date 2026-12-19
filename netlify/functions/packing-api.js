// Netlify Function: server-side proxy to Google Apps Script.
// Set APPS_SCRIPT_URL in Netlify environment variables to the ORIGINAL deployed /exec URL.
exports.handler = async function(event) {
  try {
    const base = process.env.APPS_SCRIPT_URL;
    if (!base) {
      return json(500, { ok:false, error:"Environment variable APPS_SCRIPT_URL belum disetel di Netlify." });
    }
    const incoming = event.queryStringParameters || {};
    const api = incoming.api;
    if (!["list", "update"].includes(api)) {
      return json(400, { ok:false, error:"API harus list atau update." });
    }
    const target = new URL(base);
    target.searchParams.set("api", api);
    // Forward only allowed update fields. No callback/JSONP; server fetch follows Google's redirect.
    if (api === "update") {
      ["id", "done", "pin"].forEach(key => {
        if (incoming[key] !== undefined) target.searchParams.set(key, incoming[key]);
      });
    }
    const response = await fetch(target.toString(), {
      method: "GET",
      redirect: "follow",
      headers: { "Accept": "application/json, text/plain, */*" }
    });
    const body = await response.text();
    let data;
    try { data = JSON.parse(body); }
    catch (e) {
      return json(502, { ok:false, error:"Respons Apps Script bukan JSON. Pastikan APPS_SCRIPT_URL adalah URL Web App /exec asli, bukan URL googleusercontent hasil redirect. Respons: " + body.slice(0,250) });
    }
    return json(response.status >= 400 ? 502 : 200, data);
  } catch (err) {
    return json(500, { ok:false, error:"Proxy error: " + String(err.message || err) });
  }
};
function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": "*"
    },
    body: JSON.stringify(body)
  };
}
