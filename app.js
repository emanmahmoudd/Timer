// جلب العناصر من الصفحة
const timer = document.getElementById("timer");
const startBtn = document.getElementById("start-button");
const stopBtn = document.getElementById("stop-button");
const resetBtn = document.getElementById("reset-button");

// متغيرات الوقت
let hours=0;
let minutes=0;
let seconds=0;

// متغير للتحكم في التشغيل
let interval=null;

// دالة تشغيل التايمر
function startTimer(){
  seconds++;

  if(seconds==60){
    seconds=0;
    minutes++;
  
  } if(minutes==60){
    minutes=0;
    hours++;
  }

  // تنسيق الوقت ليظهر 00:00:00
   let h=hours<10?"0"+hours:hours;
   let m=minutes<10?"0"+minutes:minutes;
   let s=seconds<10? "0"+seconds:seconds;

   timer.innerHTML=`${h}:${m}:${s}`;
}
// زر Start
startBtn.addEventListener("click",function(){
if (interval!==null) return;
interval=setInterval(startTimer,100);
});

// زر Stop
stopBtn.addEventListener("click",function(){
clearInterval(interval);
interval=null;

});

// زر Reset
resetBtn.addEventListener("click",function(){
clearInterval(interval);
interval=null;
  hours = 0;
  minutes = 0;
  seconds = 0;
  timer.innerHTML = "00:00:00";
});
