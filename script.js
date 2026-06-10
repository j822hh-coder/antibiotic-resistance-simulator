// ========================
// 기본 변수
// ========================

let generation = 0;

let normalCount = 950;
let resistantCount = 50;

let autoTimer = null;

let normalHistory = [950];
let resistantHistory = [50];

// ========================
// 그래프 변수
// ========================

let populationChart;
let ratioChart;

// ========================
// DOM 요소
// ========================

const petriDish =
document.getElementById("petriDish");

const generationText =
document.getElementById("generation");

const normalText =
document.getElementById("normalCount");

const resistantText =
document.getElementById("resistantCount");

const ratioText =
document.getElementById("resistantRatio");

const logBox =
document.getElementById("logBox");

// ========================
// 로그 함수
// ========================

function addLog(message){

    const p =
    document.createElement("p");

    p.textContent = message;

    logBox.appendChild(p);

    logBox.scrollTop =
    logBox.scrollHeight;

}

// ========================
// 세균 시각화
// ========================

function renderBacteria(){

    petriDish.innerHTML = "";

    const normalVisual =
    Math.min(
        Math.floor(normalCount / 20),
        150
    );

    const resistantVisual =
    Math.min(
        Math.floor(resistantCount / 20),
        150
    );

    for(let i=0;i<normalVisual;i++){

        const cell =
        document.createElement("div");

        cell.classList.add(
            "bacteria",
            "normal"
        );

        cell.style.left =
        Math.random()*95 + "%";

        cell.style.top =
        Math.random()*95 + "%";

        petriDish.appendChild(cell);

    }

    for(let i=0;i<resistantVisual;i++){

        const cell =
        document.createElement("div");

        cell.classList.add(
            "bacteria",
            "resistant"
        );

        cell.style.left =
        Math.random()*95 + "%";

        cell.style.top =
        Math.random()*95 + "%";

        petriDish.appendChild(cell);

    }

}

// ========================
// 상태 갱신
// ========================

function updateDisplay(){

    generationText.textContent =
    generation;

    normalText.textContent =
    normalCount;

    resistantText.textContent =
    resistantCount;

    const ratio =
    (
        resistantCount /
        (normalCount + resistantCount)
    ) * 100;

    ratioText.textContent =
    ratio.toFixed(1) + "%";

    renderBacteria();

    updatePopulationChart();

    updateRatioChart();

}

// ========================
// 항생제 투입
// ========================

function applyAntibiotic(){

    const strength =
    parseFloat(
        document.getElementById(
            "antibioticStrength"
        ).value
    );

    const before =
    normalCount;

    normalCount =
    Math.floor(
        normalCount * (1-strength)
    );


    // 빨간 섬광 효과
    petriDish.style.boxShadow =
    "0 0 40px red";

    setTimeout(()=>{

        petriDish.style.boxShadow =
        "none";

    },500);

    addLog(
      `💊 항생제 투입 : 일반 세균 ${before-normalCount}마리 감소`
    );

    updateDisplay();

}

// ========================
// 다음 세대
// ========================

function nextGeneration(){

    generation++;

    normalCount =
    Math.floor(
        normalCount * 1.2
    );

    resistantCount =
    Math.floor(
        resistantCount * 1.8
    );

    const mutationRate =
    parseFloat(
        document.getElementById(
            "mutationRate"
        ).value
    );

    const mutation =
    Math.floor(
        normalCount *
        mutationRate
    );

    normalCount -= mutation;

    resistantCount += mutation;

    normalHistory.push(
        normalCount
    );

    resistantHistory.push(
        resistantCount
    );

    addLog(
      `🧬 ${generation}세대 : 돌연변이 ${mutation}마리 발생`
    );

    updateDisplay();

}

// ========================
// 자동 실행
// ========================

function startAuto(){

    if(autoTimer) return;

    autoTimer =
    setInterval(()=>{

        applyAntibiotic();

        nextGeneration();

    },1000);

}

function stopAuto(){

    clearInterval(autoTimer);

    autoTimer = null;

}

// ========================
// 초기화
// ========================

function resetSimulation(){

    generation = 0;

    normalCount =
    Number(
        document.getElementById(
            "startNormal"
        ).value
    );

    resistantCount =
    Number(
        document.getElementById(
            "startResistant"
        ).value
    );

    normalHistory =
    [normalCount];

    resistantHistory =
    [resistantCount];

    logBox.innerHTML = "";

    addLog(
        "🔄 시뮬레이션 초기화"
    );

    updateDisplay();

}

// ========================
// CSV 저장
// ========================

function downloadCSV(){

    let csv =
    "Generation,Normal,Resistant\n";

    for(let i=0;i<normalHistory.length;i++){

        csv +=
        i + "," +
        normalHistory[i] + "," +
        resistantHistory[i] + "\n";

    }

    const blob =
    new Blob(
      [csv],
      {type:"text/csv"}
    );

    const link =
    document.createElement("a");

    link.href =
    URL.createObjectURL(blob);

    link.download =
    "bacteria_simulation.csv";

    link.click();

}

// ========================
// 이벤트 연결
// ========================

document
.getElementById("antibioticBtn")
.addEventListener(
    "click",
    applyAntibiotic
);

document
.getElementById("nextGenBtn")
.addEventListener(
    "click",
    nextGeneration
);

document
.getElementById("autoBtn")
.addEventListener(
    "click",
    startAuto
);

document
.getElementById("stopBtn")
.addEventListener(
    "click",
    stopAuto
);

document
.getElementById("resetBtn")
.addEventListener(
    "click",
    resetSimulation
);

document
.getElementById("csvBtn")
.addEventListener(
    "click",
    downloadCSV
);

// ========================
// 슬라이더 표시
// ========================

document
.getElementById(
    "antibioticStrength"
)
.addEventListener(
    "input",
    e => {

        document
        .getElementById(
            "strengthValue"
        )
        .textContent =
        e.target.value;

    }
);

document
.getElementById(
    "mutationRate"
)
.addEventListener(
    "input",
    e => {

        document
        .getElementById(
            "mutationValue"
        )
        .textContent =
        e.target.value;

    }
);

// ========================
// 시작
// ========================

createPopulationChart();

createRatioChart();

updateDisplay();

// ========================
// 개체 수 그래프 생성
// ========================

function createPopulationChart(){

    const ctx =
    document
    .getElementById("populationChart")
    .getContext("2d");

    populationChart =
    new Chart(ctx,{

        type:"line",

        data:{

            labels:[0],

            datasets:[

                {
                    label:"일반 세균",

                    data:[normalCount],

                    borderColor:"#2ecc71",

                    backgroundColor:
                    "rgba(46,204,113,0.2)",

                    tension:0.3
                },

                {
                    label:"내성 세균",

                    data:[resistantCount],

                    borderColor:"#e74c3c",

                    backgroundColor:
                    "rgba(231,76,60,0.2)",

                    tension:0.3
                }

            ]
        },

        options:{

            responsive:true,

            plugins:{
                legend:{
                    position:"top"
                }
            }

        }

    });

}

// ========================
// 개체 수 그래프 업데이트
// ========================

function updatePopulationChart(){

    if(!populationChart) return;

    populationChart.data.labels =
    normalHistory.map(
        (_,index)=>index
    );

    populationChart.data.datasets[0].data =
    normalHistory;

    populationChart.data.datasets[1].data =
    resistantHistory;

    populationChart.update();

}

// ========================
// 비율 그래프 생성
// ========================

function createRatioChart(){

    const ctx =
    document
    .getElementById("ratioChart")
    .getContext("2d");

    ratioChart =
    new Chart(ctx,{

        type:"doughnut",

        data:{

            labels:[
                "일반 세균",
                "내성 세균"
            ],

            datasets:[

                {

                    data:[
                        normalCount,
                        resistantCount
                    ],

                    backgroundColor:[

                        "#2ecc71",
                        "#e74c3c"

                    ]

                }

            ]

        },

        options:{

            responsive:true,

            plugins:{

                legend:{
                    position:"bottom"
                }

            }

        }

    });

}

// ========================
// 비율 그래프 업데이트
// ========================

function updateRatioChart(){

    if(!ratioChart) return;

    ratioChart.data.datasets[0].data = [

        normalCount,

        resistantCount

    ];

    ratioChart.update();

}

function showAntibioticAnimation(){

    const effect =
    document.getElementById(
        "antibioticEffect"
    );

    for(let i=0;i<10;i++){

        const pill =
        document.createElement("div");

        pill.className =
        "antibiotic";

        pill.innerHTML = "💊";

        pill.style.left =
        Math.random()*90 + "%";

        effect.appendChild(pill);

        setTimeout(()=>{

            pill.remove();

        },1500);

    }

}