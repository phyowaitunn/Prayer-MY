setTimeout(()=>document.getElementById("splash").style.display="none",2000);

function showScreen(id){
document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
document.getElementById(id).classList.add("active");
}

function clean(t){return t.split(" ")[0];}

async function loadPrayer(){
const res=await fetch("https://api.aladhan.com/v1/timingsByCity?city=Kuala Lumpur&country=Malaysia&method=3");
const data=await res.json();
const t=data.data.timings;

fajr.innerText=clean(t.Fajr);
dhuhr.innerText=clean(t.Dhuhr);
asr.innerText=clean(t.Asr);
maghrib.innerText=clean(t.Maghrib);
isha.innerText=clean(t.Isha);

gregorianDate.innerText=data.data.date.gregorian.date;
hijriDate.innerText=data.data.date.hijri.date+" AH";

countdownFunc(t);
highlight(t);
loadCalendar();
getQibla();
}

function highlight(t){
let now=new Date();
let cur=now.getHours()*60+now.getMinutes();
Object.entries(t).forEach(([n,time])=>{
let [h,m]=clean(time).split(":");
if(cur>=h*60+ +m){
let c=document.getElementById(n+"Card");
if(c)c.classList.add("activePrayer");
}
});
}

function countdownFunc(t){
setInterval(()=>{
let now=new Date();
let cur=now.getHours()*60+now.getMinutes();
for(let [n,time] of Object.entries(t)){
let [h,m]=clean(time).split(":");
let mins=h*60+ +m;
if(mins>cur){
let d=mins-cur;
countdown.innerText=`Next: ${n} in ${Math.floor(d/60)}h ${d%60}m`;
break;
}
}
},1000);
}

async function loadCalendar(){
const today=new Date();
const month=today.getMonth()+1;
const year=today.getFullYear();
const res=await fetch(`https://api.aladhan.com/v1/calendarByCity?city=Kuala Lumpur&country=Malaysia&method=3&month=${month}&year=${year}`);
const data=await res.json();
calendarGrid.innerHTML="";
monthTitle.innerText=today.toLocaleString("default",{month:"long",year:"numeric"});
data.data.forEach(d=>{
let div=document.createElement("div");
div.style.padding="8px";
div.style.background="rgba(255,255,255,.1)";
div.style.margin="4px";
div.innerHTML=`${d.date.gregorian.day}<br>${d.date.hijri.day}`;
calendarGrid.appendChild(div);
});
}

function getQibla(){
navigator.geolocation.getCurrentPosition(pos=>{
let lat=pos.coords.latitude*Math.PI/180;
let lon=pos.coords.longitude*Math.PI/180;
let kaabaLat=21.4225*Math.PI/180;
let kaabaLon=39.8262*Math.PI/180;
let angle=Math.atan2(
Math.sin(kaabaLon-lon),
Math.cos(lat)*Math.tan(kaabaLat)-Math.sin(lat)*Math.cos(kaabaLon-lon)
);
angle=angle*180/Math.PI;
needle.style.transform=`rotate(${angle}deg)`;
qiblaAngle.innerText="Direction "+angle.toFixed(1)+"°";
});
}

loadPrayer();
