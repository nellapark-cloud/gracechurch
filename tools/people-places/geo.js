// 지도 외곽선 만들기 (world-atlas land-10m → geo.json). 한 번만 돌리면 됩니다.
const t=require('/home/claude/bs/wa/node_modules/topojson-client');const fs=require('fs');
const j=JSON.parse(fs.readFileSync('/home/claude/bs/wa/package/land-10m.json'));
const g=t.feature(j,j.objects.land);const polys=[];
for(const f of g.features||[g]){const c=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;for(const p of c)for(const r of p)polys.push(r)}
function clip(r,b){const E=[[0,b[0],1],[0,b[2],-1],[1,b[1],1],[1,b[3],-1]];for(const[a,v,s]of E){const o=[];for(let i=0;i<r.length;i++){const p=r[i],q=r[(i+1)%r.length];const ip=s*(p[a]-v)>=0,iq=s*(q[a]-v)>=0;if(ip)o.push(p);if(ip!==iq){const k=(v-p[a])/(q[a]-p[a]);o.push([p[0]+k*(q[0]-p[0]),p[1]+k*(q[1]-p[1])])}}r=o;if(!r.length)break}return r}
function thin(r,e){const o=[r[0]];for(const p of r){const l=o[o.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])>e)o.push(p)}return o}
const out={};for(const[k,b,e]of[['near',[34.0,30.95,36.9,33.75],.004],['wide',[9.5,13,51,43.5],.06]])out[k]={b,r:polys.map(r=>clip(r,b)).filter(r=>r.length>2).map(r=>thin(r,e)).filter(r=>r.length>3).map(r=>r.map(p=>[+p[0].toFixed(3),+p[1].toFixed(3)]))};
fs.writeFileSync('geo.json',JSON.stringify(out));console.log(fs.statSync('geo.json').size,out.near.r.length,out.wide.r.length);
