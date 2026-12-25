'use strict';
const $=id=>document.getElementById(id);
const strings={
 lesson:'Aos 0:39, a soma em mono perde 8,4 dB. Isso não indica qual instrumento mudou. Teste uma mix sua, ouça o refrão e alterne Mono. O que perdeu força?|At 0:39 the mono downmix loses 8.4 dB. This does not identify the instrument. Load your own mix, play the chorus and toggle Mono. What gets quieter?|A los 0:39 la suma en mono pierde 8,4 dB. No identifica el instrumento. Abre tu mezcla, escucha el estribillo y alterna Mono. ¿Qué pierde fuerza?',
 tryit:'Testar minha mix|Check my mix|Probar mi mezcla',
 link:'Copiar link do exemplo|Copy example link|Copiar enlace del ejemplo',
 done:'Link do exemplo copiado. Nenhum dado seu incluído.|Example link copied. No personal data included.|Enlace del ejemplo copiado sin datos personales.',
 code:'Código no GitHub|GitHub source|Código en GitHub',
 give:'Relatar problema no GitHub|Report a problem on GitHub|Informar de un problema en GitHub',
 issue:'Qual passo falhou? O que você esperava? Qual navegador e idioma? Use um caso fictício. Não envie áudio, nomes, relatórios privados ou arquivos.|Which step failed? What did you expect? Which browser and language? Use a synthetic case. Omit audio, names, private reports and attachments.|¿Qué paso falló? ¿Qué esperabas? ¿Qué navegador e idioma? Usa un ejemplo ficticio. No incluyas audio, nombres, informes privados ni archivos.',
 lab:'Análise de áudio|Mix check|Análisis de audio',
 pageTitle:'Análise de áudio e teste em mono|Mix check & mono test|Análisis de audio y prueba en mono',
 title:'Confira sua mix|Check your mix|Revisa tu mezcla',
 line:'antes de lançar.|before release.|antes de publicar.',
 lead:'Ache picos, ouça o que muda em mono e compare duas versões. Seu áudio fica no dispositivo.|Find peaks, hear what changes in mono and compare versions. Your audio stays on your device.|Encuentra picos, escucha qué cambia en mono y compara dos versiones. El audio se queda en tu dispositivo.',
 open:'Escolher áudio|Choose audio|Elegir audio',
 sample:'Ver exemplo|Example report|Ver ejemplo',
 limit:'Ou arraste aqui · WAV, MP3 e outros · até 5 min e 90 MB|Or drop a file here · WAV, MP3 and more · up to 5 min and 90 MB|O arrastra aquí · WAV, MP3 y más · hasta 5 min y 90 MB',
 d:'Encontre o trecho|Find the moment|Encuentra el momento',
 dt:'Vá direto ao ponto em que o sinal encosta no limite e confira se a voz distorce.|Jump to a peak to check whether the vocal breaks up.|Ve al pico y comprueba si se distorsiona la voz.',
 m:'Confira em mono|Check mono playback|Comprueba en mono',
 mt:'Se o refrão perde força, alterne entre estéreo e mono. Teste os efeitos de abertura na sessão.|If the chorus loses impact, switch between stereo and mono. Check widening effects in your session.|Si el estribillo pierde fuerza, alterna entre estéreo y mono. Revisa los efectos de amplitud en tu sesión.',
 r:'Compare versões|Compare versions|Compara versiones',
 rt:'Carregue uma segunda mix com o mesmo início. A comparação com volume aproximado ajuda a ouvir diferenças de timbre.|Load a second mix with the same start point. Level matching helps you hear differences in tone.|Carga otra mezcla con el mismo inicio. Igualar el volumen ayuda a distinguir cambios de timbre.',
 privacy:'Processamento local · sem cadastro ou envio de arquivos|On-device analysis · no account or uploads|Análisis local · sin registro ni subida de archivos',
 catalog:'Conferir ISRC e UPC no Toolkit|Check ISRC and UPC in Toolkit|Revisar ISRC y UPC en Toolkit',
 wait:'Lendo e medindo o áudio…|Decoding and measuring audio…|Leyendo y midiendo el audio…',
 replace:'Trocar A|Replace A|Cambiar A',ref:'Adicionar B|Add B|Añadir B',swap:'Trocar B|Replace B|Cambiar B',detach:'Remover B|Remove B|Quitar B',clear:'Fechar|Close|Cerrar',
 play:'Ouvir|Play|Escuchar',pause:'Pausar|Pause|Pausar',match:'Nivelar A/B|Match A/B|Igualar A/B',
 review:'O que conferir|What to check|Qué revisar',tech:'Detalhes técnicos|Technical details|Detalles técnicos',
 caveat:'Estimativas sobre o áudio decodificado a 48 kHz. LUFS e pico real seguem o método BS.1770 com interpolação 4× para o pico. A perda em mono compara a soma média com a energia estéreo em janelas de até 0,5 s. Silêncio nas pontas usa −60 dBFS. Estes alertas orientam a escuta e não certificam a entrega.|Estimates on audio decoded at 48 kHz. LUFS and true peak use the BS.1770 method with 4× peak interpolation. Mono loss compares the averaged downmix with stereo energy in windows up to 0.5 s. Quiet edges use −60 dBFS. Listening cues only, not delivery certification.|Estimaciones del audio decodificado a 48 kHz. LUFS y pico real usan el método BS.1770 con interpolación 4× para el pico. La pérdida en mono compara la suma media con la energía estéreo en ventanas de hasta 0,5 s. Los extremos usan −60 dBFS. Son indicaciones de escucha, no certificación.',
 save:'Baixar relatório JSON|Download JSON report|Descargar informe JSON',copy:'Copiar para IA|Copy for AI|Copiar para IA',
 example:'Exemplo numérico · sem áudio|Numeric example · no audio|Ejemplo numérico · sin audio',
 mono:'A soma em mono perde força aqui. Alterne Mono e confira se uma parte importante some. Revise polaridade, atrasos e efeitos estéreo.|The mono downmix loses energy here. Toggle Mono and listen for missing parts. Check polarity, delays and stereo effects.|La suma en mono pierde energía aquí. Alterna Mono y escucha si falta algo. Revisa polaridad, retardos y efectos estéreo.',
 rail:'Amostras consecutivas perto do limite. Confira possível distorção na gravação ou no limitador.|Consecutive samples near full scale. Check the recording or limiter for distortion.|Muestras seguidas cerca del límite. Revisa si hay distorsión en la toma o en el limitador.',
 over:'Pico estimado em 0 dBTP ou acima. Confira a saída do limitador e teste uma cópia com mais margem.|Estimated peak at or above 0 dBTP. Check the limiter output and try a copy with more headroom.|Pico estimado de 0 dBTP o más. Revisa el limitador y prueba una copia con más margen.',
 head:'Confira se a pausa antes da entrada é intencional.|Check whether the pause before the entrance is intentional.|Comprueba si la pausa inicial es intencional.',
 tail:'Confira a cauda do áudio antes de cortar o silêncio final.|Check reverb tails before trimming the quiet ending.|Revisa la cola de reverberación antes de recortar el final.',
 pan:'Diferença de pelo menos 4 dB entre canais. Verifique o panorama. Pode ser intencional.|Channels differ by at least 4 dB. Check panning. It may be intentional.|Hay al menos 4 dB entre canales. Revisa el panorama. Puede ser intencional.',
 channel:'Um canal está vazio. Confira o roteamento de exportação.|One channel is empty. Check export routing.|Un canal está vacío. Revisa el enrutamiento.',
 silent:'Só há silêncio digital. Verifique a seleção e saídas antes de exportar de novo.|Digital silence only. Check selection and output routing before exporting again.|Solo hay silencio digital. Revisa la selección y las salidas antes de volver a exportar.',
 low:'Sinal muito baixo. Confira a gravação antes de aumentar o volume.|Very low signal. Check the recording before raising the volume.|Señal muy baja. Revisa la grabación antes de subir el volumen.',
 offset:'Há um desvio do centro da onda. Verifique o nível DC na fonte.|Waveform offset detected. Check DC at the source.|Desplazamiento de la onda. Comprueba el nivel DC de la fuente.',
 short:'Trecho curto demais para LUFS integrado.|Too short for integrated LUFS.|Fragmento demasiado corto para LUFS integrados.',
 ok:'Nenhum alerta automático. Confira o trecho de maior pico e ouça a faixa inteira antes de entregar.|No automatic flags. Check the highest peak and listen through before delivery.|Sin alertas automáticas. Revisa el pico máximo y escucha toda la pista antes de entregar.',
 loud:'Volume integrado|Integrated loudness|Volumen integrado', tp:'Pico real estimado|Estimated true peak|Pico real estimado', p:'Pico de amostra|Sample peak|Pico de muestra',loss:'Maior perda em mono|Worst mono loss|Mayor pérdida en mono',
 corr:'Correlação L/R|L/R correlation|Correlación L/R',balance:'Direito menos esquerdo|Right minus left|Derecho menos izquierdo',crest:'Fator de crista|Crest factor|Factor de cresta',intro:'Pausa inicial|Quiet start|Pausa inicial',end:'Pausa final|Quiet end|Pausa final',
 same:'O nivelamento só muda a escuta. As medidas são das versões originais.|Level matching only affects playback. Measurements use the originals.|La igualación solo afecta la escucha. Las medidas son de los originales.',
 bad:'Não foi possível ler. Use áudio mono ou estéreo de até 5 min e 90 MB. Tente WAV ou MP3.|Cannot read this file. Use mono or stereo up to 5 min and 90 MB. Try WAV or MP3.|No se pudo leer. Usa audio mono o estéreo de hasta 5 min y 90 MB. Prueba WAV o MP3.',
 copied:'Resumo copiado, sem nome de arquivo ou áudio.|Summary copied without filenames or audio.|Resumen copiado sin nombres ni audio.',
 prompt:'Interprete estas medições de áudio em português. Priorize três verificações auditivas, cite os tempos e sugira testes reversíveis. Não presuma que ouviu a faixa.|Interpret these audio readings. Prioritize three listening checks, cite timestamps and suggest reversible tests. Do not assume you heard the track.|Interpreta estas medidas en español. Prioriza tres comprobaciones auditivas, cita tiempos y sugiere pruebas reversibles. No asumas que escuchaste la pista.',
 noCopy:'Use o relatório JSON. O navegador bloqueou a cópia.|Use the JSON report. Clipboard access was blocked.|Usa el informe JSON. El navegador bloqueó la copia.',
 noPlay:'Reprodução indisponível neste navegador.|Playback unavailable in this browser.|Reproducción no disponible en este navegador.'
};
function surface(id){
 const el=$(id),w=el.clientWidth,h=el.clientHeight,s=Math.min(devicePixelRatio||1,2);
 if(el.width!==Math.floor(w*s)||el.height!==Math.floor(h*s)){el.width=w*s;el.height=h*s}const c=el.getContext('2d');c.setTransform(s,0,0,s,0,0);c.clearRect(0,0,w,h);return [c,w,h]
}
function art(){
 const [c,w,h]=surface('art');if(!w)return;
 c.fillStyle='#e0ffe41c';for(let x=0;x<w;x+=18)for(let y=0;y<h;y+=18)c.fillRect(x,y,1,1);
 const grad=c.createLinearGradient(0,0,w,0);
 ['#487e60','#83daa0','#c5ff6c','#dcff87','#79ce99'].forEach((v,i)=>grad.addColorStop(i/4,v));
 c.strokeStyle=grad;c.lineWidth=.94;
 for(let i=0;i<83;i++){
  let a=i/82;c.beginPath();c.globalAlpha=.35+.49*Math.pow(Math.cos(a*4),2);
  for(let j=0;j<=700;j++){
   let u=j/700, env=Math.exp(-((u-.62)**2)*14);
   let v=(.09+.91*env)*(.29*Math.sin(12*u-3*a+.3)+.13*Math.sin(22*u+2.9*a)+.04*Math.sin(33*u-5*a));
   c.lineTo(u*w,h*(.51+v+.12*(a-.5)))
  }c.stroke()
 }
}
let lang,tracks=[],active=0,target=0,loading=false,ctx,source,started=0,at=0,raf,cols=[];
const current=()=>tracks[active];
const tr=k=>strings[k].split('|')[lang];
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const paint=(id,s)=>$(id).textContent=s;
const decimal=()=>lang===1?'.':',';
const fixed=(n,digits)=>n.toFixed(digits).replace('.',decimal());
const number=(n,unit='')=>n===null?'N/A':fixed(n,1)+' '+unit;
const pressed=id=>$(id).getAttribute('aria-pressed')==='true';
function language(){
  const letters=['pt','en','es'];
  lang=letters.indexOf(location.hash.slice(1));
  if(lang<0) lang=letters.indexOf(navigator.language.slice(0,2));
  if(lang<0) lang=1;
  document.documentElement.lang=['pt-BR','en','es'][lang];
  document.title='NeuroKai Audio Lab • '+tr('pageTitle');
  document.querySelectorAll('nav a').forEach((a,i)=>a.setAttribute('aria-current',i===lang));
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=tr(el.dataset.t));
  $('seek').setAttribute('aria-label',['Posição em segundos','Position in seconds','Posición en segundos'][lang]);
  document.querySelector('footer a').hash=letters[lang];
  $('give').search=new URLSearchParams({title:'[Audio Lab] ',body:tr('issue')});
  render();
}
function fail(s=''){$('fail').hidden=!s;paint('fail',s)}
async function load(f,i){
  if(!f||loading||document.querySelector('dialog[open]'))return;
  pause();fail();loading=true;$('loading').hidden=false;
  document.querySelectorAll('button').forEach(btn=>btn.disabled=true);
  try{
    if(!f.size||f.size>90000000)throw Error();
    const buf=await new OfflineAudioContext(2,1,48000).decodeAudioData(await f.arrayBuffer());
    if(buf.numberOfChannels>2||buf.sampleRate!==48000||buf.duration>300)throw Error();
    await new Promise(resolve=>setTimeout(resolve,20));
    const report=audioReport(buf.getChannelData(0),buf.numberOfChannels===2?buf.getChannelData(1):null);
    if(!tracks[0]?.buf)tracks=[];
    clearDemo();
    if(!tracks.length)i=0;
    tracks[i]={buf,report,name:f.name};at=0;active=i;
    $('mono').setAttribute('aria-pressed',false);
  }catch{fail(tr('bad'))}
  finally{
    loading=false;$('loading').hidden=true;
    document.querySelectorAll('button').forEach(btn=>btn.disabled=false);render()
  }
}
document.querySelectorAll('[data-load]').forEach(btn=>btn.onclick=()=>{
  target=+btn.dataset.load;$('file').click()
});
$('file').onchange=e=>{load(e.target.files[0],target);e.target.value=''};
document.ondragover=e=>{e.preventDefault();document.body.classList.add('drag')};
document.ondragleave=()=>document.body.classList.remove('drag');
document.ondrop=e=>{e.preventDefault();document.body.classList.remove('drag');if(!document.querySelector('dialog[open]'))load(e.dataTransfer.files[0],0)};
$('sample').onclick=()=>{
  fail();
  // Fixed illustrations only. No playable audio or user activity is simulated.
  tracks=[{report:{seconds:60,channels:2,lufs:-12.4,samplePeakDbfs:-.2,estimatedTruePeakDbtp:.3,
    peakSeconds:13.25,rmsDbfs:-15.5,crestDb:15.3,rightMinusLeftDb:.3,correlation:.54,worstMonoLossDb:8.4,
    leadSeconds:.02,tailSeconds:.4,flags:[{code:'over',seconds:13.25},{code:'mono',seconds:39}]}}];
  active=0;render();$('name').focus({preventScroll:true})
};
function entries(el,list){
  el.replaceChildren();
  for(const [key,val] of list){
    const div=document.createElement('div'),label=document.createElement('small');
    const value=document.createElement(el.id==='meters'?'strong':'span');
    label.textContent=key;value.textContent=val;div.append(label,value);el.append(div)
  }
}
function render(){
  const track=current(),both=tracks.length===2;
  paint('feedback','');$('intro').hidden=!!track;$('desk').hidden=!track;
  if(!track){paint('name','');paint('one','');paint('two','');$('notes').replaceChildren();art();return}
  const {buf,report:r}=track;
  $('listen').hidden=$('ref').hidden=!buf;
  $('lesson').hidden=!!buf;
  $('replace').classList.toggle('green',!buf);
  paint('replace',tr(buf?'replace':'tryit'));
  if($('rescue'))$('rescue').hidden=!buf;
  $('switch').hidden=$('delta').hidden=!both;
  paint('name',buf?track.name:tr('example'));
  if(!both){paint('one','');paint('two','')}
  paint('meta',(active?'B':'A')+' / '+clock(r.seconds)+' / '+(r.channels===1?'Mono':'Stereo'));
  paint('ref',tr(both?'swap':'ref'));paint('play',tr(source?'pause':'play'));
  $('mono').disabled=r.channels===1;
  $('match').hidden=!both||tracks.some(t=>t.report.lufs===null);
  if(both){
    paint('one','A · '+tracks[0].name);paint('two','B · '+tracks[1].name);
    $('one').setAttribute('aria-pressed',!active);$('two').setAttribute('aria-pressed',!!active);
    const x=tracks[0].report,y=tracks[1].report;
    const delta=(k,u)=>x[k]===null||y[k]===null?'N/A':number(y[k]-x[k],u);
    paint('delta','B − A · '+delta('lufs','LU')+' / '+delta('estimatedTruePeakDbtp','dBTP')+' · '+tr('same'))
  }
  entries($('meters'),[[tr('loud'),number(r.lufs,'LUFS')],[tr('tp'),number(r.estimatedTruePeakDbtp,'dBTP')],
    [tr('p'),number(r.samplePeakDbfs,'dBFS')],[tr('loss'),number(r.worstMonoLossDb,'dB')]]);
  entries($('more'),[['RMS',number(r.rmsDbfs,'dBFS')],[tr('crest'),number(r.crestDb,'dB')],[tr('balance'),number(r.rightMinusLeftDb,'dB')],
    [tr('corr'),r.correlation==null?'N/A':fixed(r.correlation,3)],[tr('intro'),number(r.leadSeconds,'s')],[tr('end'),number(r.tailSeconds,'s')]]);
  $('notes').replaceChildren();
  for(const flag of r.flags.length?r.flags:[{code:'ok',seconds:r.peakSeconds}]){
    const line=document.createElement('div'),button=document.createElement(buf?'button':'time'),p=document.createElement('p');
    button.textContent=clock(flag.seconds)+decimal()+String(Math.floor(flag.seconds*10)%10);button.disabled=!buf||loading;
    if(buf)button.onclick=()=>seek(Math.max(0,flag.seconds-.4));
    p.textContent=tr(flag.code);line.append(button,p);$('notes').append(line)
  }
  if(buf){$('seek').max=buf.duration;plot()}
}
function plot(){
  const {buf}=current(),n=Math.max(1,Math.floor($('chart').clientWidth/3));
  const l=buf.getChannelData(0),r=buf.numberOfChannels===1?l:buf.getChannelData(1);
  cols=[];
  for(let i=0;i<n;i++){
    let m=0;
    for(let j=Math.floor(i*l.length/n);j<Math.floor((i+1)*l.length/n);j++)m=Math.max(m,Math.abs(l[j]),Math.abs(r[j]));
    cols.push(Math.sqrt(Math.min(1,m)))
  }
  draw()
}
function draw(){
  const [c,w,h]=surface('wave'),t=current(),d=t.buf.duration,x=w*at/d;
  cols.forEach((p,i)=>{
    c.fillStyle=i*3<=x?'#c2fb6d':'#839489';const m=Math.max(1,p*h*.44);c.fillRect(i*3,h/2-m,2,2*m)
  });
  c.fillStyle='#ffad6a';for(const f of t.report.flags)c.fillRect(w*f.seconds/d,0,3,h*.19);
  c.fillStyle='white';c.fillRect(Math.min(w-2,x),0,2,h);
  $('seek').value=at;paint('time',clock(at)+' / '+clock(d))
}
function pause(){
  if(!source)return;
  at=Math.max(0,Math.min(ctx.currentTime-started,current().buf.duration));
  source.stop();source.disconnect();source=null;cancelAnimationFrame(raf);paint('play',tr('play'));draw()
}
function tick(){
  if(!source)return;
  at=Math.max(0,ctx.currentTime-started);
  if(at>=current().buf.duration){pause();at=0;draw();return}
  draw();raf=requestAnimationFrame(tick)
}
function start(){
  const t=current();
  if(at>=t.buf.duration)at=0;
  const node=ctx.createBufferSource(),gain=ctx.createGain();
  node.buffer=t.buf;
  if(pressed('mono')){gain.channelCount=1;gain.channelCountMode='explicit'}
  const matching=!$('match').hidden&&pressed('match');
  const offset=matching?Math.min(...tracks.map(v=>v.report.lufs))-t.report.lufs:0;
  const headroom=Math.max(0,...(matching?tracks:[t]).map(v=>(v.report.estimatedTruePeakDbtp??-1)+1));
  gain.gain.value=10**((offset-headroom)/20);
  node.connect(gain).connect(ctx.destination);node.onended=()=>gain.disconnect();
  started=ctx.currentTime-at;node.start(0,at);source=node;paint('play',tr('pause'));tick()
}
$('play').onclick=async()=>{
  if(source)return pause();
  try{ctx??=new AudioContext();await ctx.resume();if(current()?.buf&&!source&&!loading)start()}catch{fail(tr('noPlay'))}
};
function seek(t){const play=!!source;pause();at=t;if(play)start();else draw()}
$('seek').oninput=e=>seek(+e.target.value);
for(const id of ['mono','match'])$(id).onclick=()=>{
  const play=!!source;pause();$(id).setAttribute('aria-pressed',!pressed(id));if(play)start()
};
function swap(i){
  const play=!!source;pause();active=i;
  if(at>=current().buf.duration)at=0;
  render();if(play)start()
}
$('one').onclick=()=>swap(0);$('two').onclick=()=>swap(1);
$('detach').onclick=()=>{pause();tracks.length=1;active=0;at=0;render()};
function clearDemo(){
  if(location.protocol.startsWith('http')&&new URLSearchParams(location.search).has('demo')){
    history.replaceState(null,'',location.pathname+location.hash)
  }
}
$('reset').onclick=()=>{clearDemo();pause();tracks=[];active=0;at=0;cols=[];fail();render();document.querySelector('#intro button').focus()};
function reportJSON(){
  return JSON.stringify({schema:'neurokai-audio-lab/1',example:!current().buf,analysisHz:48000,
    A:tracks[0].report,B:tracks[1]?.report},null,2)
}
$('save').onclick=()=>{
  const url=URL.createObjectURL(new Blob([reportJSON()],{type:'application/json'})),a=document.createElement('a');
  a.href=url;a.download=current().buf?'audio-lab.json':'audio-lab-example.json';
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
};
$('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(tr('prompt')+'\n'+reportJSON());paint('feedback',tr('copied'))}
  catch{paint('feedback',tr('noCopy'))}
};
$('share').onclick=async()=>{
  const url='https://neurokai.github.io/audio-lab/?demo=1#'+['pt','en','es'][lang];
  try{await navigator.clipboard.writeText(url);paint('feedback',tr('done'))}
  catch{paint('feedback',url)}
};
window.onresize=()=>current()?.buf?plot():art();
window.onhashchange=language;
language();
if(new URLSearchParams(location.search).get('demo')==='1')$('sample').click();
