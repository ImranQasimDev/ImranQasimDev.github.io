/* Browser-side helpers for images, files and video links. */

export function slugify(text) {
  return (text || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 60);
}

function readAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("This file is not an image the browser can read."));
    image.src = src;
  });
}

/* Resizes to at most maxSize px and converts to WebP, like the existing images. */
export async function imageToWebp(file, maxSize = 1600, quality = 0.84) {
  const source = await readAsDataUrl(file);
  const image = await loadImage(source);
  const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
  let dataUrl = canvas.toDataURL("image/webp", quality);
  let extension = "webp";
  if (!dataUrl.startsWith("data:image/webp")) {
    dataUrl = canvas.toDataURL("image/jpeg", quality);
    extension = "jpg";
  }
  return { dataUrl, base64: dataUrl.split(",")[1], extension };
}

export async function fileToBase64(file) {
  const dataUrl = await readAsDataUrl(file);
  return { dataUrl, base64: dataUrl.split(",")[1] };
}

export function uniqueName(prefix = "img") {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

/* Accepts a Google Drive or YouTube link and returns an embeddable link plus a default thumbnail. */
export function parseVideoLink(link) {
  const url = (link || "").trim();
  if (!url) return null;

  const drive = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{10,})/);
  if (drive) {
    return {
      embed: `https://drive.google.com/file/d/${drive[1]}/preview`,
      thumbnail: `https://drive.google.com/thumbnail?id=${drive[1]}&sz=w1280`,
    };
  }

  const youtube = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  if (youtube) {
    return {
      embed: `https://www.youtube.com/embed/${youtube[1]}`,
      thumbnail: `https://img.youtube.com/vi/${youtube[1]}/hqdefault.jpg`,
    };
  }

  if (/^https:\/\//.test(url)) return { embed: url, thumbnail: "" };
  return null;
}
