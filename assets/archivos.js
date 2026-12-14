export async function loadFile(manifestUrl, onProgress = () => {}) {
  const response = await fetch(manifestUrl);
  if (!response.ok) throw new Error('No se pudo iniciar la descarga. Inténtalo de nuevo.');
  const manifest = await response.json();
  const chunks = []; let received = 0;
  for (const part of manifest.parts) {
    const response = await fetch(part.url);
    if (!response.ok) throw new Error('La descarga se interrumpió. Revisa tu conexión e inténtalo otra vez.');
    const buffers = [], reader = response.body.getReader();
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      buffers.push(value); received += value.length;
      onProgress(received, manifest.bytes);
    }
    const bytes = await new Blob(buffers).arrayBuffer();
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    const hash = [...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,'0')).join('');
    if (bytes.byteLength !== part.size || hash !== part.sha256) throw new Error('El archivo llegó incompleto. Vuelve a descargarlo.');
    chunks.push(bytes);
  }
  return {blob:new Blob(chunks,{type:manifest.mime||'application/zip'}), filename:manifest.filename};
}
