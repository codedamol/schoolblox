// ==========================================
// SCHOOLBLOX 3D - SHARED ENGINE & AVATAR SYSTEM
// ==========================================
const API_URL = "https://script.google.com/macros/s/AKfycbz8Q_0-N7Z5lH_K7B4Z3x9W1q2E4r5T6y7U8i9O0p1A2s3D4f5G6h7J8k9L0z1X2c3V4b5N6m/exec";

const SchoolBlox = {
  AVATAR_CATALOG: {
    hair: [
      { id: "hair_none",    name: "Bald / Classic",   price: 0,  style: "none",    color: "#f5cd30", preview: "🙂" },
      { id: "hair_spiky",   name: "Spiky Brown",      price: 10, style: "spiky",   color: "#5c3a21", preview: " spiky" },
      { id: "hair_cap",     name: "Red Gamer Cap",    price: 15, style: "cap",     color: "#ef4444", preview: "🧢" },
      { id: "hair_catears", name: "Neko Cat Ears",    price: 20, style: "catears", color: "#1e293b", preview: "🐱" },
      { id: "hair_bunny",   name: "Bunny Ears",       price: 25, style: "bunny",   color: "#f8fafc", preview: "🐰" },
      { id: "hair_wizard",  name: "Arcane Wizard",    price: 35, style: "wizard",  color: "#6366f1", preview: "🧙" },
      { id: "hair_hood",    name: "Shadow Hood",      price: 40, style: "hood",    color: "#0f172a", preview: "🥷" },
      { id: "hair_crown",   name: "Royal Gold Crown", price: 60, style: "crown",   color: "#facc15", preview: "👑" },
      { id: "hair_samurai", name: "Samurai Topknot",  price: 50, style: "samurai", color: "#1e293b", preview: "⛩️" },
      { id: "hair_horns",   name: "Dragon Horns",     price: 55, style: "horns",   color: "#dc2626", preview: "😈" },
      { id: "hair_mohawk",  name: "Cyber Mohawk",     price: 30, style: "mohawk",  color: "#22d3ee", preview: "⚡" }
    ],
    eyes: [
      { id: "eyes_default", name: "Classic Dots",   price: 0,  style: "default", preview: "👀" },
      { id: "eyes_happy",   name: "Happy Arcs",     price: 10, style: "happy",   preview: "😊" },
      { id: "eyes_shades",  name: "Cool Shades",    price: 20, style: "shades",  preview: "😎" },
      { id: "eyes_cyber",   name: "Cyber Visor",    price: 35, style: "cyber",   preview: "🤖" },
      { id: "eyes_anime",   name: "Starry Eyes",    price: 25, style: "anime",   preview: "🤩" }
    ],
    mouth: [
      { id: "mouth_smile",  name: "Classic Smile",  price: 0,  style: "smile",   preview: "🙂" },
      { id: "mouth_grin",   name: "Big Grin",       price: 10, style: "grin",    preview: "😁" },
      { id: "mouth_cat",    name: "Kitty :3",       price: 15, style: "cat",     preview: "😺" },
      { id: "mouth_mask",   name: "Ninja Mask",     price: 25, style: "mask",    preview: "😷" }
    ],
    shirt: [
      { id: "shirt_blue",   name: "Noob Blue",      price: 0,  torso: "#2563eb", sleeves: "#f5cd30", preview: "👕" },
      { id: "shirt_red",    name: "Hero Crimson",   price: 15, torso: "#dc2626", sleeves: "#dc2626", preview: "🧥" },
      { id: "shirt_hoodie", name: "Cyber Hoodie",   price: 25, torso: "#0f172a", sleeves: "#38bdf8", preview: "👾" },
      { id: "shirt_knight", name: "Paladin Plate",  price: 40, torso: "#94a3b8", sleeves: "#cbd5e1", preview: "🛡️" },
      { id: "shirt_gold",   name: "Champion Gold",  price: 65, torso: "#facc15", sleeves: "#fef08a", preview: "🌟" }
    ],
    shoes: [
      { id: "shoes_green",  name: "Noob Green",     price: 0,  pants: "#16a34a", shoe: "#15803d", preview: "👟" },
      { id: "shoes_sneak",  name: "Red Sneakers",   price: 15, pants: "#1e293b", shoe: "#ef4444", preview: "👟" },
      { id: "shoes_boots",  name: "Gold Boots",     price: 35, pants: "#334155", shoe: "#facc15", preview: "👢" }
    ],
    pet: [
      { id: "pet_none",    name: "No Pet",         price: 0,   preview: "❌" },
      { id: "pet_dog",     name: "Blocky Pup",     price: 25,  preview: "🐶" },
      { id: "pet_cat",     name: "Cyber Kitty",    price: 30,  preview: "🐱" },
      { id: "pet_fox",     name: "Fox Cub",        price: 35,  preview: "🦊" },
      { id: "pet_panda",   name: "Panda Cub",      price: 45,  preview: "🐼" },
      { id: "pet_unicorn", name: "Uni-Puff",       price: 55,  preview: "🦄" },
      { id: "pet_dino",    name: "Baby T-Rex",     price: 65,  preview: "🦖" },
      { id: "pet_bot",     name: "Robo-Bot",       price: 75,  preview: "🤖" },
      { id: "pet_dragon",  name: "Mini Dragon",    price: 100, preview: "🐉" }
    ],
    mount: [
      { id: "mount_none",    name: "On Foot",        price: 0,   speed: 0.16, preview: "🚶" },
      { id: "mount_skate",   name: "Red Skateboard", price: 30,  speed: 0.22, preview: "🛹" },
      { id: "mount_horse",   name: "Blocky Steed",   price: 50,  speed: 0.25, preview: "🐴" },
      { id: "mount_hover",   name: "Neon Hoverboard",price: 75,  speed: 0.28, preview: "🛸" },
      { id: "mount_jetbike", name: "Crimson Jetbike",price: 95,  speed: 0.31, preview: "🏍️" },
      { id: "mount_dragon",  name: "Fire Dragon",    price: 120, speed: 0.33, preview: "🐉" },
      { id: "mount_phoenix", name: "Sky Phoenix",    price: 140, speed: 0.35, preview: "🦅" },
      { id: "mount_ufo",     name: "Galaxy UFO",     price: 180, speed: 0.38, preview: "👽" }
    ]
  },

  WEAPON_CATALOG: [
    { id: "wpn_wood",    name: "Wooden Training Sword", dmg: 35,  range: 3.7, cd: 14, color: 0xa16207, glow: 0x000000 },
    { id: "wpn_iron",    name: "Knight's Iron Broadsword", dmg: 52, range: 4.1, cd: 13, color: 0xcbd5e1, glow: 0x38bdf8 },
    { id: "wpn_emerald", name: "Emerald Venom Blade",   dmg: 70,  range: 4.4, cd: 12, color: 0x22c55e, glow: 0x4ade80 },
    { id: "wpn_crimson", name: "Inferno Flame Saber",   dmg: 95,  range: 4.8, cd: 11, color: 0xef4444, glow: 0xf97316 },
    { id: "wpn_void",    name: "Void Emperor Greatsword", dmg: 135, range: 5.4, cd: 10, color: 0xa855f7, glow: 0xfacc15 }
  ],

  getEquippedWeapon(user) {
    const loadout = this.getAvatarLoadout(user);
    const wId = loadout.weapon || "wpn_wood";
    return this.WEAPON_CATALOG.find(w => w.id === wId) || this.WEAPON_CATALOG[0];
  },

  build3DWeapon(user, rightArm) {
    const wpn = this.getEquippedWeapon(user);
    const old = rightArm.getObjectByName("equippedWeaponMesh");
    if (old) rightArm.remove(old);

    const wGroup = new THREE.Group();
    wGroup.name = "equippedWeaponMesh";
    wGroup.position.set(0, -0.45, 0.35);
    wGroup.rotation.x = Math.PI / 2;

    const hilt = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.35, 0.14),
      new THREE.MeshLambertMaterial({ color: 0x451a03 })
    );
    const guard = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.1, 0.18),
      new THREE.MeshLambertMaterial({ color: 0xfacc15 })
    );
    guard.position.y = 0.2;

    const bladeLen = wpn.id === "wpn_void" ? 1.85 : (wpn.id === "wpn_crimson" ? 1.65 : 1.4);
    const blade = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, bladeLen, 0.06),
      new THREE.MeshStandardMaterial({
        color: wpn.color,
        emissive: wpn.glow,
        emissiveIntensity: wpn.glow ? 0.45 : 0
      })
    );
    blade.position.y = 0.25 + bladeLen / 2;

    wGroup.add(hilt, guard, blade);
    rightArm.add(wGroup);
  },

  getAvatarLoadout(user) {
    const defaults = {
      hair: "hair_none",
      eyes: "eyes_default",
      mouth: "mouth_smile",
      shirt: "shirt_blue",
      shoes: "shoes_green",
      pet: "pet_none",
      mount: "mount_none",
      weapon: "wpn_wood"
    };
    if (!user || !user.avatar) return defaults;
    if (typeof user.avatar === "object") return { ...defaults, ...user.avatar };
    try {
      const parsed = JSON.parse(user.avatar);
      if (parsed && typeof parsed === "object") return { ...defaults, ...parsed };
    } catch (e) {}
    return defaults;
  },

  build3DAvatar(user, targetGroup) {
    while (targetGroup.children.length > 0) {
      targetGroup.remove(targetGroup.children[0]);
    }

    const loadout = this.getAvatarLoadout(user);
    const shirtItem = this.AVATAR_CATALOG.shirt.find(s => s.id === loadout.shirt) || this.AVATAR_CATALOG.shirt[0];
    const shoesItem = this.AVATAR_CATALOG.shoes.find(s => s.id === loadout.shoes) || this.AVATAR_CATALOG.shoes[0];
    const hairItem  = this.AVATAR_CATALOG.hair.find(h => h.id === loadout.hair)   || this.AVATAR_CATALOG.hair[0];
    const eyesItem  = this.AVATAR_CATALOG.eyes.find(e => e.id === loadout.eyes)   || this.AVATAR_CATALOG.eyes[0];
    const mouthItem = this.AVATAR_CATALOG.mouth.find(m => m.id === loadout.mouth) || this.AVATAR_CATALOG.mouth[0];

    const skinMat   = new THREE.MeshLambertMaterial({ color: 0xf5cd30 });
    const torsoMat  = new THREE.MeshLambertMaterial({ color: shirtItem.torso });
    const sleeveMat = new THREE.MeshLambertMaterial({ color: shirtItem.sleeves });
    const pantsMat  = new THREE.MeshLambertMaterial({ color: shoesItem.pants });
    const shoeMat   = new THREE.MeshLambertMaterial({ color: shoesItem.shoe });

    const leftLeg = new THREE.Group();
    leftLeg.position.set(-0.24, 0.85, 0);
    const lThigh = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.65, 0.44), pantsMat);
    lThigh.position.y = -0.32;
    const lShoe = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.25, 0.52), shoeMat);
    lShoe.position.set(0, -0.72, 0.04);
    leftLeg.add(lThigh, lShoe);

    const rightLeg = new THREE.Group();
    rightLeg.position.set(0.24, 0.85, 0);
    const rThigh = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.65, 0.44), pantsMat);
    rThigh.position.y = -0.32;
    const rShoe = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.25, 0.52), shoeMat);
    rShoe.position.set(0, -0.72, 0.04);
    rightLeg.add(rThigh, rShoe);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.05, 0.5), torsoMat);
    torso.position.y = 1.38;

    const leftArm = new THREE.Group();
    leftArm.position.set(-0.7, 1.82, 0);
    const lUpper = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.55, 0.4), sleeveMat);
    lUpper.position.y = -0.25;
    const lHand = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.42, 0.38), skinMat);
    lHand.position.y = -0.7;
    leftArm.add(lUpper, lHand);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.7, 1.82, 0);
    const rUpper = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.55, 0.4), sleeveMat);
    rUpper.position.y = -0.25;
    const rHand = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.42, 0.38), skinMat);
    rHand.position.y = -0.7;
    rightArm.add(rUpper, rHand);

    const faceCanvas = document.createElement("canvas");
    faceCanvas.width = 128;
    faceCanvas.height = 128;
    const fctx = faceCanvas.getContext("2d");
    fctx.fillStyle = "#f5cd30";
    fctx.fillRect(0, 0, 128, 128);

    fctx.fillStyle = "#111827";
    fctx.strokeStyle = "#111827";
    fctx.lineWidth = 5;

    if (eyesItem.style === "happy") {
      fctx.beginPath(); fctx.arc(42, 54, 10, Math.PI, 0); fctx.stroke();
      fctx.beginPath(); fctx.arc(86, 54, 10, Math.PI, 0); fctx.stroke();
    } else if (eyesItem.style === "shades") {
      fctx.fillStyle = "#0f172a";
      fctx.fillRect(20, 40, 38, 22);
      fctx.fillRect(70, 40, 38, 22);
      fctx.fillRect(58, 46, 12, 6);
    } else if (eyesItem.style === "cyber") {
      fctx.fillStyle = "#0f172a";
      fctx.fillRect(18, 40, 92, 22);
      fctx.fillStyle = "#22d3ee";
      fctx.fillRect(24, 46, 80, 10);
    } else if (eyesItem.style === "anime") {
      fctx.fillStyle = "#111827";
      fctx.beginPath(); fctx.arc(42, 50, 11, 0, Math.PI * 2); fctx.fill();
      fctx.beginPath(); fctx.arc(86, 50, 11, 0, Math.PI * 2); fctx.fill();
      fctx.fillStyle = "#ffffff";
      fctx.beginPath(); fctx.arc(39, 46, 4, 0, Math.PI * 2); fctx.fill();
      fctx.beginPath(); fctx.arc(83, 46, 4, 0, Math.PI * 2); fctx.fill();
    } else {
      fctx.beginPath(); fctx.arc(42, 50, 7, 0, Math.PI * 2); fctx.fill();
      fctx.beginPath(); fctx.arc(86, 50, 7, 0, Math.PI * 2); fctx.fill();
    }

    if (mouthItem.style === "grin") {
      fctx.fillStyle = "#ffffff";
      fctx.beginPath(); fctx.arc(64, 76, 18, 0, Math.PI); fctx.fill(); fctx.stroke();
    } else if (mouthItem.style === "cat") {
      fctx.beginPath(); fctx.arc(56, 80, 8, 0, Math.PI); fctx.stroke();
      fctx.beginPath(); fctx.arc(72, 80, 8, 0, Math.PI); fctx.stroke();
    } else if (mouthItem.style === "mask") {
      fctx.fillStyle = "#1e293b";
      fctx.fillRect(24, 68, 80, 44);
    } else {
      fctx.beginPath(); fctx.arc(64, 74, 16, 0.15 * Math.PI, 0.85 * Math.PI); fctx.stroke();
    }

    const faceTex = new THREE.CanvasTexture(faceCanvas);
    const headMats = [
      skinMat, skinMat, skinMat, skinMat,
      new THREE.MeshLambertMaterial({ map: faceTex }),
      skinMat
    ];
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.76, 0.76), headMats);
    head.position.y = 2.33;

    const hairMat = new THREE.MeshLambertMaterial({ color: hairItem.color });
    if (hairItem.style === "spiky") {
      for (let i = -1; i <= 1; i++) {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.38, 5), hairMat);
        spike.position.set(i * 0.22, 2.82, 0);
        targetGroup.add(spike);
      }
    } else if (hairItem.style === "cap") {
      const dome = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.22, 0.8), hairMat);
      dome.position.y = 2.72;
      const brim = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.08, 0.42), hairMat);
      brim.position.set(0, 2.64, 0.48);
      targetGroup.add(dome, brim);
    } else if (hairItem.style === "catears") {
      const earL = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.34, 4), hairMat);
      earL.position.set(-0.24, 2.82, 0.05);
      const earR = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.34, 4), hairMat);
      earR.position.set(0.24, 2.82, 0.05);
      targetGroup.add(earL, earR);
    } else if (hairItem.style === "bunny") {
      const earL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.65, 0.14), hairMat);
      earL.position.set(-0.2, 2.98, 0);
      const earR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.65, 0.14), hairMat);
      earR.position.set(0.2, 2.98, 0);
      targetGroup.add(earL, earR);
    } else if (hairItem.style === "wizard") {
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.08, 16), hairMat);
      brim.position.y = 2.7;
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.85, 16), hairMat);
      cone.position.y = 3.12;
      targetGroup.add(brim, cone);
    } else if (hairItem.style === "hood") {
      const hood = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.84, 0.86), hairMat);
      hood.position.set(0, 2.33, -0.06);
      targetGroup.add(hood);
    } else if (hairItem.style === "crown") {
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.32, 0.28, 6), hairMat);
      crown.position.y = 2.82;
      targetGroup.add(crown);
    } else if (hairItem.style === "samurai") {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.18, 0.82), hairMat);
      base.position.y = 2.7;
      const bun = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.32, 12), hairMat);
      bun.position.set(0, 2.88, -0.15);
      targetGroup.add(base, bun);
    } else if (hairItem.style === "horns") {
      const hL = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.52, 6), hairMat);
      hL.position.set(-0.42, 2.76, 0.05); hL.rotation.z = 0.55;
      const hR = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.52, 6), hairMat);
      hR.position.set(0.42, 2.76, 0.05); hR.rotation.z = -0.55;
      targetGroup.add(hL, hR);
    } else if (hairItem.style === "mohawk") {
      for (let i = -1; i <= 1; i++) {
        const crest = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.36, 0.24), hairMat);
        crest.position.set(0, 2.84, i * 0.24);
        targetGroup.add(crest);
      }
    }

    targetGroup.add(leftLeg, rightLeg, torso, leftArm, rightArm, head);
    return { leftLeg, rightLeg, leftArm, rightArm };
  },

  getUser() {
    const data = localStorage.getItem("sb_user");
    return data ? JSON.parse(data) : null;
  },

  setUser(user) {
    localStorage.setItem("sb_user", JSON.stringify(user));
  },

  logout() {
    localStorage.removeItem("sb_user");
    window.location.href = "index.html";
  },

  async login(studentId, pin) {
    const res = await fetch(`${API_URL}?action=login&studentId=${encodeURIComponent(studentId)}&pin=${encodeURIComponent(pin)}`);
    const json = await res.json();
    if (json.status === "success") {
      this.setUser(json.user);
    }
    return json;
  },

  async getQuestions(subject) {
    const cacheKey = `sb_q_${subject}`;
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) return JSON.parse(cached);

    const res = await fetch(`${API_URL}?action=getQuestions&subject=${encodeURIComponent(subject)}`);
    const json = await res.json();
    if (json.status === "success") {
      sessionStorage.setItem(cacheKey, JSON.stringify(json.data));
      return json.data;
    }
    return [];
  },

  async saveProgress() {
    const user = this.getUser();
    if (!user) return;

    const payload = {
      action: "saveProgress",
      studentId: user.studentId,
      stars: user.stars,
      avatar: user.avatar,
      inventory: user.inventory
    };

    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    return await res.json();
  },

  showLoader(title = "TELEPORTING...", subtitle = "Syncing data with SchoolBlox...") {
    let loader = document.getElementById("sbGlobalLoader");
    if (!loader) {
      loader = document.createElement("div");
      loader.id = "sbGlobalLoader";
      loader.style.cssText = `
        position: fixed; inset: 0; z-index: 9999;
        background: #090d16;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        color: white; font-family: 'Segoe UI', sans-serif; transition: opacity 0.35s ease;
        overflow: hidden;
      `;
      loader.innerHTML = `
        <div style="
          position: absolute; inset: -20px;
          background: url('SchoolBlox_ Blocky School Adventure.png') center/cover no-repeat;
          filter: blur(14px) brightness(0.35);
          z-index: 0;
        "></div>
        <div style="position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; text-align: center; padding: 20px;">
          <img src="SchoolBlox_ Blocky School Adventure.png" alt="SchoolBlox" style="
            width: 300px; max-width: 82vw; border-radius: 18px;
            border: 3px solid #facc15;
            box-shadow: 0 18px 45px rgba(0, 0, 0, 0.75);
            margin-bottom: 18px;
            animation: sbPulse 1.4s infinite alternate;
          " />
          <div id="sbLoaderTitle" style="font-size: 24px; font-weight: 900; color: #facc15; letter-spacing: 1.5px; text-shadow: 0 2px 10px rgba(0,0,0,0.8);"></div>
          <div id="sbLoaderSub" style="font-size: 13px; color: #e2e8f0; margin: 6px 0 18px; text-shadow: 0 1px 6px rgba(0,0,0,0.8);"></div>
          <div style="width: 290px; max-width: 80vw; height: 15px; background: rgba(15, 23, 42, 0.9); border: 2px solid #facc15; border-radius: 99px; overflow: hidden; padding: 2px;">
            <div id="sbLoaderBar" style="width: 20%; height: 100%; background: linear-gradient(90deg, #22c55e, #facc15); border-radius: 99px; transition: width 0.35s ease;"></div>
          </div>
          <div id="sbLoaderPct" style="font-size: 13px; font-weight: bold; color: #facc15; margin-top: 8px; text-shadow: 0 1px 6px rgba(0,0,0,0.9);">20%</div>
        </div>
        <style>@keyframes sbPulse { from { transform: scale(1); } to { transform: scale(1.03); } }</style>
      `;
      document.body.appendChild(loader);
    }
    loader.style.opacity = "1";
    loader.style.display = "flex";
    document.getElementById("sbLoaderTitle").innerText = title;
    document.getElementById("sbLoaderSub").innerText = subtitle;
    document.getElementById("sbLoaderBar").style.width = "20%";
    document.getElementById("sbLoaderPct").innerText = "20%";
  },

  updateLoader(pct, subtitle) {
    const bar = document.getElementById("sbLoaderBar");
    const pctEl = document.getElementById("sbLoaderPct");
    const subEl = document.getElementById("sbLoaderSub");
    if (bar) bar.style.width = pct + "%";
    if (pctEl) pctEl.innerText = pct + "%";
    if (subtitle && subEl) subEl.innerText = subtitle;
  },

  hideLoader() {
    const loader = document.getElementById("sbGlobalLoader");
    if (!loader) return;
    this.updateLoader(100, "Ready!");
    setTimeout(() => {
      loader.style.opacity = "0";
      setTimeout(() => { loader.style.display = "none"; }, 350);
    }, 250);
  },

  async teleport(targetUrl, destinationName, shouldSave = true) {
    this.showLoader(`ENTERING ${destinationName.toUpperCase()}`, "Saving progress to cloud...");
    setTimeout(() => this.updateLoader(55, "Opening portal gateway..."), 200);
    if (shouldSave && this.getUser()) {
      await this.saveProgress();
    }
    this.updateLoader(90, "Loading 3D world...");
    setTimeout(() => {
      window.location.href = targetUrl;
    }, 300);
  }
};

// ==========================================
// PETS & MOUNTS SYSTEM (9 PETS + 8 MOUNTS)
// ==========================================
SchoolBlox.buildMountAndPet = function(user, avatarGroup, scene) {
  const loadout = SchoolBlox.getAvatarLoadout(user);
  const mountId = loadout.mount || "mount_none";
  const petId = loadout.pet || "pet_none";
  const mountDef = this.AVATAR_CATALOG.mount.find(m => m.id === mountId) || this.AVATAR_CATALOG.mount[0];

  const oldMount = avatarGroup.getObjectByName("activeMountMesh");
  if (oldMount) avatarGroup.remove(oldMount);

  avatarGroup.children.forEach(c => {
    if (c.userData.baseY === undefined) c.userData.baseY = c.position.y;
    c.position.y = c.userData.baseY;
  });

  let speed = mountDef.speed || 0.16;
  let mountObj = null;

  if (mountId === "mount_skate") {
    mountObj = new THREE.Group();
    mountObj.name = "activeMountMesh";
    const deck = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.1, 1.9), new THREE.MeshLambertMaterial({ color: 0xef4444 }));
    deck.position.y = 0.22;
    const wheelMat = new THREE.MeshLambertMaterial({ color: 0xfacc15 });
    [[-0.38, 0.65], [0.38, 0.65], [-0.38, -0.65], [0.38, -0.65]].forEach(([wx, wz]) => {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.12, 12), wheelMat);
      w.rotation.z = Math.PI / 2;
      w.position.set(wx, 0.12, wz);
      mountObj.add(w);
    });
    mountObj.add(deck);
    avatarGroup.add(mountObj);
    avatarGroup.children.forEach(c => { if (c !== mountObj) c.position.y = c.userData.baseY + 0.28; });
    mountObj.userData = { type: "skate" };
  }
  else if (mountId === "mount_horse") {
    mountObj = new THREE.Group();
    mountObj.name = "activeMountMesh";
    const brown = new THREE.MeshLambertMaterial({ color: 0x854d0e });
    const dark = new THREE.MeshLambertMaterial({ color: 0x422006 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.85, 1.9), brown);
    body.position.set(0, 1.05, 0);
    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.9, 0.55), brown);
    neck.position.set(0, 1.65, 0.75); neck.rotation.x = 0.35;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.45, 0.8), brown);
    head.position.set(0, 2.05, 1.05);
    const mane = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.85, 0.2), dark);
    mane.position.set(0, 1.75, 0.5);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.8, 0.2), dark);
    tail.position.set(0, 1.0, -1.0); tail.rotation.x = -0.3;

    const legGeo = new THREE.BoxGeometry(0.24, 0.8, 0.24);
    const fl = new THREE.Mesh(legGeo, dark); fl.position.set(-0.3, 0.4, 0.65);
    const fr = new THREE.Mesh(legGeo, dark); fr.position.set(0.3, 0.4, 0.65);
    const bl = new THREE.Mesh(legGeo, dark); bl.position.set(-0.3, 0.4, -0.65);
    const br = new THREE.Mesh(legGeo, dark); br.position.set(0.3, 0.4, -0.65);

    mountObj.add(body, neck, head, mane, tail, fl, fr, bl, br);
    avatarGroup.add(mountObj);
    avatarGroup.children.forEach(c => { if (c !== mountObj) c.position.y = c.userData.baseY + 1.05; });
    mountObj.userData = { type: "horse", legs: [fl, br, fr, bl] };
  }
  else if (mountId === "mount_hover") {
    mountObj = new THREE.Group();
    mountObj.name = "activeMountMesh";
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.16, 2.1), new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.3 }));
    deck.position.y = 0.35;
    const neon = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 2.2), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    neon.position.y = 0.33;
    const thruster = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 0.2, 16), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    thruster.position.set(0, 0.22, -0.7);
    mountObj.add(deck, neon, thruster);
    avatarGroup.add(mountObj);
    avatarGroup.children.forEach(c => { if (c !== mountObj) c.position.y = c.userData.baseY + 0.45; });
    mountObj.userData = { type: "hover", baseLift: 0.45 };
  }
  else if (mountId === "mount_dragon" || mountId === "mount_phoenix") {
    const isPhoenix = mountId === "mount_phoenix";
    mountObj = new THREE.Group();
    mountObj.name = "activeMountMesh";
    const primary = new THREE.MeshLambertMaterial({ color: isPhoenix ? 0x38bdf8 : 0xdc2626 });
    const accent = new THREE.MeshLambertMaterial({ color: isPhoenix ? 0xf0abfc : 0xfacc15 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.9, 2.2), primary);
    body.position.y = 1.1;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.65, 0.9), primary);
    head.position.set(0, 1.85, 1.25);
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 0.95), accent);
    wingL.position.set(-1.15, 1.45, 0.1);
    const wingR = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 0.95), accent);
    wingR.position.set(1.15, 1.45, 0.1);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 1.25), primary);
    tail.position.set(0, 1.0, -1.5);

    mountObj.add(body, head, wingL, wingR, tail);
    avatarGroup.add(mountObj);
    avatarGroup.children.forEach(c => { if (c !== mountObj) c.position.y = c.userData.baseY + 1.15; });
    mountObj.userData = { type: "dragon", wingL, wingR, baseLift: 1.15 };
  }
  else if (mountId === "mount_ufo" || mountId === "mount_jetbike") {
    const isBike = mountId === "mount_jetbike";
    mountObj = new THREE.Group();
    mountObj.name = "activeMountMesh";
    if (isBike) {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.45, 2.1), new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.3 }));
      frame.position.y = 0.45;
      const glow = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.08, 2.15), new THREE.MeshBasicMaterial({ color: 0xf43f5e }));
      glow.position.y = 0.42;
      mountObj.add(frame, glow);
      avatarGroup.add(mountObj);
      avatarGroup.children.forEach(c => { if (c !== mountObj) c.position.y = c.userData.baseY + 0.55; });
      mountObj.userData = { type: "hover", baseLift: 0.55 };
    } else {
      const saucer = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.65, 0.42, 24), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7, roughness: 0.2 }));
      saucer.position.y = 0.65;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.08, 12, 24), new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
      ring.rotation.x = Math.PI / 2; ring.position.y = 0.68;
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1.1, 0.6, 16), new THREE.MeshBasicMaterial({ color: 0x4ade80, transparent: true, opacity: 0.35 }));
      beam.position.y = 0.3;
      mountObj.add(saucer, ring, beam);
      avatarGroup.add(mountObj);
      avatarGroup.children.forEach(c => { if (c !== mountObj) c.position.y = c.userData.baseY + 0.85; });
      mountObj.userData = { type: "hover", baseLift: 0.85 };
    }
  }

  let petObj = null;
  const isLocal = scene && avatarGroup && avatarGroup.position &&
    window.avatarGroup && window.avatarGroup === avatarGroup;

  if (isLocal && window._activePetMesh) {
    scene.remove(window._activePetMesh);
    window._activePetMesh = null;
  }

  if (petId !== "pet_none" && scene) {
    const petGroup = new THREE.Group();
    if (petId === "pet_dog" || petId === "pet_fox") {
      const isFox = petId === "pet_fox";
      const fur = new THREE.MeshLambertMaterial({ color: isFox ? 0xf97316 : 0xd97706 });
      const earMat = new THREE.MeshLambertMaterial({ color: isFox ? 0x1e293b : 0x78350f });
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.45, 0.8), fur); body.position.y = 0.42;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.48, 0.5), fur); head.position.set(0, 0.72, 0.4);
      const earL = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.25, 4), earMat); earL.position.set(-0.2, 1.05, 0.38);
      const earR = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.25, 4), earMat); earR.position.set(0.2, 1.05, 0.38);
      petGroup.add(body, head, earL, earR);
    } else if (petId === "pet_cat") {
      const bodyMat = new THREE.MeshLambertMaterial({ color: 0x38bdf8 });
      const earMat = new THREE.MeshLambertMaterial({ color: 0x0f172a });
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.42, 0.72), bodyMat); body.position.y = 0.4;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.44, 0.46), bodyMat); head.position.set(0, 0.68, 0.36);
      const earL = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.22, 4), earMat); earL.position.set(-0.16, 0.98, 0.36);
      const earR = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.22, 4), earMat); earR.position.set(0.16, 0.98, 0.36);
      petGroup.add(body, head, earL, earR);
    } else if (petId === "pet_panda") {
      const white = new THREE.MeshLambertMaterial({ color: 0xf8fafc });
      const black = new THREE.MeshLambertMaterial({ color: 0x0f172a });
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.52, 0.82), white); body.position.y = 0.45;
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.54, 0.32), black); band.position.set(0, 0.45, 0.15);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.52, 0.52), white); head.position.set(0, 0.78, 0.42);
      const earL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.12), black); earL.position.set(-0.22, 1.06, 0.4);
      const earR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.12), black); earR.position.set(0.22, 1.06, 0.4);
      petGroup.add(body, band, head, earL, earR);
    } else if (petId === "pet_dragon" || petId === "pet_unicorn") {
      const isUni = petId === "pet_unicorn";
      const mainMat = new THREE.MeshLambertMaterial({ color: isUni ? 0xf8fafc : 0xef4444 });
      const accMat = new THREE.MeshLambertMaterial({ color: isUni ? 0xf472b6 : 0xfacc15 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.75), mainMat); body.position.y = 0.65;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.45, 0.6), mainMat); head.position.set(0, 1.0, 0.4);
      const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, 0.35), accMat); wingL.position.set(-0.48, 0.85, 0);
      const wingR = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, 0.35), accMat); wingR.position.set(0.48, 0.85, 0);
      petGroup.add(body, head, wingL, wingR);
      if (isUni) {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.32, 6), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
        horn.position.set(0, 1.35, 0.55);
        petGroup.add(horn);
      }
    } else if (petId === "pet_bot") {
      const metal = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.6, roughness: 0.25 });
      const visor = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.58, 0.58), metal); body.position.y = 0.65;
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.08), visor); eye.position.set(0, 0.7, 0.3);
      petGroup.add(body, eye);
    } else {
      const green = new THREE.MeshLambertMaterial({ color: 0x22c55e });
      const belly = new THREE.MeshLambertMaterial({ color: 0xfacc15 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.75, 0.7), green); body.position.y = 0.55;
      const chest = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.55, 0.1), belly); chest.position.set(0, 0.55, 0.36);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.55, 0.75), green); head.position.set(0, 1.05, 0.35);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.8), green); tail.position.set(0, 0.4, -0.65);
      petGroup.add(body, chest, head, tail);
    }

    // Apply Pet Evolution Visuals (Scale + Aura + Halo)
    const stage = typeof this.getPetStage === "function" ? this.getPetStage(user, petId) : 1;
    const scale = stage === 3 ? 1.75 : (stage === 2 ? 1.35 : 1.0);
    petGroup.scale.set(scale, scale, scale);

    if (stage >= 2) {
      const aura = new THREE.Mesh(
        new THREE.RingGeometry(0.45, 0.65, 24),
        new THREE.MeshBasicMaterial({
          color: stage === 3 ? 0xfacc15 : 0x38bdf8,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.75
        })
      );
      aura.rotation.x = -Math.PI / 2;
      aura.position.y = 0.05;
      petGroup.add(aura);
    }

    if (stage === 3) {
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.28, 0.04, 10, 24),
        new THREE.MeshBasicMaterial({ color: 0xfacc15 })
      );
      halo.rotation.x = Math.PI / 2;
      halo.position.set(0, 1.35, 0.35);
      petGroup.add(halo);
    }

    petGroup.position.set(avatarGroup.position.x - 1.4, 0.1, avatarGroup.position.z - 1.2);
    scene.add(petGroup);
    petObj = petGroup;
    if (isLocal) window._activePetMesh = petGroup;
  }

  return { speed, mountObj, petObj };
};

SchoolBlox.updateMountAndPet = function(avatarGroup, mountState, isMoving) {
  const t = Date.now() * 0.01;

  if (mountState && mountState.mountObj) {
    const m = mountState.mountObj;
    if (m.userData.type === "horse") {
      const [fl, br, fr, bl] = m.userData.legs;
      const swing = isMoving ? Math.sin(t * 1.4) * 0.65 : 0;
      fl.rotation.x = swing; br.rotation.x = swing;
      fr.rotation.x = -swing; bl.rotation.x = -swing;
      m.position.y = isMoving ? Math.abs(Math.sin(t * 1.4)) * 0.12 : 0;
    } else if (m.userData.type === "dragon") {
      const flap = Math.sin(t * 1.2) * 0.35;
      m.userData.wingL.rotation.z = flap;
      m.userData.wingR.rotation.z = -flap;
      m.position.y = Math.sin(t * 0.6) * 0.18;
      avatarGroup.children.forEach(c => {
        if (c !== m) c.position.y = c.userData.baseY + (m.userData.baseLift || 1.15) + m.position.y;
      });
    } else if (m.userData.type === "hover") {
      m.position.y = Math.sin(t * 0.5) * 0.14;
      avatarGroup.children.forEach(c => {
        if (c !== m) c.position.y = c.userData.baseY + (m.userData.baseLift || 0.45) + m.position.y;
      });
    }
  }

  const pet = (mountState && mountState.petObj) || window._activePetMesh;
  if (pet && avatarGroup) {
    const targetX = avatarGroup.position.x - Math.sin(avatarGroup.rotation.y) * 1.6 - 0.8;
    const targetZ = avatarGroup.position.z - Math.cos(avatarGroup.rotation.y) * 1.6;
    const dist = Math.hypot(targetX - pet.position.x, targetZ - pet.position.z);

    if (dist > 0.35) {
      pet.position.x += (targetX - pet.position.x) * 0.08;
      pet.position.z += (targetZ - pet.position.z) * 0.08;
      pet.rotation.y = Math.atan2(targetX - pet.position.x, targetZ - pet.position.z);
      pet.position.y = 0.1 + Math.abs(Math.sin(t * 1.5)) * 0.22;
    } else {
      pet.position.y = 0.1;
    }
  }
};

// ==========================================
// PET EVOLUTION SYSTEM (STAGE 1 -> 2 -> 3)
// ==========================================
SchoolBlox.PET_EVOLUTIONS = {
  pet_dog:     { names: ["Blocky Pup", "Dire Hound", "Cerberus Alpha"],    costs: [0, 20, 45],  perks: ["Cute companion", "+5 DMG", "+12 DMG & Fast"] },
  pet_cat:     { names: ["Cyber Kitty", "Neon Lynx", "Astral Tiger"],      costs: [0, 25, 55],  perks: ["Cute companion", "+5 DMG", "+12 DMG & Fast"] },
  pet_panda:   { names: ["Panda Cub", "Bamboo Warrior", "Celestial Bear"], costs: [0, 35, 70],  perks: ["Cute companion", "+8 DMG", "+15 DMG & +10 HP"] },
  pet_dino:    { names: ["Baby T-Rex", "Raptor King", "Mecha Godzilla"],   costs: [0, 50, 95],  perks: ["Cute companion", "+10 DMG", "+20 DMG & +15 HP"] },
  pet_dragon:  { names: ["Mini Dragon", "Inferno Wyvern", "Void Bahamut"], costs: [0, 75, 140], perks: ["Cute companion", "+15 DMG", "+30 DMG & +25 HP"] },
  pet_fox:     { names: ["Fox Cub", "Ember Kitsune", "Solar Spirit"],     costs: [0, 22, 48],  perks: ["Cute companion", "+6 DMG", "+14 DMG & Fast"] },
  pet_unicorn: { names: ["Uni-Puff", "Starlight Steed", "Celestia"],      costs: [0, 40, 80],  perks: ["Cute companion", "+9 DMG", "+18 DMG & +15 HP"] },
  pet_bot:     { names: ["Robo-Bot", "Mecha Core", "Omega Prime"],         costs: [0, 55, 105], perks: ["Cute companion", "+12 DMG", "+24 DMG & Fast"] }
};

SchoolBlox.getPetStage = function(user, petId) {
  if (!user || !petId || petId === "pet_none") return 1;
  const inv = user.inventory || [];
  if (inv.includes(`${petId}_evo3`)) return 3;
  if (inv.includes(`${petId}_evo2`)) return 2;
  return 1;
};

SchoolBlox.getPetInfo = function(user, petId) {
  const stage = this.getPetStage(user, petId);
  const evo = this.PET_EVOLUTIONS[petId];
  if (!evo) return { stage: 1, name: "No Pet", perk: "", nextCost: null, nextName: "MAX" };
  return {
    stage,
    name: evo.names[stage - 1],
    perk: evo.perks[stage - 1],
    nextCost: stage < 3 ? evo.costs[stage] : null,
    nextName: stage < 3 ? evo.names[stage] : "MAX"
  };
};

// ==========================================
// PET DUNGEON AUTO-ATTACK STATS
// ==========================================
SchoolBlox.PET_COMBAT_STATS = {
  pet_dog:     { dmg: 12, intervalMs: 1400, color: 0xf59e0b },
  pet_cat:     { dmg: 16, intervalMs: 1200, color: 0x38bdf8 },
  pet_panda:   { dmg: 22, intervalMs: 1350, color: 0x22c55e },
  pet_dino:    { dmg: 30, intervalMs: 1150, color: 0x84cc16 },
  pet_dragon:  { dmg: 42, intervalMs: 1000, color: 0xef4444 },
  pet_fox:     { dmg: 15, intervalMs: 1150, color: 0xf97316 },
  pet_unicorn: { dmg: 26, intervalMs: 1200, color: 0xf472b6 },
  pet_bot:     { dmg: 35, intervalMs: 1050, color: 0x22d3ee }
};

SchoolBlox.getPetCombatStats = function(user, petId) {
  if (!petId || petId === "pet_none") return null;
  const base = this.PET_COMBAT_STATS[petId] || { dmg: 12, intervalMs: 1400, color: 0xfacc15 };
  const stage = this.getPetStage(user, petId);
  const evoMult = stage === 3 ? 1.8 : (stage === 2 ? 1.35 : 1.0);
  return {
    dmg: Math.round(base.dmg * evoMult),
    intervalMs: Math.max(650, Math.round(base.intervalMs * (stage === 3 ? 0.85 : 1))),
    color: stage === 3 ? 0xfacc15 : base.color,
    stage
  };
};

// ==========================================
// ROBLOX-STYLE CAMERA CONTROLLER (ORBIT + ZOOM)
// ==========================================
SchoolBlox.setupRobloxCamera = function(domElement) {
  const state = {
    yaw: 0,
    pitch: 0.45,
    distance: 13.5,
    dragging: false,
    lastX: 0,
    lastY: 0
  };

  domElement.addEventListener("contextmenu", e => e.preventDefault());

  domElement.addEventListener("mousedown", e => {
    if (e.button === 2 || e.button === 1) {
      state.dragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
    }
  });

  window.addEventListener("mousemove", e => {
    if (!state.dragging) return;
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    state.lastX = e.clientX;
    state.lastY = e.clientY;

    state.yaw -= dx * 0.007;
    state.pitch = Math.max(0.12, Math.min(1.25, state.pitch + dy * 0.006));
  });

  window.addEventListener("mouseup", () => {
    state.dragging = false;
  });

  domElement.addEventListener("wheel", e => {
    e.preventDefault();
    state.distance = Math.max(5, Math.min(28, state.distance + e.deltaY * 0.012));
  }, { passive: false });

  domElement.addEventListener("touchstart", e => {
    if (e.touches.length === 1) {
      state.dragging = true;
      state.lastX = e.touches[0].clientX;
      state.lastY = e.touches[0].clientY;
    }
  }, { passive: true });

  domElement.addEventListener("touchmove", e => {
    if (!state.dragging || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - state.lastX;
    const dy = e.touches[0].clientY - state.lastY;
    state.lastX = e.touches[0].clientX;
    state.lastY = e.touches[0].clientY;

    state.yaw -= dx * 0.008;
    state.pitch = Math.max(0.12, Math.min(1.25, state.pitch + dy * 0.007));
  }, { passive: true });

  domElement.addEventListener("touchend", () => {
    state.dragging = false;
  });

  return {
    state,
    getMoveVector(rawDx, rawDz) {
      const sin = Math.sin(state.yaw);
      const cos = Math.cos(state.yaw);
      return {
        x: rawDx * cos + rawDz * sin,
        z: -rawDx * sin + rawDz * cos
      };
    },
    update(camera, targetPos) {
      const horizDist = Math.cos(state.pitch) * state.distance;
      const vertDist = Math.sin(state.pitch) * state.distance;

      const camX = targetPos.x + Math.sin(state.yaw) * horizDist;
      const camY = targetPos.y + 1.8 + vertDist;
      const camZ = targetPos.z + Math.cos(state.yaw) * horizDist;

      camera.position.lerp(new THREE.Vector3(camX, camY, camZ), 0.18);
      camera.lookAt(targetPos.x, targetPos.y + 1.6, targetPos.z);
    }
  };
};

SchoolBlox.getLeaderboard = async function() {
  try {
    const res = await fetch(`${API_URL}?action=getLeaderboard`);
    const json = await res.json();
    if (json.status === "success" && Array.isArray(json.top)) {
      return json.top;
    }
  } catch (e) {}
  return [];
};

(function initGlobalRobloxJoystick() {
  function mountJoystick() {
    let pad = document.getElementById("touchPad");
    if (!pad) {
      pad = document.createElement("div");
      pad.id = "touchPad";
      document.body.appendChild(pad);
    }

    if (!document.getElementById("sbGlobalJoyStyle")) {
      const style = document.createElement("style");
      style.id = "sbGlobalJoyStyle";
      style.textContent = `
        #touchPad {
          display: none; position: fixed !important; z-index: 35 !important;
          left: calc(28px + env(safe-area-inset-left, 0px)) !important;
          bottom: calc(28px + env(safe-area-inset-bottom, 0px)) !important;
          grid-template-columns: none !important;
          touch-action: none;
        }
        @media (pointer: coarse) { #touchPad { display: block !important; } }
        #joyBase {
          width: 136px; height: 136px; border-radius: 50%;
          background: rgba(255,255,255,0.18); border: 2px solid rgba(255,255,255,0.5);
          backdrop-filter: blur(4px);
          display: flex; align-items: center; justify-content: center;
          touch-action: none; -webkit-tap-highlight-color: transparent;
        }
        #joyKnob {
          width: 58px; height: 58px; border-radius: 50%;
          background: rgba(255,255,255,0.82); box-shadow: 0 3px 10px rgba(0,0,0,0.4);
          transition: transform .08s; pointer-events: none;
        }
        #joyKnob.active { transition: none; }
      `;
      document.head.appendChild(style);
    }

    if (!document.getElementById("joyBase")) {
      pad.innerHTML = `<div id="joyBase"><div id="joyKnob"></div></div>`;
    }

    const base = document.getElementById("joyBase");
    const knob = document.getElementById("joyKnob");
    if (!base || !knob || base.dataset.bound) return;
    base.dataset.bound = "1";

    const R = 42, DEAD = 12;
    let tid = null;
    const active = { ArrowLeft: false, ArrowRight: false, ArrowUp: false, ArrowDown: false };

    function emitKey(key, code, down) {
      if (active[key] === down) return;
      active[key] = down;
      window.dispatchEvent(new KeyboardEvent(down ? "keydown" : "keyup", { key, code, bubbles: true }));
    }

    function setDirs(dx, dy) {
      emitKey("ArrowLeft",  "ArrowLeft",  dx < -DEAD);
      emitKey("ArrowRight", "ArrowRight", dx >  DEAD);
      emitKey("ArrowUp",    "ArrowUp",    dy < -DEAD);
      emitKey("ArrowDown",  "ArrowDown",  dy >  DEAD);
    }

    function move(t) {
      const r = base.getBoundingClientRect();
      let dx = t.clientX - (r.left + r.width / 2);
      let dy = t.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy);
      if (d > R) { dx *= R / d; dy *= R / d; }
      knob.classList.add("active");
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      setDirs(dx, dy);
    }

    function release() {
      tid = null;
      knob.classList.remove("active");
      knob.style.transform = "";
      setDirs(0, 0);
    }

    const find = list => [...list].find(t => t.identifier === tid);

    base.addEventListener("touchstart", e => {
      e.preventDefault();
      if (tid !== null) return;
      const t = e.changedTouches[0];
      tid = t.identifier;
      move(t);
    }, { passive: false });

    base.addEventListener("touchmove", e => {
      e.preventDefault();
      const t = find(e.changedTouches);
      if (t) move(t);
    }, { passive: false });

    ["touchend", "touchcancel"].forEach(ev =>
      base.addEventListener(ev, e => { if (find(e.changedTouches)) release(); })
    );
    window.addEventListener("blur", () => { if (tid !== null) release(); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountJoystick);
  } else {
    mountJoystick();
  }
})();

SchoolBlox.syncPlaza = async function(state) {
  const user = this.getUser();
  if (!user) return [];
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "syncPlaza",
        studentId: user.studentId,
        name: user.name,
        x: Number(state.x.toFixed(2)),
        z: Number(state.z.toFixed(2)),
        rotY: Number(state.rotY.toFixed(2)),
        avatar: user.avatar,
        chat: state.chat || ""
      })
    });
    const json = await res.json();
    return json.status === "success" ? (json.players || []) : [];
  } catch (e) {
    return [];
  }
};
