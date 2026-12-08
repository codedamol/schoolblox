function launchSubjectMap(config) {
  let currentUser = SchoolBlox.getUser();
  if (!currentUser) {
    window.location.href = "index.html";
    return;
  }
  SchoolBlox.showLoader(config.title, "Loading Year 1–6 Teachers & Questions...");

  let questions = [];
  let activeNpc = null;
  let activeNpcForModal = null;
  let modalOpen = false;
  let returning = false;
  let questionOpenedAt = 0;
  let fastWrongStreak = 0;
  const npcCooldowns = {}; // { "Year 1": timestamp }
  const DETENTION_KEY = `schoolblox_detention_${currentUser.studentId || "guest"}`;
  const keys = {};

  function getDetentionRemaining() {
    const until = Number(localStorage.getItem(DETENTION_KEY) || 0);
    return Math.max(0, Math.ceil((until - Date.now()) / 1000));
  }

  window.addEventListener("keydown", e => {
    keys[e.key] = true;
    if ((e.key === "e" || e.key === "E" || e.key === " ") && !modalOpen && activeNpc && getDetentionRemaining() <= 0) {
      openQuestionModal(activeNpc);
    }
  });
  window.addEventListener("keyup", e => keys[e.key] = false);

  // Build UI dynamically
  document.body.innerHTML = `
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', sans-serif; user-select: none; }
      body { overflow: hidden; background: ${config.skyHex}; }
      #gameContainer { position: fixed; inset: 0; }
      #topLeftHud {
        position: fixed; top: 14px; left: 14px; z-index: 20;
        background: rgba(24, 28, 38, 0.88); border: 2px solid rgba(255,255,255,0.15);
        border-radius: 16px; padding: 8px 14px; display: flex; align-items: center; gap: 12px; color: white;
      }
      .avatar-badge {
        width: 42px; height: 42px; background: #facc15; border-radius: 10px;
        display: flex; align-items: center; justify-content: center; font-size: 20px; border: 2px solid white;
      }
      #topRightHud {
        position: fixed; top: 14px; right: 14px; z-index: 20; display: flex; gap: 10px; align-items: center;
      }
      .pill-card {
        background: rgba(24, 28, 38, 0.88); border: 2px solid rgba(255,255,255,0.15);
        border-radius: 20px; padding: 8px 14px; color: white; font-weight: bold; font-size: 14px;
      }
      .btn-back {
        background: #ef4444; border: none; color: white; padding: 8px 14px;
        border-radius: 20px; font-weight: bold; cursor: pointer;
      }
      #detentionBanner {
        display: none; position: fixed; top: 72px; left: 50%; transform: translateX(-50%);
        z-index: 40; background: rgba(127, 29, 29, 0.96); border: 3px solid #facc15;
        color: white; padding: 12px 24px; border-radius: 18px; text-align: center;
        box-shadow: 0 12px 30px rgba(0,0,0,0.65); max-width: 92%;
      }
      #labelsContainer { position: fixed; inset: 0; pointer-events: none; z-index: 10; }
      .npc-label {
        position: absolute; transform: translate(-50%, -50%);
        background: rgba(15, 23, 42, 0.92); color: white;
        border: 2px solid #facc15; border-radius: 16px;
        padding: 4px 12px; font-size: 12px; font-weight: 800; letter-spacing: 0.5px;
        white-space: nowrap; display: flex; align-items: center; gap: 6px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.45);
      }
      #talkPrompt {
        display: none; position: fixed; bottom: 95px; left: 50%; transform: translateX(-50%);
        background: rgba(20, 24, 34, 0.94); color: #facc15; border: 2px solid #facc15;
        padding: 10px 22px; border-radius: 24px; font-weight: bold; font-size: 15px; z-index: 25; cursor: pointer;
      }
      #quizModal {
        display: none; position: fixed; inset: 0; background: rgba(10, 15, 25, 0.82);
        backdrop-filter: blur(5px); align-items: center; justify-content: center; z-index: 100;
        padding: 14px;
      }
      .quiz-box {
        background: #1e2430; border: 3px solid ${config.accentHex}; border-radius: 20px;
        padding: 24px; width: 94%; max-width: 480px; max-height: 92vh; overflow-y: auto;
        color: white; box-shadow: 0 20px 50px rgba(0,0,0,0.6);
      }
      #questionImg {
        display: none;
        width: 100%;
        max-height: 200px;
        margin: 14px auto 4px;
        border-radius: 12px;
        border: 2px solid #facc15;
        background: #090d16;
        object-fit: contain;
      }
      .quiz-q { font-size: 18px; font-weight: bold; margin: 12px 0 16px; line-height: 1.4; }
      .choice-btn {
        width: 100%; text-align: left; padding: 12px 16px; margin-bottom: 10px;
        background: #111827; border: 2px solid #374151; border-radius: 12px;
        color: white; font-size: 15px; font-weight: 600; cursor: pointer; transition: 0.15s;
      }
      .choice-btn:hover { border-color: ${config.accentHex}; background: #1f2937; }
      #quizFeedback { margin-top: 10px; font-weight: bold; text-align: center; min-height: 22px; }
      #touchPad {
        display: none; position: fixed; bottom: 20px; left: 20px; z-index: 30;
        grid-template-columns: repeat(3, 46px); gap: 6px;
      }
      @media (pointer: coarse) { #touchPad { display: grid; } }
      .t-btn {
        width: 46px; height: 46px; border-radius: 50%; background: rgba(255,255,255,0.25);
        border: 2px solid white; color: white; font-weight: bold;
      }
    </style>

    <div id="topLeftHud">
      <div class="avatar-badge" id="hudBadge">🎓</div>
      <div>
        <div style="font-weight:bold;">${currentUser.name}</div>
        <div id="hudSubtitle" style="font-size:12px; color:#9ca3af;">Walk up to your Year NPC (Year 1–6)</div>
      </div>
    </div>

    <div id="topRightHud">
      <div class="pill-card" style="border-color:${config.accentHex};">${config.title}</div>
      <div class="pill-card" style="color:#facc15;">⭐ <span id="starCount">${currentUser.stars}</span></div>
      <button class="btn-back" onclick="returnToPlaza()">🏠 Plaza</button>
    </div>

    <div id="detentionBanner">
      <div style="font-size:16px; font-weight:900; color:#facc15;">🚨 DETENTION ROOM — NO RAPID GUESSING!</div>
      <div style="font-size:13px; margin-top:4px;">Read each question carefully before clicking. Release in: <strong id="detentionTimer" style="font-size:16px; color:#fde047;">60s</strong></div>
    </div>

    <div id="labelsContainer"></div>
    <div id="talkPrompt" onclick="triggerTalk()">💬 Press [E] or Tap to Start Quiz</div>

    <div id="quizModal">
      <div class="quiz-box">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span id="quizModalHeader" style="color:${config.accentHex}; font-weight:800; font-size:13px;">${config.title} CHALLENGE (+1 ⭐)</span>
          <button onclick="closeQuiz()" style="background:none;border:none;color:#9ca3af;font-size:18px;cursor:pointer;">✖</button>
        </div>
        <img id="questionImg" src="" alt="Question Picture" />
        <div class="quiz-q" id="questionText">Loading...</div>
        <div id="choicesContainer"></div>
        <div id="quizFeedback"></div>
      </div>
    </div>

    <div id="touchPad">
      <div></div><button class="t-btn" ontouchstart="keys['ArrowUp']=true" ontouchend="keys['ArrowUp']=false">▲</button><div></div>
      <button class="t-btn" ontouchstart="keys['ArrowLeft']=true" ontouchend="keys['ArrowLeft']=false">◀</button>
      <button class="t-btn" ontouchstart="keys['ArrowDown']=true" ontouchend="keys['ArrowDown']=false">▼</button>
      <button class="t-btn" ontouchstart="keys['ArrowRight']=true" ontouchend="keys['ArrowRight']=false">▶</button>
    </div>

    <div id="gameContainer"></div>
  `;

  window.returnToPlaza = function () {
    if (getDetentionRemaining() > 0) return;
    if (returning) return;
    returning = true;
    SchoolBlox.teleport("index.html", "MAIN PLAZA", true);
  };

  window.triggerTalk = function () {
    if (activeNpc && !modalOpen && getDetentionRemaining() <= 0) {
      openQuestionModal(activeNpc);
    }
  };

  window.closeQuiz = function () {
    modalOpen = false;
    document.getElementById("quizModal").style.display = "none";
  };

  // Load questions from Google Sheets via engine.js
  SchoolBlox.getQuestions(config.sheetName).then(data => {
    questions = data && data.length ? data : [
      { question: `Sample ${config.sheetName} Question: What is 2 + 2?`, choices: ["3", "4", "5", "6"], answer: "4", year: "Year 1", imageUrl: "" }
    ];
    SchoolBlox.hideLoader();
  });

  // === THREE.JS WORLD ===
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(config.skyColor);
  scene.fog = new THREE.Fog(config.skyColor, 35, 95);

  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 200);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.getElementById("gameContainer").appendChild(renderer.domElement);

  const camRig = SchoolBlox.setupRobloxCamera(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x333333, 0.9));
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.75);
  dirLight.position.set(20, 35, 15);
  scene.add(dirLight);

  // Ground
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(240, 160),
    new THREE.MeshLambertMaterial({ color: config.groundColor })
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  // === 3D DETENTION ROOM AT (60, 0, 0) ===
  const DET_X = 60, DET_Z = 0;
  const detentionGroup = new THREE.Group();
  detentionGroup.position.set(DET_X, 0, DET_Z);

  const detFloor = new THREE.Mesh(
    new THREE.BoxGeometry(12, 0.2, 12),
    new THREE.MeshLambertMaterial({ color: 0x334155 })
  );
  detFloor.position.y = 0.1;
  detentionGroup.add(detFloor);

  const wallMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(12, 4.5, 0.4), wallMat);
  backWall.position.set(0, 2.25, -5.8);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 4.5, 12), wallMat);
  leftWall.position.set(-5.8, 2.25, 0);
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 4.5, 12), wallMat);
  rightWall.position.set(5.8, 2.25, 0);
  detentionGroup.add(backWall, leftWall, rightWall);

  // Chalkboard with text texture
  const boardCanvas = document.createElement("canvas");
  boardCanvas.width = 512;
  boardCanvas.height = 256;
  const bCtx = boardCanvas.getContext("2d");
  bCtx.fillStyle = "#14532d";
  bCtx.fillRect(0, 0, 512, 256);
  bCtx.strokeStyle = "#92400e";
  bCtx.lineWidth = 14;
  bCtx.strokeRect(7, 7, 498, 242);
  bCtx.fillStyle = "#f8fafc";
  bCtx.font = "bold 28px Segoe UI, sans-serif";
  bCtx.textAlign = "center";
  bCtx.fillText("DETENTION ROOM", 256, 62);
  bCtx.font = "22px Segoe UI, sans-serif";
  bCtx.fillStyle = "#fde047";
  bCtx.fillText("I will read the question", 256, 125);
  bCtx.fillText("before answering!", 256, 165);

  const boardTex = new THREE.CanvasTexture(boardCanvas);
  const chalkboard = new THREE.Mesh(
    new THREE.BoxGeometry(6.4, 3.0, 0.15),
    new THREE.MeshBasicMaterial({ map: boardTex })
  );
  chalkboard.position.set(0, 2.4, -5.5);
  detentionGroup.add(chalkboard);

  // Front iron bars
  const barMat = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });
  for (let bx = -5.2; bx <= 5.2; bx += 1.04) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4.5, 10), barMat);
    bar.position.set(bx, 2.25, 5.8);
    detentionGroup.add(bar);
  }

  // Student Desk inside Detention
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.15, 1.3), new THREE.MeshLambertMaterial({ color: 0xb45309 }));
  deskTop.position.set(0, 1.1, -1.5);
  const deskBase = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.05, 1.0), new THREE.MeshLambertMaterial({ color: 0x475569 }));
  deskBase.position.set(0, 0.52, -1.5);
  detentionGroup.add(deskTop, deskBase);

  scene.add(detentionGroup);

  // Return Portal at (0, 0, 14)
  const portalGroup = new THREE.Group();
  portalGroup.position.set(0, 0, 14);
  const pRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.8, 0.25, 16, 36),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 0.4 })
  );
  pRing.position.y = 2.1;
  const pField = new THREE.Mesh(
    new THREE.CircleGeometry(1.75, 32),
    new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
  );
  pField.position.y = 2.1;
  portalGroup.add(pRing, pField);
  scene.add(portalGroup);

  // === SPAWN 6 YEAR-LEVEL NPCs (YEAR 1 TO YEAR 6) ===
  const yearConfigs = [
    { year: "Year 1", x: -15, z: -8, shirt: 0x22c55e, hex: "#22c55e" },
    { year: "Year 2", x: -9,  z: -10, shirt: 0x38bdf8, hex: "#38bdf8" },
    { year: "Year 3", x: -3,  z: -11, shirt: 0xfacc15, hex: "#facc15" },
    { year: "Year 4", x: 3,   z: -11, shirt: 0xf97316, hex: "#f97316" },
    { year: "Year 5", x: 9,   z: -10, shirt: 0xec4899, hex: "#ec4899" },
    { year: "Year 6", x: 15,  z: -8, shirt: 0xa855f7, hex: "#a855f7" }
  ];

  const npcs = [];
  const labelsDiv = document.getElementById("labelsContainer");

  yearConfigs.forEach(yc => {
    const npcGroup = new THREE.Group();
    npcGroup.position.set(yc.x, 0, yc.z);

    const ped = new THREE.Mesh(
      new THREE.CylinderGeometry(1.2, 1.35, 0.25, 20),
      new THREE.MeshLambertMaterial({ color: 0x1e293b })
    );
    ped.position.y = 0.12;
    npcGroup.add(ped);

    const skin = new THREE.MeshLambertMaterial({ color: 0xf5cd30 });
    const shirtMat = new THREE.MeshLambertMaterial({ color: yc.shirt });
    const pantsMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });

    const legs = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.9, 0.45), pantsMat);
    legs.position.y = 0.7;
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.0, 0.5), shirtMat);
    torso.position.y = 1.65;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.75, 0.75), skin);
    head.position.y = 2.55;
    const hat = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.22, 0.85), shirtMat);
    hat.position.y = 2.98;

    const armGeo = new THREE.BoxGeometry(0.32, 0.9, 0.35);
    const armL = new THREE.Mesh(armGeo, skin); armL.position.set(-0.68, 1.65, 0);
    const armR = new THREE.Mesh(armGeo, skin); armR.position.set(0.68, 1.65, 0);

    npcGroup.add(legs, torso, head, hat, armL, armR);
    scene.add(npcGroup);

    const labelEl = document.createElement("div");
    labelEl.className = "npc-label";
    labelEl.style.borderColor = yc.hex;
    labelEl.innerHTML = `<span style="color:${yc.hex};">●</span> ${yc.year.toUpperCase()}`;
    labelsDiv.appendChild(labelEl);

    npcs.push({ ...yc, group: npcGroup, head, labelEl });
  });

  // Custom 3D Avatar + Mounts/Pets
  const avatarGroup = new THREE.Group();
  avatarGroup.position.set(0, 0, 6);
  const limbs = SchoolBlox.build3DAvatar(currentUser, avatarGroup);
  const leftLeg = limbs.leftLeg;
  const rightLeg = limbs.rightLeg;
  const leftArm = limbs.leftArm;
  const rightArm = limbs.rightArm;
  scene.add(avatarGroup);

  let mountState = { speed: 0.16, mountObj: null };
  if (SchoolBlox.buildMountAndPet) {
    mountState = SchoolBlox.buildMountAndPet(currentUser, avatarGroup, scene);
  }

  function sendToDetention(seconds = 60) {
    const until = Date.now() + seconds * 1000;
    localStorage.setItem(DETENTION_KEY, String(until));
    fastWrongStreak = 0;
    closeQuiz();
    avatarGroup.position.set(DET_X, 0, DET_Z + 1.5);
    avatarGroup.rotation.y = Math.PI;
  }

  let wasInDetention = false;
  if (getDetentionRemaining() > 0) {
    wasInDetention = true;
    avatarGroup.position.set(DET_X, 0, DET_Z + 1.5);
    avatarGroup.rotation.y = Math.PI;
  }

  function openQuestionModal(npcObj) {
    if (getDetentionRemaining() > 0) return;

    const cdLeft = Math.ceil(((npcCooldowns[npcObj.year] || 0) - Date.now()) / 1000);
    if (cdLeft > 0) return;

    modalOpen = true;
    activeNpcForModal = npcObj;
    questionOpenedAt = Date.now();

    const yearQuestions = questions.filter(q =>
      (q.year || "Year 1").toLowerCase() === npcObj.year.toLowerCase()
    );
    const pool = yearQuestions.length > 0 ? yearQuestions : questions;
    const q = pool[Math.floor(Math.random() * pool.length)];

    document.getElementById("quizModalHeader").innerText =
      `${config.title} • ${npcObj.year.toUpperCase()} (+1 ⭐)`;

    const imgEl = document.getElementById("questionImg");
    if (q.imageUrl && String(q.imageUrl).trim() !== "") {
      imgEl.src = q.imageUrl;
      imgEl.style.display = "block";
    } else {
      imgEl.src = "";
      imgEl.style.display = "none";
    }

    document.getElementById("questionText").innerText = q.question;
    document.getElementById("quizFeedback").innerText = yearQuestions.length === 0
      ? `(No ${npcObj.year} questions yet — showing general question)`
      : "";
    document.getElementById("quizFeedback").style.color = "#94a3b8";

    const container = document.getElementById("choicesContainer");
    container.innerHTML = "";
    q.choices
      .filter(c => c !== undefined && c !== null && String(c).trim() !== "" && String(c).trim().toUpperCase() !== "NA")
      .forEach(choice => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.innerText = choice;
        btn.onclick = () => checkAnswer(choice, q.answer);
        container.appendChild(btn);
      });

    document.getElementById("quizModal").style.display = "flex";
  }

  function checkAnswer(selected, correct) {
    const fb = document.getElementById("quizFeedback");
    const btns = document.querySelectorAll(".choice-btn");
    btns.forEach(b => b.disabled = true);

    const elapsedMs = Date.now() - questionOpenedAt;
    const isCorrect = String(selected).trim().toLowerCase() === String(correct).trim().toLowerCase();

    if (isCorrect) {
      fastWrongStreak = 0;
      if (activeNpcForModal) {
        npcCooldowns[activeNpcForModal.year] = Date.now() + 10000; // 10s cooldown after correct answer
      }
      fb.style.color = "#22c55e";
      fb.innerText = "✅ Correct! +1 ⭐ Star!";
      currentUser.stars = (Number(currentUser.stars) || 0) + 1;
      SchoolBlox.setUser(currentUser);
      document.getElementById("starCount").innerText = currentUser.stars;
      SchoolBlox.saveProgress();

      setTimeout(() => closeQuiz(), 1300);
    } else {
      if (activeNpcForModal) {
        npcCooldowns[activeNpcForModal.year] = Date.now() + 18000; // 18s cooldown after wrong answer
      }

      if (elapsedMs < 4000) {
        fastWrongStreak++;
      } else {
        fastWrongStreak = 0;
      }

      // Rapid guessing trigger: wrong answer in < 2.5s OR 2 consecutive fast wrong answers (< 4s)
      if (elapsedMs < 2500 || fastWrongStreak >= 2) {
        fb.style.color = "#facc15";
        fb.innerText = "🚨 RAPID GUESSING DETECTED! Sending to Detention (60s)...";
        setTimeout(() => sendToDetention(60), 1100);
        return;
      }

      fb.style.color = "#f87171";
      fb.innerText = `❌ Wrong! Correct Answer: ${correct}`;
      setTimeout(() => closeQuiz(), 1500);
    }
  }

  let walkCycle = 0;
  function animate() {
    requestAnimationFrame(animate);

    const detLeft = getDetentionRemaining();
    const detBanner = document.getElementById("detentionBanner");
    const hudBadge = document.getElementById("hudBadge");
    const hudSub = document.getElementById("hudSubtitle");

    if (detLeft > 0) {
      wasInDetention = true;
      detBanner.style.display = "block";
      document.getElementById("detentionTimer").innerText = `${detLeft}s`;
      document.getElementById("talkPrompt").style.display = "none";
      hudBadge.innerText = "🚨";
      hudSub.innerText = `In Detention Room (${detLeft}s remaining)`;
      hudSub.style.color = "#f87171";
    } else if (wasInDetention) {
      wasInDetention = false;
      localStorage.removeItem(DETENTION_KEY);
      detBanner.style.display = "none";
      hudBadge.innerText = "🎓";
      hudSub.innerText = "Walk up to your Year NPC (Year 1–6)";
      hudSub.style.color = "#9ca3af";
      avatarGroup.position.set(0, 0, 6);
    }

    // Subtle idle animation + floating Year labels (with live cooldown status)
    npcs.forEach((npc, idx) => {
      npc.group.position.y = Math.sin(Date.now() * 0.003 + idx) * 0.05;
      npc.group.lookAt(avatarGroup.position.x, npc.group.position.y, avatarGroup.position.z);

      const cdLeft = Math.ceil(((npcCooldowns[npc.year] || 0) - Date.now()) / 1000);
      if (cdLeft > 0) {
        npc.labelEl.innerHTML = `<span style="color:#facc15;">⏳</span> ${npc.year.toUpperCase()} (${cdLeft}s)`;
      } else {
        npc.labelEl.innerHTML = `<span style="color:${npc.hex};">●</span> ${npc.year.toUpperCase()}`;
      }

      const pos = new THREE.Vector3(npc.x, 3.6, npc.z);
      pos.project(camera);
      if (pos.z < 1 && detLeft <= 0) {
        const sx = (pos.x * 0.5 + 0.5) * window.innerWidth;
        const sy = (-(pos.y * 0.5) + 0.5) * window.innerHeight;
        npc.labelEl.style.display = "flex";
        npc.labelEl.style.left = sx + "px";
        npc.labelEl.style.top = sy + "px";
      } else {
        npc.labelEl.style.display = "none";
      }
    });

    if (!modalOpen && !returning) {
      let dx = 0, dz = 0;
      const speed = mountState.speed || 0.16;
      if (keys["ArrowUp"] || keys["w"] || keys["W"])    dz -= 1;
      if (keys["ArrowDown"] || keys["s"] || keys["S"])  dz += 1;
      if (keys["ArrowLeft"] || keys["a"] || keys["A"])  dx -= 1;
      if (keys["ArrowRight"] || keys["d"] || keys["D"]) dx += 1;

      const isMoving = dx !== 0 || dz !== 0;
      if (isMoving) {
        const len = Math.hypot(dx, dz);
        dx /= len; dz /= len;
        const move = camRig.getMoveVector(dx, dz);

        if (detLeft > 0) {
          // Keep player inside the 3D Detention Room walls
          avatarGroup.position.x = Math.max(DET_X - 4.6, Math.min(DET_X + 4.6, avatarGroup.position.x + move.x * speed));
          avatarGroup.position.z = Math.max(DET_Z - 4.2, Math.min(DET_Z + 4.6, avatarGroup.position.z + move.z * speed));
        } else {
          avatarGroup.position.x = Math.max(-24, Math.min(24, avatarGroup.position.x + move.x * speed));
          avatarGroup.position.z = Math.max(-30, Math.min(18, avatarGroup.position.z + move.z * speed));
        }
        avatarGroup.rotation.y = Math.atan2(move.x, move.z);

        if (!mountState.mountObj) {
          walkCycle += 0.22;
          leftLeg.rotation.x = Math.sin(walkCycle) * 0.6;
          rightLeg.rotation.x = -Math.sin(walkCycle) * 0.6;
          leftArm.rotation.x = -Math.sin(walkCycle) * 0.6;
          rightArm.rotation.x = Math.sin(walkCycle) * 0.6;
        } else {
          leftLeg.rotation.x = 0; rightLeg.rotation.x = 0;
          leftArm.rotation.x = 0; rightArm.rotation.x = 0;
        }
      } else {
        leftLeg.rotation.x = 0; rightLeg.rotation.x = 0;
        leftArm.rotation.x = 0; rightArm.rotation.x = 0;
      }

      if (SchoolBlox.updateMountAndPet) {
        SchoolBlox.updateMountAndPet(avatarGroup, mountState, isMoving);
      }

      if (detLeft <= 0) {
        if (Math.hypot(avatarGroup.position.x - 0, avatarGroup.position.z - 14) < 2.0) {
          returnToPlaza();
        }

        activeNpc = null;
        for (const npc of npcs) {
          if (Math.hypot(avatarGroup.position.x - npc.x, avatarGroup.position.z - npc.z) < 2.7) {
            activeNpc = npc;
            break;
          }
        }

        const promptEl = document.getElementById("talkPrompt");
        if (activeNpc) {
          const cdLeft = Math.ceil(((npcCooldowns[activeNpc.year] || 0) - Date.now()) / 1000);
          promptEl.style.display = "block";
          if (cdLeft > 0) {
            promptEl.style.borderColor = "#94a3b8";
            promptEl.style.color = "#cbd5e1";
            promptEl.innerText = `⏳ ${activeNpc.year} Cooldown: ${cdLeft}s (Try another Year or review!)`;
          } else {
            promptEl.style.borderColor = "#facc15";
            promptEl.style.color = "#facc15";
            promptEl.innerText = `💬 Press [E] or Tap to Start ${activeNpc.year} Quiz`;
          }
        } else {
          promptEl.style.display = "none";
        }
      }
    }

    camRig.update(camera, avatarGroup.position);
    renderer.render(scene, camera);
  }

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  requestAnimationFrame(animate);
}