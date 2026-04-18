// src/utils/mediaUpload.js
import { createClient } from "@supabase/supabase-js";

function cleanEnv(v) {
  // removes wrapping quotes + trims spaces
  return String(v ?? "").trim().replace(/^['"]|['"]$/g, "");
}

const supabaseUrl = cleanEnv(import.meta.env.VITE_SUPABASE_URL);
const supabaseKey = cleanEnv(import.meta.env.VITE_SUPABASE_ANON_KEY);
const bucket = cleanEnv(import.meta.env.VITE_SUPABASE_BUCKET) || "images";

if (!supabaseUrl) throw new Error("VITE_SUPABASE_URL is missing");
if (!supabaseKey) throw new Error("VITE_SUPABASE_ANON_KEY is missing");

const supabase = createClient(supabaseUrl, supabaseKey);

export default async function uploadFile(file, folder = "services") {
  if (!file) throw new Error("No file provided");

  const timestamp = Date.now();
  const safeName = String(file.name || "file")
    .replace(/\s+/g, "_")
    .replace(/[^a-zA-Z0-9._-]/g, ""); // keep filename safe

  const path = `${folder}/${timestamp}-${safeName}`;

  const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file, {
    upsert: false,
    cacheControl: "3600",
    contentType: file.type || "application/octet-stream",
  });

  if (uploadError) {
    // This is the common error if policies block upload
    throw new Error(`Supabase upload failed: ${uploadError.message}`);
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  const publicUrl = data?.publicUrl;

  if (!publicUrl) {
    throw new Error("Supabase did not return a public URL. Make bucket public.");
  }

  return publicUrl;
}