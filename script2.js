const treeSet1 = document.querySelectorAll('.trees .tree');
const treeSet2 = document.querySelectorAll('.trees2 .tree');

// Generate random horizontal positions for trees
const distances = Array.from({ length: 15 }, () =>
  Math.floor(Math.random() * 100)
);

// Apply same positions to both tree layers
treeSet1.forEach((tree, index) => {
  tree.style.setProperty('--tree-distance', distances[index] + '%');
});

treeSet2.forEach((tree, index) => {
  tree.style.setProperty('--tree-distance', distances[index] + '%');
});

const boxes1 = document.querySelectorAll('.box-layer-1 .box1');
const boxes2 = document.querySelectorAll('.box-layer-2 .box2');

const distancess = Array.from({ length: boxes1.length }, () =>
  Math.floor(Math.random() * 100)
);

boxes1.forEach((box, i) => {
  box.style.setProperty('--box-distance', distancess[i] + '%');
});

boxes2.forEach((box, i) => {
  box.style.setProperty('--box-distance', distancess[i] + '%');
});

const time = 0.2 
let finishPosition = 0;
function getPositionText(pos) {
  if (pos === 1) return "🥇1st";
  if (pos === 2) return "2nd";
  if (pos === 3) return "3rd";
  return ;
}



for (let i = 1; i <= 12; i++) {
  window[`masterTL${i}`] = gsap.timeline({
    repeat: -1,
    yoyo: true
  });
}

const tl = gsap.timeline({ delay: 1 });

tl.to([".start-line", ".count"], {
  x: -600,
  duration: 6,
  ease: "power2.inOut"
})
.to([".start-line", ".count"], {
  opacity: 0,
  duration: 2
});


const tl1 = gsap.timeline();

tl1.set(".finish-line", {
  opacity: 0
})
.to(".finish-line", {
  opacity: 1,
  duration: 7,
  delay: 4
})
.from(".finish-line", {
  x: 400,
  duration: 2,
  ease: "power2.out"
});

const sameAnimGroup = [
  { tl: masterTL1, i: 1 },
  { tl: masterTL2, i: 2 }
];
sameAnimGroup.forEach(({ tl, i }) => {
  gsap.set(`#right-thigh-${i}`, { transformOrigin: "50% 5%" });
  gsap.set(`#right-lower-leg-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#left-thigh-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#left-lower-leg-${i}`, { transformOrigin: "50% 15%" });
  gsap.set(`#left-arm-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#right-arm-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#body-${i}`, { transformOrigin: "center center" });
  gsap.set(`#head-${i}`, { transformOrigin: "center center" });
  gsap.set(`#left-foot-${i}`, { transformOrigin: "50% 20%" });
  gsap.set(`#right-foot-${i}`, { transformOrigin: "50% 0%" });
  tl.to(`#right-thigh-${i}`, {rotation: 35,x: 5,y: 10,duration: time,ease: "sine.inOut",});
  tl.to(`#right-lower-leg-${i}`, {x: -350,y: 10,rotation: 25,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#right-foot-${i}`, {x: -580,y: -80,rotation: 45,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#left-thigh-${i}`, {x: -20,rotation: -35,scale: 1.1,duration: time,ease: "sine.inOut",}, 0);
  tl.to(`#left-lower-leg-${i}`, {x: 400,y: 150,rotation: -35,scale: 1.1,duration: time,ease: "sine.inOut",}, 0);
  tl.to(`#left-foot-${i}`, {x: 580,y: 250,rotation: -65,scale: 1.1,duration: time,ease: "sine.inOut",}, 0);
  tl.to(`#left-arm-${i}`, {x: -40,y: 70,rotation: 40,duration: time,ease: "sine.inOut",}, 0);
  tl.to(`#right-arm-${i}`, {x: -13,y: 60,rotation: -40,duration: time,ease: "sine.inOut",}, 0);
  tl.to(`#body-${i}`, {x: 16,y: -40,rotation: -2,duration: time,ease: "sine.inOut",}, 0);
  tl.to(`#head-${i}`, {x: -30,y: -32,rotation: -7,duration: time,ease: "sine.inOut",}, 0);
});


const sameAnimGroup34 = [
  { tl: masterTL3, i: 3 },
  { tl: masterTL4, i: 4 }
];
sameAnimGroup34.forEach(({ tl, i }) => {
  gsap.set(`#right-thigh-${i}`, { transformOrigin: "50% 5%" });
  gsap.set(`#right-lower-leg-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#left-thigh-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#left-lower-leg-${i}`, { transformOrigin: "50% 15%" });
  gsap.set(`#left-arm-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#right-arm-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#body-${i}`, { transformOrigin: "center center" });
  gsap.set(`#head-${i}`, { transformOrigin: "center center" });
  gsap.set(`#left-foot-${i}`, { transformOrigin: "50% 20%" });
  gsap.set(`#right-foot-${i}`, { transformOrigin: "50% 0%" });

  tl.to(`#right-thigh-${i}`, {rotation: 35,x: -55,y: 10,duration: time,ease: "sine.inOut",});
  tl.to(`#right-foot-${i}`, {x: -640,y: 80,rotation: 45,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#left-thigh-${i}`, {x: -30,y: -50,rotation: -35,scale: 1.1,duration: time,ease: "sine.inOut",}, 0);
  tl.to(`#left-lower-leg-${i}`, {x: 380,y: 180,rotation: -45,duration: time,ease: "sine.inOut",}, 0);
  tl.to(`#left-foot-${i}`, {x: 670,y: 340,rotation: -95,scale: 1.055,duration: time,ease: "sine.inOut",}, 0);
  tl.to(`#left-arm-${i}`, {x: 0,y: 70,rotation: 40,duration: time,ease: "sine.inOut",}, 0);
  tl.to(`#right-arm-${i}`, {x: -13,y: 60,rotation: -40,duration: time,ease: "sine.inOut",}, 0);
  tl.to(`#body-${i}`, {x: -16,y: -40,rotation: -2,duration: time,ease: "sine.inOut",}, 0);
  tl.to(`#head-${i}`, {x: -30,y: -22,rotation: -7,duration: time,ease: "sine.inOut",}, 0);
});

const sameAnimGroup56 = [
  { tl: masterTL5, i: 5 },
  { tl: masterTL6, i: 6 }
];
sameAnimGroup56.forEach(({ tl, i }) => {
  gsap.set(`#right-thigh-${i}`, { transformOrigin: "50% 5%" });
  gsap.set(`#right-lower-leg-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#left-thigh-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#left-lower-leg-${i}`, { transformOrigin: "50% 15%" });
  gsap.set(`#left-arm-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#right-arm-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#body-${i}`, { transformOrigin: "center center" });
  gsap.set(`#head-${i}`, { transformOrigin: "center center" });
  gsap.set(`#left-foot-${i}`, { transformOrigin: "50% 20%" });
  gsap.set(`#right-foot-${i}`, { transformOrigin: "50% 0%" });

  tl.to(`#right-thigh-${i}`, {rotation: 35,x: -75,y: 10,scale: 1.025,duration: time,ease: "sine.inOut"});
  tl.to(`#right-lower-leg-${i}`, {x: -320,y: 100,rotation: 40,scale: 1.025,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#right-foot-${i}`, {x: -700,y: 120,rotation: 45,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#left-thigh-${i}`, {x: -70,y: -50,rotation: -50,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#left-lower-leg-${i}`, {x: 300,y: 100,rotation: -45,scale: 0.9,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#left-foot-${i}`, {x: 620,y: 200,rotation: -85,scale: 1.025,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#left-arm-${i}`, {x: -40,y: 150,rotation: 40,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#right-arm-${i}`, {x: -13,y: 60,rotation: -40,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#body-${i}`, {x: -40,y: 10,rotation: 0,scale: 1.01,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#head-${i}`, {x: -70,y: 10,rotation: -7,duration: time,ease: "sine.inOut"}, 0);
});

const sameAnimGroup78 = [
  { tl: masterTL7, i: 7 },
  { tl: masterTL8, i: 8 }
];
sameAnimGroup78.forEach(({ tl, i }) => {
  gsap.set(`#right-thigh-${i}`, { transformOrigin: "50% 5%" });
  gsap.set(`#right-lower-leg-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#left-thigh-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#left-lower-leg-${i}`, { transformOrigin: "50% 15%" });
  gsap.set(`#left-arm-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#right-arm-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#body-${i}`, { transformOrigin: "center center" });
  gsap.set(`#head-${i}`, { transformOrigin: "center center" });
  gsap.set(`#left-foot-${i}`, { transformOrigin: "50% 20%" });
  gsap.set(`#right-foot-${i}`, { transformOrigin: "50% 0%" });

  tl.to(`#right-thigh-${i}`, {rotation: 60,x: -25,y: 150,scale: 0.9,duration: time,ease: "sine.inOut"});
  tl.to(`#right-lower-leg-${i}`, {x: -520,y: 200,rotation: -20,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#right-foot-${i}`, {x: -320,y: 200,rotation: -25,scale: 1.1,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#left-thigh-${i}`, {x: -100,y: 50,rotation: -50,scale: 0.9,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#left-lower-leg-${i}`, {x: 580,y: 100,rotation: -55,scale: 0.9,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#left-foot-${i}`, {x: 950,y: 190,rotation: -85,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#left-arm-${i}`, {x: -100,y: 150,rotation: 40,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#right-arm-${i}`, {x: -50,y: 150,rotation: -40,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#body-${i}`, {x: -40,y: 10,rotation: 0,scale: 1.025,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#head-${i}`, {x: -70,y: 10,rotation: -7,duration: time,ease: "sine.inOut"}, 0);
});

const sameAnimGroup910 = [
  { tl: masterTL9,  i: 9 },
  { tl: masterTL10, i: 10 }
];
sameAnimGroup910.forEach(({ tl, i }) => {
  gsap.set(`#right-thigh-${i}`, { transformOrigin: "50% 5%" });
  gsap.set(`#right-lower-leg-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#left-thigh-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#left-lower-leg-${i}`, { transformOrigin: "50% 15%" });
  gsap.set(`#left-arm-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#right-arm-${i}`, { transformOrigin: "50% 0%" });
  gsap.set(`#body-${i}`, { transformOrigin: "center center" });
  gsap.set(`#head-${i}`, { transformOrigin: "center center" });
  gsap.set(`#left-foot-${i}`, { transformOrigin: "50% 20%" });
  gsap.set(`#right-foot-${i}`, { transformOrigin: "50% 0%" });

  tl.to(`#right-thigh-${i}`, {rotation: 60,x: -25,y: 150,duration: time,ease: "sine.inOut"});
  tl.to(`#right-lower-leg-${i}`, {x: -450,y: 300,rotation: 45,scale: 1.025,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#right-foot-${i}`, {x: -920,y: 300,rotation: 45,scale: 1.025,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#left-thigh-${i}`, {x: -80,y: 50,rotation: -50,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#left-lower-leg-${i}`, {x: 600,y: 145,rotation: -75,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#left-foot-${i}`, {x: 1070,y: 220,rotation: -85,scale: 1.025,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#left-arm-${i}`, {x: -100,y: 150,rotation: 40,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#right-arm-${i}`, {x: -50,y: 150,rotation: -40,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#body-${i}`, {x: -40,y: 10,rotation: 0,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#head-${i}`, {x: -70,y: 10,rotation: -7,duration: time,ease: "sine.inOut"}, 0);
});


const sameAnimGroup1112 = [
  { tl: masterTL11, i: 11 },
  { tl: masterTL12, i: 12 }
];
sameAnimGroup1112.forEach(({ tl, i }) => {
  gsap.set(`#right-thigh-${i}`,     { transformOrigin: "50% 5%"  });
  gsap.set(`#right-lower-leg-${i}`,{ transformOrigin: "50% 0%"  });
  gsap.set(`#left-thigh-${i}`,      { transformOrigin: "50% 10%" });
  gsap.set(`#left-lower-leg-${i}`,  { transformOrigin: "50% 20%" });
  gsap.set(`#left-arm-${i}`,        { transformOrigin: "50% 0%"  });
  gsap.set(`#right-arm-${i}`,       { transformOrigin: "50% 0%"  });
  gsap.set(`#body-${i}`,            { transformOrigin: "center center" });
  gsap.set(`#head-${i}`,            { transformOrigin: "center center" });
  gsap.set(`#left-foot-${i}`,       { transformOrigin: "50% 20%" });
  gsap.set(`#right-foot-${i}`,      { transformOrigin: "50% 20%" });

  tl.to(`#right-thigh-${i}`, {rotation: 40,x: -25,y: 50,duration: time,ease: "sine.inOut",scale: 1.025});
  tl.to(`#right-lower-leg-${i}`, {x: -400,y: 130,rotation: 45,duration: time,ease: "sine.inOut",scale: 1.025}, 0);
  tl.to(`#right-foot-${i}`, {x: -790,y: 130,rotation: 45,duration: time,ease: "sine.inOut",scale: 1.025}, 0);
  tl.to(`#left-thigh-${i}`, {x: -90,y: 80,rotation: -48,duration: 0.2,ease: "sine.inOut",scale: 1.025}, 0);
  tl.to(`#left-lower-leg-${i}`, {x: 420,y: 325,rotation: -75,duration: time,ease: "sine.inOut",scale: 1.025}, 0);
  tl.to(`#left-foot-${i}`, {x: 730,y: 700,rotation: -105,duration: time,ease: "sine.inOut",scale: 1.025}, 0);
  tl.to(`#left-arm-${i}`, {x: -100,y: 150,rotation: 40,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#right-arm-${i}`, {x: -50,y: 120,rotation: -40,duration: time,ease: "sine.inOut"}, 0);
  tl.to(`#body-${i}`, {x: -40,y: 10,rotation: 0,duration: time,ease: "sine.inOut",scale: 1.025}, 0);
  tl.to(`#head-${i}`, {x: -70,y: 10,rotation: -7,duration: time,ease: "sine.inOut"}, 0);
});

const trackWrappers = document.querySelectorAll('.track-wrapper');

const limbTimelines = [
  masterTL1,
  masterTL2,
  masterTL3,
  masterTL4,
  masterTL5,
  masterTL6,
  masterTL7,
  masterTL8,
  masterTL9,
  masterTL10,
  masterTL11,
  masterTL12,
];

let finishedCount = 0;
let winnerIndex = null;
let raceStartTime = performance.now();
// const runSound = document.getElementById("runSound");
// runSound.volume = 0.4;








trackWrappers.forEach((wrapper, index) => {
  const runner = wrapper.querySelector('.runner');
  const finishLine = wrapper.querySelector('.finish-line');
  

  if (!runner || !finishLine) return;

  // --- RECALCULATED DISTANCE LOGIC ---
  // We use the wrapper width because the finish line is positioned at 10% from the right.
  // This means the finish line is at 90% of the total width.
  const wrapperWidth = wrapper.offsetWidth;
  const runnerWidth = runner.offsetWidth;
  
  
  const finishLineX = wrapperWidth * 0.75; 
  const targetDistance = finishLineX - runnerWidth;

  
  const duration = 12 + Math.random() * 5; 
  

  gsap.to(runner, {
    x: targetDistance,
    duration,
    ease: "linear",
    onComplete() {
      finishedCount++;
      finishPosition++;

      const positionText = getPositionText(finishPosition);

      // create badge
      const badge = document.createElement("div");
      badge.className = "position-badge";
      badge.textContent = positionText;

      // attach to track (not runner → avoids shaking)
      wrapper.appendChild(badge);

      // animate badge
      gsap.fromTo(
        badge,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }
      );


      // 🥇 FIRST FINISHER
      if (winnerIndex === null) {
        winnerIndex = index;

        const winTime = (
          (performance.now() - raceStartTime) / 1000
        ).toFixed(2);

        console.log(
          `%c🥇 Runner ${index + 1} WINS! (${winTime}s)`,
          "color: gold; font-size: 16px; font-weight: bold"
        );

        runner.classList.add('winner');

        // 🎉 Winner visual effect
        gsap.to(runner, {
          scale: 1.1,
          duration: 0.3,
          yoyo: true,
          repeat: 3,
          ease: "power1.inOut"
        });
      } else {
        console.log(`Runner ${index + 1} finished`);
      }

      if (limbTimelines[index]) {
        limbTimelines[index].pause();
      }

      // const laneLine = wrapper.querySelector('.lane-line');
      // if (laneLine) gsap.killTweensOf(laneLine);

      if (finishedCount === trackWrappers.length) {
        onRaceFinish()
        document.body.classList.add('race-over');
        console.log("🏁 Race finished");
      }
    }
  });
});


const runSound = document.getElementById("runSound");
const soundBtn = document.getElementById("soundBtn");

runSound.volume = 0.4;

let soundEnabled = false;
let raceRunning = true; // 🔑 set false when race ends

soundBtn.addEventListener("click", () => {

  // 🚫 If race is already over → do nothing
  if (!raceRunning) return;

  soundEnabled = !soundEnabled;

  if (soundEnabled) {
    runSound.currentTime = 0;
    runSound.play().catch(() => {});
    soundBtn.textContent = "🔊";
    soundBtn.classList.add("active");
  } else {
    stopRunSound();
  }
});


function stopRunSound() {
  runSound.pause();
  runSound.currentTime = 0;
  soundBtn.textContent = "🔇";
  soundBtn.classList.remove("active");
}

function onRaceFinish() {
  raceRunning = false;
  soundEnabled = false;
  stopRunSound();
}



// const tracks = document.querySelectorAll(".t");
// const laneNumbers = [];

// tracks.forEach((track, index) => {
//   const num = document.createElement("div");
//   num.className = "lane-number";
//   num.textContent = `◀ ${index + 1}`;

//   track.style.position = "relative"; // important
//   track.appendChild(num);

//   laneNumbers.push(num);
// });

