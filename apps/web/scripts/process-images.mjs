import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const rootDir = path.resolve(process.cwd(), "../..");
const publicDir = path.resolve(process.cwd(), "public/images");

const isImage = (file) => /\.(png|jpe?g|webp)$/i.test(file);

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function readImageFiles(dir) {
  const entries = await fs.readdir(dir);
  return entries.filter(isImage).sort((a, b) => a.localeCompare(b));
}

async function writeWebp(inputPath, outputPath, width = 1800) {
  await ensureDir(path.dirname(outputPath));
  await sharp(inputPath).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 82 }).toFile(outputPath);
}

async function copyBrand() {
  const logoDir = path.join(rootDir, "Logo");
  const outDir = path.join(publicDir, "brand");
  await ensureDir(outDir);

  const brandFiles = [
    ["Logo.png", "alkc-logo-full.webp"],
    ["Logo-wo.png", "alkc-logo-icon.webp"],
    ["Logo-WG.png", "alkc-logo-light.webp"],
  ];

  for (const [source, target] of brandFiles) {
    await writeWebp(path.join(logoDir, source), path.join(outDir, target), 1200);
  }

  await writeWebp(path.join(outDir, "whatsapp-logo.png"), path.join(outDir, "whatsapp-logo.webp"), 256);
}

async function copyHero() {
  const sourceDir = path.join(rootDir, "hero section");
  const outDir = path.join(publicDir, "hero");
  const files = await readImageFiles(sourceDir);

  for (const [index, file] of files.entries()) {
    const target = `alkc-abu-dhabi-custom-carpentry-hero-${String(index + 1).padStart(2, "0")}.webp`;
    await writeWebp(path.join(sourceDir, file), path.join(outDir, target), 1800);
  }
}

async function copyWorkshop() {
  const sourceDir = path.join(rootDir, "Workshop");
  const outDir = path.join(publicDir, "workshop");

  const filenameMap = {
    "exterior.png": "alkc-musaffah-workshop-exterior.webp",
    "Storefront.png": "alkc-musaffah-carpentry-storefront.webp",
    "Interior.png": "alkc-workshop-interior.webp",
    "Founder-potrait.png": "alkc-founder-portrait.webp",
    "wood-selection.png": "alkc-wood-selection.webp",
  };

  for (const [source, target] of Object.entries(filenameMap)) {
    await writeWebp(path.join(sourceDir, source), path.join(outDir, target), 1600);
  }
}

const serviceMappings = [
  { source: "Doors", slug: "wooden-doors", keyword: "custom-wooden-doors" },
  { source: "Peragola", slug: "pergolas", keyword: "pergola-design" },
  { source: "Cabnit", slug: "cabinets", keyword: "custom-cabinets" },
  { source: "wardrobe", slug: "wardrobes", keyword: "built-in-wardrobes" },
  { source: "TV", slug: "tv-walls", keyword: "tv-wall-units" },
  { source: "Majlis", slug: "majlis", keyword: "majlis-carpentry" },
  { source: "Wall", slug: "wall-cladding", keyword: "wood-wall-cladding" },
  { source: "Meeting Table", slug: "meeting-tables", keyword: "meeting-tables" },
];

async function copyServicesAndGallery() {
  for (const service of serviceMappings) {
    const sourceDir = path.join(rootDir, service.source);
    const files = await readImageFiles(sourceDir);

    const serviceDir = path.join(publicDir, "services", service.slug);
    const galleryDir = path.join(publicDir, "gallery", service.slug);
    await ensureDir(serviceDir);
    await ensureDir(galleryDir);

    for (const [index, file] of files.entries()) {
      const name = `alkc-abu-dhabi-${service.keyword}-${String(index + 1).padStart(2, "0")}.webp`;
      const output = path.join(serviceDir, name);
      await writeWebp(path.join(sourceDir, file), output, 1600);

      if (index === 0) {
        await writeWebp(path.join(sourceDir, file), path.join(serviceDir, "cover.webp"), 1600);
      }

      if (index < 6) {
        await writeWebp(
          path.join(sourceDir, file),
          path.join(galleryDir, `${String(index + 1).padStart(2, "0")}.webp`),
          1400,
        );
      }
    }
  }
}

const projectMappings = [
  { slug: "solid-wood-entrance-door", source: "Doors" },
  { slug: "outdoor-pergola", source: "Peragola" },
  { slug: "custom-cabinet-system", source: "Cabnit" },
  { slug: "built-in-wardrobe-fit-out", source: "wardrobe" },
  { slug: "tv-wall-with-storage", source: "TV" },
  { slug: "majlis-seating", source: "Majlis" },
  { slug: "wood-wall-cladding", source: "Wall" },
  { slug: "signature-meeting-table", source: "Meeting Table" },
];

async function copyProjects() {
  for (const project of projectMappings) {
    const sourceDir = path.join(rootDir, project.source);
    const files = await readImageFiles(sourceDir);
    const outDir = path.join(publicDir, "projects", project.slug);

    await ensureDir(outDir);

    const selected = files.slice(0, 2);
    for (const [index, file] of selected.entries()) {
      const target = `${String(index + 1).padStart(2, "0")}.webp`;
      await writeWebp(path.join(sourceDir, file), path.join(outDir, target), 1600);
      if (index === 0) {
        await writeWebp(path.join(sourceDir, file), path.join(outDir, "cover.webp"), 1600);
      }
    }
  }
}

async function main() {
  await copyBrand();
  await copyHero();
  await copyWorkshop();
  await copyServicesAndGallery();
  await copyProjects();
  console.log("Processed ALKC image library into public/images.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
