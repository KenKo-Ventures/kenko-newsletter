import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

// Read credentials from environment variables (secure)
const ACCESS_KEY_ID = process.env.R2_ACCESS_KEY_ID || "";
const SECRET_ACCESS_KEY = process.env.R2_SECRET_ACCESS_KEY || "";
const ACCOUNT_ID = process.env.R2_ACCOUNT_ID || "";
const BUCKET_NAME = process.env.R2_BUCKET_NAME || "kenko-newsletter";

// The S3 API Endpoint for uploading
const ENDPOINT = `https://${ACCOUNT_ID}.r2.cloudflarestorage.com`;

// Public Access URL
// NOTE: Ensure "Public Access" is enabled in your Cloudflare R2 Bucket settings.
// Use the "Public R2.dev Bucket URL" provided in your dashboard settings here.
// It typically looks like: https://pub-<random_hash>.r2.dev
// Since we don't have the exact hash, we are constructing a placeholder. 
// YOU MUST REPLACE THIS BASE URL WITH YOUR ACTUAL PUBLIC BUCKET URL from Cloudflare.
const PUBLIC_URL_BASE = `https://pub-${ACCOUNT_ID}.r2.dev`;

export const uploadToR2 = async (file: File, path: string = 'images'): Promise<string> => {
  const client = new S3Client({
    region: "auto",
    endpoint: ENDPOINT,
    credentials: {
      accessKeyId: ACCESS_KEY_ID,
      secretAccessKey: SECRET_ACCESS_KEY,
    },
    forcePathStyle: true,
  });

  // Sanitize filename
  const cleanName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
  const filename = `${path}/${Date.now()}-${cleanName}`;

  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: filename,
    Body: file,
    ContentType: file.type,
  });

  try {
    await client.send(command);
    // Return the public URL that can be embedded in HTML
    return `${PUBLIC_URL_BASE}/${filename}`;
  } catch (error) {
    console.error("R2 Upload failed.", error);
    // We strictly throw the error now, no local fallback.
    throw new Error(
      `Failed to upload image to R2: ${error instanceof Error ? error.message : 'Unknown error'}. ` +
      `Check your CORS settings in Cloudflare Dashboard.`
    );
  }
};