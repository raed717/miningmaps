// Server-only: the private Neon Object Storage bucket for provider uploads (S3-compatible).
// Files go straight from the browser to the bucket with a signed link, because Vercel functions
// refuse request bodies over 4.5 MB.
import { DeleteObjectsCommand, GetObjectCommand, HeadObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

type Storage = { client: S3Client; bucket: string };
let cached: Storage | null = null;

/** Null until the NEON_STORAGE_* variables are set; uploads are then switched off. */
export function getStorage(): Storage | null {
  if (cached) return cached;
  // Our own names, not AWS_*: Vercel sets some AWS_* variables itself.
  const endpoint = process.env.NEON_STORAGE_ENDPOINT;
  const accessKeyId = process.env.NEON_STORAGE_ACCESS_KEY_ID;
  const secretAccessKey = process.env.NEON_STORAGE_SECRET_ACCESS_KEY;
  if (!endpoint || !accessKeyId || !secretAccessKey) return null;
  cached = {
    bucket: process.env.NEON_STORAGE_BUCKET || "provider-uploads",
    client: new S3Client({
      endpoint,
      region: process.env.NEON_STORAGE_REGION || "us-east-2",
      credentials: { accessKeyId, secretAccessKey },
      forcePathStyle: true, // Neon only supports path-style addressing
      requestChecksumCalculation: "WHEN_REQUIRED", // otherwise signed links demand a checksum header
      responseChecksumValidation: "WHEN_REQUIRED",
    }),
  };
  return cached;
}

/** Link to upload one file. The exact size and type are signed, so anything else is refused (403). */
export function signUpload({ client, bucket }: Storage, key: string, contentType: string, size: number) {
  return getSignedUrl(
    client,
    new PutObjectCommand({ Bucket: bucket, Key: key, ContentType: contentType, ContentLength: size }),
    { expiresIn: 15 * 60, signableHeaders: new Set(["host", "content-type", "content-length"]) }
  );
}

/** Link to read one file. Pass a file name to set what the browser saves it as. */
export function signDownload(
  { client, bucket }: Storage,
  key: string,
  opts: { expiresIn?: number; fileName?: string; inline?: boolean } = {}
) {
  return getSignedUrl(
    client,
    new GetObjectCommand({
      Bucket: bucket,
      Key: key,
      ...(opts.fileName
        ? {
            ResponseContentDisposition: `${opts.inline ? "inline" : "attachment"}; filename*=UTF-8''${encodeURIComponent(opts.fileName).replace(/['()*]/g, (c) => "%" + c.charCodeAt(0).toString(16))}`,
          }
        : {}),
    }),
    { expiresIn: opts.expiresIn ?? 3600 }
  );
}

/** Size and first bytes of an uploaded file, or null when it isn't there. */
export async function inspectObject({ client, bucket }: Storage, key: string) {
  try {
    const head = await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
    const part = await client.send(new GetObjectCommand({ Bucket: bucket, Key: key, Range: "bytes=0-1023" }));
    return { size: head.ContentLength ?? 0, start: (await part.Body?.transformToByteArray()) ?? new Uint8Array() };
  } catch (error) {
    if ((error as { $metadata?: { httpStatusCode?: number } }).$metadata?.httpStatusCode === 404) return null;
    throw error;
  }
}

/** Best effort: a file left behind wastes space but breaks nothing. */
export async function deleteObjects({ client, bucket }: Storage, keys: string[]) {
  if (!keys.length) return;
  try {
    await client.send(
      new DeleteObjectsCommand({ Bucket: bucket, Delete: { Objects: keys.map((Key) => ({ Key })), Quiet: true } })
    );
  } catch (error) {
    console.error("deleteObjects failed:", error);
  }
}
