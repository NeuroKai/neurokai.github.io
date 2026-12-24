// 48 kHz, mono/stereo. ITU-R BS.1770-5, Annexes 1 and 2.
// Measurements are estimates on decoded samples. No audio leaves this page.
'use strict';
function audioReport(left, right) {
  const rate = 48000, step = 4800, n = left.length;
  if (!n || (right && right.length !== n)) throw Error('Invalid shape');
  const power = new Float64Array(Math.floor(n / step));
  const db = p => p > 0 ? 10*Math.log10(p) : null;
  const round = x => x === null ? null : Math.round(x*1000)/1000;
  const flags = [];
  const flag = (code,i) => flags.push({code,seconds:round(i/rate)});
  let peak=0, peakAt=0, tp=0, tpAt=0, rail=-1, dc=0;
  // Four polyphase FIR branches, with symmetry between phases 0/3 and 1/2.
  const a=[14,90,-161,272,-487,1125,7964,-838,390,-218,122,-68];
  const b=[-239,240,-424,730,-1364,3810,6388,-1641,832,-477,271,-155];
  const phases=[a,b,[...b].reverse(),[...a].reverse()].map(p=>p.map(v=>v/8192));
  function channel(samples) {
    let x1=0,x2=0,y1=0,y2=0,z1=0,z2=0,energy=0,sum=0,run=0;
    for(let i=0;i<n;i++) {
      const x=samples[i];
      if(!Number.isFinite(x)) throw Error('Invalid samples');
      sum+=x; energy+=x*x;
      if(Math.abs(x)>peak){peak=Math.abs(x);peakAt=i}
      run=Math.abs(x)>=.9999 && x*x1>0 ? run+1 : Math.abs(x)>=.9999 ? 1 : 0;
      if(run===3 && (rail<0 || i-2<rail)) rail=i-2;
      const y=1.53512485958697*x-2.69169618940638*x1+1.19839281085285*x2
              +1.69065929318241*y1-.73248077421585*y2;
      const z=y-2*y1+y2+1.99004745483398*z1-.99007225036621*z2;
      x2=x1;x1=x;y2=y1;y1=y;z2=z1;z1=z;
      if(i<power.length*step) power[(i/step)|0]+=z*z/step;
    }
    dc=Math.max(dc,Math.abs(sum/n));
    const padded=new Float32Array(n+22);
    padded.set(samples,11);
    for(const h of phases) {
      for(let i=0;i<n+11;i++) {
        let value=0;
        for(let k=0;k<12;k++) value+=padded[i+k]*h[k];
        if(Math.abs(value)>tp){tp=Math.abs(value);tpAt=Math.max(0,Math.min(n-1,i-5))}
      }
    }
    return energy;
  }
  const l=channel(left), r=right?channel(right):l;
  if(tp<peak){tp=peak;tpAt=peakAt}
  const blocks=[];
  for(let i=3;i<power.length;i++) {
    const e=(power[i]+power[i-1]+power[i-2]+power[i-3])/4;
    if(e>10**((-70+.691)/10)) blocks.push(e);
  }
  const mean=v=>v.reduce((x,y)=>x+y,0)/v.length;
  const threshold=blocks.length ? mean(blocks)/10 : 0;
  const integrated=blocks.length ? db(mean(blocks.filter(x=>x>threshold)))-.691 : null;
  let first=n,last=-1,cross=0,loss=0,badAt=0;
  const rms=(l+r)/(2*n);
  for(let i=0;i<n;i+=rate/2){
    let total=0,mono=0;
    const end=Math.min(i+rate/2,n);
    for(let j=i;j<end;j++) {
      const x=left[j],y=right?right[j]:x;
      if(Math.max(Math.abs(x),Math.abs(y))>.001){if(first===n)first=j;last=j}
      cross+=x*y;total+=(x*x+y*y)/2;mono+=((x+y)/2)**2;
    }
    if(right && end-i>=4800 && total/(end-i)>Math.max(1e-7,rms*.01)) {
      const reduction=-10*Math.log10(Math.max(1e-12,mono/total));
      if(reduction>loss){loss=reduction;badAt=i}
    }
  }
  if(!peak) flag('silent',0);
  else {
    if(first===n) flag('low',0);
    if(rail>=0) flag('rail',rail);
    if(tp>=1) flag('over',tpAt);
    if(right && (!l || !r)) flag('channel',0);
    if(loss>=6) flag('mono',badAt);
    if(right && l && r && Math.abs(db(l/r))>=4) flag('pan',0);
    if(first<n && first>=rate) flag('head',first);
    if(last>=0 && n-1-last>=rate*3) flag('tail',last);
    if(dc>.01) flag('offset',0);
    if(n<rate*.4) flag('short',0);
  }
  return {
    seconds:round(n/rate),channels:right?2:1,lufs:round(integrated),
    samplePeakDbfs:round(db(peak*peak)),estimatedTruePeakDbtp:round(db(tp*tp)),
    peakSeconds:round(peakAt/rate),rmsDbfs:round(db(rms)),
    crestDb:round(rms?db(peak*peak/rms):null),
    rightMinusLeftDb:round(right&&l&&r?db(r/l):null),
    correlation:round(right&&l&&r?Math.max(-1,Math.min(1,cross/Math.sqrt(l*r))):null),
    worstMonoLossDb:right&&rms?round(loss):null,
    leadSeconds:first<n?round(first/rate):null,tailSeconds:last>=0?round((n-last-1)/rate):null,
    flags
  };
}
if(typeof module!=='undefined') module.exports=audioReport;
