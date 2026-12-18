let records = [];
let flowChart, usageChart;
const $ = id => document.getElementById(id);

function setupCharts() {
  flowChart = new Chart($("historyChart"), {
    type: "line",
    data: { labels: [], datasets: [
      {label:"Flow (L/min)",data:[],borderColor:"#087e8b",backgroundColor:"#087e8b22",tension:.3,yAxisID:"y"},
      {label:"Pressure (bar)",data:[],borderColor:"#e09b36",backgroundColor:"#e09b3622",tension:.3,yAxisID:"y1"}
    ]},
    options: {responsive:true,maintainAspectRatio:false,interaction:{mode:"index",intersect:false},
      scales:{y:{beginAtZero:true,title:{display:true,text:"Flow (L/min)"}},y1:{beginAtZero:true,position:"right",grid:{drawOnChartArea:false},title:{display:true,text:"Pressure (bar)"}}}}
  });
  usageChart = new Chart($("usageChart"), {
    type:"bar",data:{labels:[],datasets:[{label:"Daily water usage (L)",data:[],backgroundColor:"#39a6a3",borderRadius:6}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true}}}
  });
}

function analyse(event) {
  event.preventDefault();
  const building=$("building").value, flow=Number($("flow").value), pressure=Number($("pressure").value);
  const usage=Number($("usage").value), duration=Number($("duration").value);
  if (![flow,pressure,usage,duration].every(Number.isFinite) || flow<0 || pressure<0 || usage<0 || duration<0) {
    alert("Please enter valid non-negative numbers in every field."); return;
  }
  const leak = flow>25 || pressure<1.5;
  const excess = leak ? Math.max(flow-12.4,0)*duration : 0;
  const time = new Date().toLocaleTimeString();
  const record={building,flow,pressure,usage,duration,leak,excess,time};
  records.push(record);

  $("mFlow").innerHTML=`${flow.toFixed(1)} <small>L/min</small>`;
  $("mPressure").innerHTML=`${pressure.toFixed(1)} <small>bar</small>`;
  $("mUsage").innerHTML=`${usage.toLocaleString()} <small>L</small>`;
  $("mWaste").innerHTML=`${records.reduce((s,r)=>s+r.excess,0).toFixed(1)} <small>L</small>`;
  $("rBuilding").textContent=building;
  $("rFlow").textContent=flow>25?"High — abnormal":"Within demo range";
  $("rPressure").textContent=pressure<1.5?"Low — abnormal":"Within demo range";
  $("rWaste").textContent=`${excess.toFixed(1)} L (estimate)`;
  $("statusBox").className=`status ${leak?"bad":"good"}`;
  $("statusIcon").textContent=leak?"⚠":"✓";
  $("statusTitle").textContent=leak?"Possible leak detected":"Normal operation";
  $("statusMessage").textContent=leak?`Check the pipeline at ${building}. One or more readings crossed the demo threshold.`:`No unusual flow or pressure detected at ${building}.`;

  updateCharts();
  updateTable();
}

function updateCharts(){
  const labels=records.map((r,i)=>`${i+1}. ${r.building}`);
  flowChart.data.labels=labels;
  flowChart.data.datasets[0].data=records.map(r=>r.flow);
  flowChart.data.datasets[1].data=records.map(r=>r.pressure);
  flowChart.update();
  usageChart.data.labels=labels;
  usageChart.data.datasets[0].data=records.map(r=>r.usage);
  usageChart.update();
}
function updateTable(){
  const body=$("historyBody");
  if(!records.length){body.innerHTML='<tr><td colspan="7" class="empty">No readings entered yet.</td></tr>';return;}
  body.innerHTML=records.slice().reverse().map((r,i)=>`<tr><td>${records.length-i}</td><td>${r.time}</td><td>${r.building}</td><td>${r.flow.toFixed(1)}</td><td>${r.pressure.toFixed(1)}</td><td>${r.usage.toLocaleString()}</td><td class="${r.leak?'bad-text':'good-text'}">${r.leak?'Possible leak':'Normal'}</td></tr>`).join("");
}
$("readingForm").addEventListener("submit",analyse);
$("sampleBtn").addEventListener("click",()=>{
  $("building").value="Engineering Block";$("flow").value="32.6";$("pressure").value="1.1";$("usage").value="1480";$("duration").value="8";
});
$("clearHistory").addEventListener("click",()=>{
  records=[];$("mFlow").innerHTML='— <small>L/min</small>';$("mPressure").innerHTML='— <small>bar</small>';$("mUsage").innerHTML='— <small>L</small>';$("mWaste").innerHTML='0 <small>L</small>';
  $("rBuilding").textContent="—";$("rFlow").textContent="Not checked";$("rPressure").textContent="Not checked";$("rWaste").textContent="—";
  $("statusBox").className="status neutral";$("statusIcon").textContent="●";$("statusTitle").textContent="Waiting for input";$("statusMessage").textContent="Enter readings and select Analyse readings.";
  updateCharts();updateTable();
});
setupCharts();