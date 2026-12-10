// Does a file's content match what its name says? Only looks at the first bytes (the "magic number"),
// enough to refuse a renamed program or web page.
const starts = (b: Uint8Array, sig: number[]) => sig.every((v, i) => b[i] === v);
const ZIP = [0x50, 0x4b, 0x03, 0x04];
const OLE = [0xd0, 0xcf, 0x11, 0xe0];

export function contentMatches(contentType: string, start: Uint8Array): boolean {
  switch (contentType) {
    case "image/jpeg":
      return starts(start, [0xff, 0xd8, 0xff]);
    case "application/pdf":
      return new TextDecoder("latin1").decode(start).includes("%PDF-"); // may follow a few stray bytes
    case "application/msword":
    case "application/vnd.ms-excel":
      return starts(start, OLE);
    case "application/vnd.google-earth.kml+xml":
      return /^\uFEFF?\s*<(\?xml|kml)/i.test(new TextDecoder().decode(start));
    default: // docx, xlsx, kmz and zip are all ZIP files
      return starts(start, ZIP);
  }
}
