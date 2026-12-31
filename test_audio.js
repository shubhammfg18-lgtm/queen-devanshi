const fs = require('fs'), vm = require('vm');
const param = () => ({ value:0,
  setValueAtTime(v){ if(!isFinite(v)) throw new Error('NaN set'); return this },
  linearRampToValueAtTime(v){ if(!isFinite(v)) throw new Error('NaN lin'); return this },
  exponentialRampToValueAtTime(v){ if(!(v>0)) throw new Error('Bad exp ramp '+v); return this },
  setTargetAtTime(v){ if(!isFinite(v)) throw new Error('NaN target'); return this },
  cancelScheduledValues(){ return this } });
const node = (extra={}) => Object.assign({ connect(){return this}, disconnect(){}, start(){}, stop(){} }, extra);
const ctx = {
  sampleRate: 44100, currentTime: 0, destination: node(), state:'running', resume(){return Promise.resolve()},
  createGain: () => node({ gain: param() }),
  createAnalyser: () => node({ fftSize:256, smoothingTimeConstant:0, frequencyBinCount:128, getByteFrequencyData:()=>{} }),
  createBiquadFilter: () => node({ frequency: param(), Q: param(), gain: param(), type:'lowpass' }),
  createDynamicsCompressor: () => node({ threshold:param(), knee:param(), ratio:param(), attack:param(), release:param() }),
  createConvolver: () => node({ buffer:null }),
  createDelay: () => node({ delayTime: param() }),
  createStereoPanner: () => node({ pan: param() }),
  createOscillator: () => node({ type:'sine', frequency: param(), detune: param() }),
  createBufferSource: () => node({ buffer:null, playbackRate: param() }),
  createBuffer: (ch, len, sr) => ({ length:len, numberOfChannels:ch, sampleRate:sr, getChannelData:()=>new Float32Array(len) })
};
let tick=null;
const storage={};
const sandbox={ window:{ AudioContext:function(){return ctx}, setInterval:(f)=>{tick=f;return 1}, clearInterval:()=>{} },
  localStorage:{getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=v}, Math, Float32Array, Set, Promise, console };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync('new_audio_engine.js','utf8'), sandbox);
const run = code => vm.runInContext(code, sandbox);
run('_s();');
for(let i=0;i<80;i++){
  run(`qdSetMood(${i%3});`);
  ctx.currentTime += 2.37;
  tick();
}
console.log('80 bar ticks OK across all moods');
run('eh(); qdSetVol(0.4); _s();');
for(let i=0;i<20;i++){ ctx.currentTime += 2.37; tick(); }
console.log('restart + volume OK');
