import fs from "fs";

const writeToken = process.env.WRITE_TOKEN;
if (!writeToken) {
  console.error("Missing WRITE_TOKEN");
  process.exit(1);
}

const lines = fs
  .readFileSync("studio/seed/initial-content.ndjson", "utf8")
  .split(/\r?\n/)
  .filter(Boolean);

const mutations = lines.map((line) => ({ createOrReplace: JSON.parse(line) }));

const mutateRes = await fetch(
  "https://btbr4cu2.api.sanity.io/v2024-01-01/data/mutate/production",
  {
    method: "POST",
    headers: {
      Authorization: `Bearer ${writeToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ mutations }),
  },
);

const mutateText = await mutateRes.text();
console.log("status", mutateRes.status);
console.log(mutateText.slice(0, 1500));

if (!mutateRes.ok) {
  process.exit(1);
}

const query =
  '{services: count(*[_type=="service"]), projects: count(*[_type=="project"]), testimonials: count(*[_type=="testimonial"]), gallery: count(*[_type=="galleryImage"])}';
const countRes = await fetch(
  `https://btbr4cu2.api.sanity.io/v2024-01-01/data/query/production?query=${encodeURIComponent(query)}`,
  { headers: { Authorization: `Bearer ${writeToken}` } },
);
console.log("counts", await countRes.text());
