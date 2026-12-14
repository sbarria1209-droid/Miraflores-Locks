import {loadFile} from './archivos.js';
let busy=false,lastFile='quest';
const panel=document.getElementById('download-status-panel'),status=document.getElementById('download-status-text'),progress=document.getElementById('download-progress');
async function download(file){
 if(busy)return;busy=true;lastFile=file;panel.hidden=false;progress.value=0;
 document.getElementById('download-title').textContent=file==='quest'?'Miraflores Locks VR':'Guía final de Miraflores Locks';
 document.getElementById('download-retry').hidden=true;status.textContent='Preparando la descarga…';
 document.querySelectorAll('[data-file]').forEach(b=>{b.disabled=true;b.setAttribute('aria-busy','true');});
 try{
  const {blob,filename}=await loadFile(`descargas/${file}.json`,(received,total)=>{
   const pct=Math.round(received/total*100);progress.value=pct;
   const mb=n=>(n/1000000).toLocaleString('es',{maximumFractionDigits:1});
   status.textContent=`Descargando: ${pct}% · ${mb(received)} de ${mb(total)} MB`;
  });
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  status.textContent=file==='quest'?'Descarga enviada al navegador. Extrae todo el ZIP y sigue los pasos de instalación.':'PDF enviado al navegador para descargar. Puedes seguir usando esta página.';
 }catch(error){status.textContent=error.message;document.getElementById('download-retry').hidden=false;}
 finally{busy=false;document.querySelectorAll('[data-file]').forEach(b=>{b.disabled=false;b.removeAttribute('aria-busy');});}
}
document.querySelectorAll('[data-file]').forEach(b=>b.addEventListener('click',()=>download(b.dataset.file)));
document.getElementById('download-close').addEventListener('click',()=>{panel.hidden=true;});
document.getElementById('download-retry').addEventListener('click',()=>download(lastFile));
const size=document.getElementById('quest-file-size');
if(size)fetch('descargas/quest.json').then(r=>r.ok?r.json():null).then(m=>{if(m)size.textContent=(m.bytes/1000000).toLocaleString('es',{maximumFractionDigits:1})+' MB · Descarga para Windows';}).catch(()=>{});
const legacy={2:'indice',3:'pc',4:'pc',5:'preparacion',6:'quest',7:'instalacion',8:'preparacion',9:'instalacion',10:'instalacion',11:'uso',12:'uso',13:'uso',14:'uso',15:'soporte',16:'soporte'};
const match=location.hash.match(/^#pagina-(\d+)$/);if(match)location.replace('#'+(legacy[match[1]]||'indice'));
function active(){const hash=location.hash||'#indice';document.querySelectorAll('.section-tabs a').forEach(a=>{const selected=a.getAttribute('href')===hash;a.classList.toggle('is-active',selected);if(selected)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
addEventListener('hashchange',active);active();
