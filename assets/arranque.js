async function startGame() {
  const status = document.getElementById('descarga-estado');
  const progress = document.getElementById('descarga-progreso');
  const overlay = document.getElementById('descarga-inicial');
  const percentage = document.getElementById('descarga-porcentaje');
  const detail = document.getElementById('descarga-detalle');
  const retry = document.getElementById('reintentar-descarga');
  retry.addEventListener('click', () => location.reload());
  let url;
  try {
    if (!window.DecompressionStream) throw new Error('Actualiza Chrome o Edge para abrir este simulador.');
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) throw new Error('Se necesita WebGL 2. Activa la aceleración gráfica del navegador y revisa el controlador de video.');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    status.textContent = 'Descargando el simulador';
    const r = await fetch('assets/juego.json');
    if (!r.ok) throw new Error('No se pudo obtener la lista de archivos.');
    const manifest = await r.json();
    let received = 0;
    const chunks = [];
    for (const part of manifest.parts) {
      const response = await fetch(part.url);
      if (!response.ok) throw new Error('Falló la descarga. Comprueba tu conexión e inténtalo de nuevo.');
      const reader = response.body.getReader();
      const buffers = [];
      for (;;) {
        const {done, value} = await reader.read();
        if (done) break;
        buffers.push(value); received += value.length;
        progress.value = received / manifest.compressedBytes * 100;
        percentage.innerHTML = `${Math.min(100, Math.round(progress.value))}<span>%</span>`;
        const mb = n => (n / 1000000).toLocaleString('es', { maximumFractionDigits: 1 });
        detail.textContent = `${mb(received)} de ${mb(manifest.compressedBytes)} MB`;
      }
      const bytes = await new Blob(buffers).arrayBuffer();
      const digest = await crypto.subtle.digest('SHA-256', bytes);
      const hash = [...new Uint8Array(digest)].map(x => x.toString(16).padStart(2,'0')).join('');
      if (hash !== part.sha256) throw new Error('La descarga está incompleta. Pulsa Reintentar.');
      chunks.push(bytes);
    }
    status.textContent = 'Preparando el mundo 3D…';
    detail.textContent = 'Descarga completa · Abriendo la escena';
    document.getElementById('descarga-ayuda').textContent = 'En unos momentos aparecerá el menú del simulador.';
    const stream = new Blob(chunks).stream().pipeThrough(new DecompressionStream('gzip'));
    const scriptBytes = await new Response(stream).arrayBuffer();
    url = URL.createObjectURL(new Blob([scriptBytes],{type:'text/javascript'}));
    await new Promise((resolve,reject) => {
      const script = document.createElement('script');
      script.src=url; script.onload=resolve;
      script.onerror=()=>reject(new Error('No se pudo iniciar el simulador.'));
      document.body.append(script);
    });
    overlay.remove();
  } catch (error) {
    status.textContent = error.message || 'No se pudo cargar. Revisa tu conexión.';
    overlay.classList.add('is-error');
    document.getElementById('descarga-ayuda').textContent = 'Comprueba tu conexión o vuelve al inicio para consultar la guía.';
    retry.hidden=false;
  } finally { if (url) URL.revokeObjectURL(url); }
}
startGame();
