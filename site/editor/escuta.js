// Escuta a fala no próprio computador (Whisper). O som não sai daqui. O modelo é baixado uma vez e fica guardado no navegador.
import {pipeline} from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.4.0/dist/transformers.min.js';
const TURBO=['onnx-community/whisper-large-v3-turbo_timestamped',{device:'webgpu',dtype:{encoder_model:'q4',decoder_model_merged:'q4'}}];
const LEVE=['onnx-community/whisper-small_timestamped',{device:'wasm',dtype:'q8'}]; // sem placa de vídeo ou no celular
let ouve;
onmessage=async ({data:{som,forte}})=>{const diz=(tipo,v)=>postMessage({tipo,v});
  try{
    if(!ouve)for(const [m,o] of forte?[TURBO,LEVE]:[LEVE]){const arq={};
      try{ouve=await pipeline('automatic-speech-recognition',m,{...o,progress_callback:p=>{if(p.status==='progress'&&p.total){arq[p.file]=[p.loaded,p.total];const v=Object.values(arq);diz('baixa',[v.reduce((s,x)=>s+x[0],0),v.reduce((s,x)=>s+x[1],0)])}}});
        await ouve(new Float32Array(16000),{language:'portuguese'});break}
      catch(e){ouve=null;if(o.device==='wasm')throw e;console.warn('Sem placa de vídeo:',e.message)}}
    diz('ouve');
    // Pedaços de até 28 s, cortados no ponto mais quieto: nenhuma palavra é partida.
    const SR=16000,P=[];let i=0;while(i<som.length){let f=Math.min(som.length,i+28*SR);if(f<som.length){let q=1e9,m=f;for(let j=i+18*SR;j<f-1600;j+=800){let e=0;for(let k=j;k<j+1600;k+=4)e+=som[k]*som[k];if(e<q){q=e;m=j+800}}f=m}P.push([i,f]);i=f}
    const ADIANTA=.22; // o Whisper marca cada palavra um pouco depois do som; medido em 31/12/2026
    const W=[];let n=0;for(const [a,b] of P){const x=som.subarray(a,b);let e=0;for(const v of x)e+=v*v;
      if(Math.sqrt(e/x.length)>.002){const r=await ouve(x,{language:'portuguese',task:'transcribe',return_timestamps:'word'});
        for(const c of r.chunks||[]){const i=Math.max(0,a/SR+c.timestamp[0]-ADIANTA);W.push([i,Math.max(i+.08,a/SR+(c.timestamp[1]??c.timestamp[0]+.3)-ADIANTA),c.text.trim()])}}
      diz('anda',[++n,P.length])}
    diz('pronto',W);
  }catch(e){diz('erro',e.message)}};
