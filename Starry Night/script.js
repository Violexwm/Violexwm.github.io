(function(){
var DATA=[
{n:"Excellent dark sky",lm:7.8,sb:22.0,d:"Airglow is visible and the Milky Way looks textured and bright. Nearby objects can be lit by starlight alone.",a:"Zodiacal light and the faint gegenschein can be seen. The Andromeda galaxy is obvious, and the Triangulum galaxy (M33) is easy to see with the naked eye.",e:"This is the natural baseline. Dung beetles can orient using the Milky Way, and nocturnal animals evolved for starlight and moonlight."},
{n:"Typical dark site",lm:7.3,sb:21.9,d:"Airglow is weak near the horizon. The Milky Way is richly detailed, with only the faintest hint of distant glow.",a:"Zodiacal light is still striking in spring and autumn. Many deep-sky objects are visible without a telescope.",e:"Still close to natural. Nocturnal insects, bats and ground animals experience night largely as their ancestors did."},
{n:"Rural sky",lm:6.8,sb:21.7,d:"Some light pollution shows on the horizon, and clouds look faintly lit from below. The Milky Way is still complex.",a:"M33 is hard but possible with averted vision. The Milky Way still shows dark lanes and structure.",e:"Skyglow from nearby towns begins to touch the edges of habitats. Light-sensitive insects and bats may shift activity near lit areas."},
{n:"Rural/suburban transition",lm:6.4,sb:21.0,d:"Light domes from towns are clearly visible in several directions. The Milky Way is still impressive overhead.",a:"The Milky Way loses its fine structure low in the sky. Faint galaxies and nebulae begin to wash out.",e:"Nocturnal pollination can fall under artificial lighting, and insects that gather around lamps become easy prey or die of exhaustion."},
{n:"Suburban sky",lm:5.9,sb:20.0,d:"The Milky Way is weak and fades near the horizon. Light domes cover much of the sky, and clouds look gray-orange.",a:"Only the brightest parts of the Milky Way remain. Most galaxies need a telescope, and fainter constellations start to vanish.",e:"Migrating birds can be pulled off course toward bright, lit areas, and sea turtle hatchlings near coasts can head toward lights instead of the sea."},
{n:"Bright suburban sky",lm:5.3,sb:19.2,d:"The Milky Way is only a hint near the zenith. The whole sky has a grayish glow, and clouds are bright.",a:"The Milky Way is nearly gone. The Andromeda galaxy needs very good conditions, and many familiar constellations lose their dimmer stars.",e:"Continuous skyglow reduces the contrast between night and day. Predator–prey interactions and breeding signals, such as firefly flashes, can be disrupted."},
{n:"Suburban/urban transition",lm:4.8,sb:18.7,d:"The sky is gray-white or orange near the horizon, and the Milky Way is invisible. Clouds glow brightly.",a:"Only bright stars and prominent constellations remain. A few hundred stars at most are visible.",e:"Wildlife near cities lives with artificial light every night. Light-sensitive species avoid these areas, which shrinks usable habitat."},
{n:"City sky",lm:4.3,sb:18.0,d:"The sky is bright gray-orange from horizon to zenith. Stars are few, and many constellations are hard to trace.",a:"Beyond the Moon and planets, only a few dozen stars stand out. Even the Pleiades are difficult.",e:"Little true darkness remains. Birds can collide with lit buildings or circle them, and many species change when they are active."},
{n:"Inner-city sky",lm:4.0,sb:17.5,d:"The entire sky glows. Stars are few and faint, and most people have never seen a natural night.",a:"The Moon, bright planets, and a handful of the brightest stars. Nothing else.",e:"No natural night at all. Animals that depend on darkness must move away, adapt, or die out locally."}
];
var $=function(i){return document.getElementById(i)};
var cv=$("sky"),ctx=cv.getContext("2d"),slider=$("bortle"),fix=$("fix");
var W=0,H=0,dpr=1,mw=null;
// seeds RNG
var seed=42;function rnd(){seed=(seed*1664525+1013904223)%4294967296;return seed/4294967296}
var stars=[];
for(var i=0;i<2200;i++){var m=-0.5+9*Math.pow(rnd(),0.27);stars.push({x:rnd(),y:rnd()*0.8,m:m,tw:rnd()*6.28})}
var bld=[];
for(i=0;i<34;i++){bld.push({x:i/34,w:0.018+rnd()*0.02,h:0.08+rnd()*0.22*(1-Math.abs(i/34-0.5)*1.2),o:rnd()})}
var cur=1,target=1;
function lerpT(k,v){var a=Math.floor(v)-1,b=Math.min(8,a+1),f=v-Math.floor(v);return DATA[a][k]*(1-f)+DATA[b][k]*f}
function buildMW(){
  mw=document.createElement("canvas");mw.width=W;mw.height=H;var c=mw.getContext("2d");
  c.translate(W*0.5,H*0.35);c.rotate(-0.5);
  for(var i=0;i<260;i++){
    var x=(rnd()-0.5)*W*1.6,y=(rnd()-0.5)*H*0.28*(0.4+rnd()),r=H*(0.08+rnd()*0.16);
    var g=c.createRadialGradient(x,y,0,x,y,r);var a=0.05+rnd()*0.07;
    g.addColorStop(0,"rgba(200,205,235,"+a+")");g.addColorStop(1,"rgba(200,205,235,0)");
    c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
  }
  for(i=0;i<40;i++){ // dust lanes
    x=(rnd()-0.5)*W*1.2;y=(rnd()-0.5)*H*0.08;r=H*(0.03+rnd()*0.05);
    g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,"rgba(0,0,0,0.25)");g.addColorStop(1,"rgba(0,0,0,0)");
    c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
  }
}
function resize(){
  dpr=Math.min(window.devicePixelRatio||1,2);var r=cv.getBoundingClientRect();
  W=Math.max(300,Math.round(r.width*dpr));H=Math.max(200,Math.round(r.height*dpr));
  cv.width=W;cv.height=H;seed=7;buildMW();draw(performance.now());
}
function draw(now){
  var shown=cur-(fix.checked?Math.min(1.6,(cur-1)*0.4):0); 
  shown=Math.max(1,shown);
  var t=(shown-1)/8,lm=lerpT("lm",shown);
  var hz=H*0.78;
  // sky colour
  var r=Math.round(4+t*80),g=Math.round(7+t*62),b=Math.round(20+t*58);
  var gr=ctx.createLinearGradient(0,0,0,hz);
  gr.addColorStop(0,"rgb("+r+","+g+","+b+")");
  gr.addColorStop(1,"rgb("+Math.round(r+t*120)+","+Math.round(g+t*55)+","+Math.round(b+t*10)+")");
  ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);
  // Milky Way
  var mwA=Math.max(0,Math.min(1,(lm-5.0)/2.6));
  if(mwA>0){ctx.globalAlpha=mwA;ctx.drawImage(mw,0,0);ctx.globalAlpha=1}
  // stars
  for(var i=0;i<stars.length;i++){
    var s=stars[i],a=(lm-s.m)/1.2;if(a<=0)continue;if(a>1)a=1;
    a*=0.85+0.15*Math.sin(now/700+s.tw);
    var sz=(s.m<2?2.2:s.m<4?1.5:s.m<6?1:0.7)*dpr;
    ctx.fillStyle="rgba(255,252,240,"+a.toFixed(3)+")";
    ctx.fillRect(s.x*W,s.y*H,sz,sz);
  }
  // horizon glow
  var gl=ctx.createLinearGradient(0,hz-H*0.7,0,hz);
  gl.addColorStop(0,"rgba(255,150,60,0)");gl.addColorStop(1,"rgba(255,160,70,"+(0.7*Math.pow(t,0.9)).toFixed(3)+")");
  ctx.fillStyle=gl;ctx.fillRect(0,0,W,H);
  // landscape
  ctx.fillStyle="#04060a";ctx.beginPath();ctx.moveTo(0,H);
  for(var x=0;x<=W;x+=8){var u=x/W;
    ctx.lineTo(x,hz+H*0.02-Math.sin(u*5+1)*H*0.03-Math.sin(u*13)*H*0.012)}
  ctx.lineTo(W,H);ctx.closePath();ctx.fill();
  // city
  for(i=0;i<bld.length;i++){var B=bld[i];
    if(B.o>t*1.15)continue;
    var bw=B.w*W,bh=B.h*H*(0.5+t),bx=B.x*W,by=hz+H*0.04-bh;
    ctx.fillStyle="#070a10";ctx.fillRect(bx,by,bw,bh+H*0.2);
    ctx.fillStyle="rgba(255,205,110,"+(0.35+0.4*t).toFixed(2)+")";
    for(var wy=by+6*dpr;wy<by+bh;wy+=9*dpr)for(var wx=bx+3*dpr;wx<bx+bw-3*dpr;wx+=7*dpr)
      if(((wx*7+wy*13)|0)%3)ctx.fillRect(wx,wy,2*dpr,3*dpr);
  }
  // trees on dark end
  if(t<0.6){ctx.fillStyle="#020306";for(i=0;i<14;i++){var tx=(i*0.073+0.03)*W,th=H*(0.05+((i*37)%10)/160);
    ctx.beginPath();ctx.moveTo(tx-th*0.25,hz+H*0.05);ctx.lineTo(tx,hz+H*0.05-th);ctx.lineTo(tx+th*0.25,hz+H*0.05);ctx.fill()}}
}
function loop(now){
  if(Math.abs(cur-target)>0.002)cur+=(target-cur)*0.12;else cur=target;
  draw(now);requestAnimationFrame(loop);
}
function update(){
  var lvl=+slider.value;target=lvl;var d=DATA[lvl-1];
  $("badge").textContent="Bortle "+lvl;
  $("lm").textContent="≈ "+d.lm.toFixed(1);
  $("sb").textContent="≈ "+d.sb.toFixed(1)+" mag/″²";
  $("name").textContent=lvl+" · "+d.n;
  $("desc").textContent=d.d;$("astro").textContent=d.a;$("eco").textContent=d.e;
  slider.setAttribute("aria-valuetext","Bortle "+lvl+", "+d.n+", faintest star about magnitude "+d.lm.toFixed(1));
}
slider.addEventListener("input",update);
window.addEventListener("resize",resize);
update();resize();requestAnimationFrame(loop);
})();
