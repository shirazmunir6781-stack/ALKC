import fs from "fs";

const token = fs
  .readFileSync(".env.local", "utf8")
  .split(/\r?\n/)
  .find((line) => line.startsWith("SANITY_API_READ_TOKEN="))
  ?.slice("SANITY_API_READ_TOKEN=".length)
  .trim();

const url =
  "https://btbr4cu2.api.sanity.io/v2024-01-01/data/listen/production?query=" +
  encodeURIComponent('*[_type == "service"][0...5]{_id,_type,title}');

console.log("Testing listen URL...");

const controller = new AbortController();
const timeout = setTimeout(() => controller.abort(), 8000);

try {
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "text/event-stream",
    },
    signal: controller.signal,
  });
  clearTimeout(timeout);
  console.log("listen status", res.status);
  console.log("content-type", res.headers.get("content-type"));
  const reader = res.body?.getReader();
  if (!reader) {
    console.log("no body");
    process.exit(0);
  }
  const { value, done } = await reader.read();
  console.log("first chunk done?", done);
  console.log("first chunk", value ? Buffer.from(value).toString("utf8").slice(0, 300) : null);
  reader.cancel();
} catch (error) {
  clearTimeout(timeout);
  console.log("listen failed:", error?.name || error, String(error?.message || error));
}
