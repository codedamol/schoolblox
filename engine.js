// === SCHOOLBLOX SHARED ENGINE ===
const API_URL = "https://script.google.com/macros/s/AKfycbzlDbuLdDpVhmFzvk5Nr2ddLcQNyJDv-_G77XSsbH7qJHdAMIDHOceZzzA4L8EFW0O9DQ/exec";

const SchoolBlox = {
  // === ROBLOX-STYLE AVATAR CATALOG (70 ITEMS ACROSS 7 CATEGORIES) ===
  AVATAR_CATALOG: {
    hair: [
      { id: "hair_none",     name: "Classic Bald",   price: 0,  color: "#f5cd30", style: "none",     preview: "👱" },
      { id: "hair_spiky",    name: "Spiky Brown",    price: 3,  color: "#5c3a21", style: "spiky",    preview: "🦔" },
      { id: "hair_bob",      name: "Pink Bob",       price: 5,  color: "#ec4899", style: "bob",      preview: "👩" },
      { id: "hair_cap",      name: "Red Cap",        price: 6,  color: "#ef4444", style: "cap",      preview: "🧢" },
      { id: "hair_catears",  name: "Neko Ears",      price: 8,  color: "#1e293b", style: "catears",  preview: "🐱" },
      { id: "hair_bunny",    name: "Bunny Ears",     price: 10, color: "#f8fafc", style: "bunny",    preview: "🐰" },
      { id: "hair_ninja",    name: "Ninja Hood",     price: 12, color: "#1e293b", style: "hood",     preview: "🥷" },
      { id: "hair_wizard",   name: "Wizard Hat",     price: 16, color: "#6366f1", style: "wizard",   preview: "🧙" },
      { id: "hair_crown",    name: "Royal Crown",    price: 25, color: "#facc15", style: "crown",    preview: "👑" },
      // +3 NEW HAIR
      { id: "hair_samurai",  name: "Samurai Bun",    price: 14, color: "#111827", style: "samurai",  preview: "🎎" },
      { id: "hair_horns",    name: "Viking Horns",   price: 19, color: "#e2e8f0", style: "horns",    preview: "🐂" },
      { id: "hair_mohawk",   name: "Neon Mohawk",    price: 22, color: "#a855f7", style: "mohawk",   preview: "🎸" }
    ],
    eyes: [
      { id: "eyes_classic",  name: "Classic Eyes",   price: 0,  style: "classic", preview: "• •" },
      { id: "eyes_happy",    name: "Happy Arcs",     price: 2,  style: "happy",   preview: "^ ^" },
      { id: "eyes_wink",     name: "Playful Wink",   price: 4,  style: "wink",    preview: "• ^" },
      { id: "eyes_shades",   name: "Cool Shades",    price: 6,  style: "shades",  preview: "🕶️" },
      { id: "eyes_heart",    name: "Heart Eyes",     price: 8,  style: "heart",   preview: "😍" },
      { id: "eyes_anime",    name: "Star Eyes",      price: 10, style: "star",    preview: "⭐ ⭐" },
      { id: "eyes_laser",    name: "Laser Eyes",     price: 15, style: "laser",   preview: "🔥" },
      { id: "eyes_cyber",    name: "Cyber Visor",    price: 20, style: "visor",   preview: "🥽" },
      // +3 NEW EYES
      { id: "eyes_shock",    name: "Shocked Wide",   price: 5,  style: "shock",   preview: "O O" },
      { id: "eyes_dizzy",    name: "Dizzy X-Eyes",   price: 7,  style: "dizzy",   preview: "✖ ✖" },
      { id: "eyes_galaxy",   name: "Galaxy Glow",    price: 18, style: "galaxy",  preview: "🌌" }
    ],
    mouth: [
      { id: "mouth_smile",   name: "Classic Smile",  price: 0,  style: "smile",   preview: "◡" },
      { id: "mouth_grin",    name: "Big Grin",       price: 2,  style: "grin",    preview: "😁" },
      { id: "mouth_tongue",  name: "Silly Tongue",   price: 4,  style: "tongue",  preview: "😛" },
      { id: "mouth_cat",     name: "Cat :3",         price: 5,  style: "cat",     preview: "ω" },
      { id: "mouth_smirk",   name: "Cool Smirk",     price: 7,  style: "smirk",   preview: "😏" },
      { id: "mouth_fangs",   name: "Vampire Fangs",  price: 9,  style: "fangs",   preview: "🧛" },
      { id: "mouth_bubble",  name: "Bubblegum",      price: 12, style: "bubble",  preview: "🫧" },
      { id: "mouth_fire",    name: "Dragon Flame",   price: 18, style: "fire",    preview: "🔥" },
      // +3 NEW MOUTH
      { id: "mouth_whistle", name: "Whistle O",      price: 3,  style: "whistle", preview: "∘" },
      { id: "mouth_mustache",name: "Gentle Stache",  price: 8,  style: "mustache",preview: "🥸" },
      { id: "mouth_cyber",   name: "Cyber Grin",     price: 15, style: "cyber",   preview: "🤖" }
    ],
    shirt: [
      { id: "shirt_classic", name: "Noob Blue",      price: 0,  torso: "#0d69ac", sleeve: "#f5cd30", preview: "👕" },
      { id: "shirt_hoodie",  name: "Red Hoodie",     price: 4,  torso: "#dc2626", sleeve: "#dc2626", preview: "🧥" },
      { id: "shirt_varsity", name: "Mint Varsity",   price: 6,  torso: "#10b981", sleeve: "#ffffff", preview: "🎽" },
      { id: "shirt_mandarin",name: "Mandarin Silk",  price: 9,  torso: "#b91c1c", sleeve: "#facc15", preview: "🏮" },
      { id: "shirt_ninja",   name: "Shadow Gi",      price: 12, torso: "#1e293b", sleeve: "#0f172a", preview: "🥋" },
      { id: "shirt_wizard",  name: "Mystic Robe",    price: 16, torso: "#4f46e5", sleeve: "#818cf8", preview: "🔮" },
      { id: "shirt_astro",   name: "Space Suit",     price: 20, torso: "#f8fafc", sleeve: "#cbd5e1", preview: "🧑‍🚀" },
      { id: "shirt_cyber",   name: "Cyber Gold",     price: 28, torso: "#f59e0b", sleeve: "#1e293b", preview: "🤖" },
      // +3 NEW SHIRTS
      { id: "shirt_campus",  name: "Campus Hoodie",  price: 7,  torso: "#2563eb", sleeve: "#facc15", preview: "🏫" },
      { id: "shirt_cape",    name: "Royal Cape",     price: 18, torso: "#7e22ce", sleeve: "#facc15", preview: "🦸" },
      { id: "shirt_magma",   name: "Magma Armor",    price: 24, torso: "#991b1b", sleeve: "#f97316", preview: "🌋" }
    ],
    shoes: [
      { id: "shoes_classic", name: "Classic Green",  price: 0,  pants: "#a4bd47", shoe: "#a4bd47", preview: "🟩" },
      { id: "shoes_jeans",   name: "Blue Jeans",     price: 3,  pants: "#2563eb", shoe: "#ffffff", preview: "👖" },
      { id: "shoes_kicks",   name: "Red Sneakers",   price: 5,  pants: "#1e293b", shoe: "#ef4444", preview: "👟" },
      { id: "shoes_skater",  name: "Skater Vans",    price: 8,  pants: "#334155", shoe: "#38bdf8", preview: "🛹" },
      { id: "shoes_ninja",   name: "Ninja Tabi",     price: 11, pants: "#0f172a", shoe: "#dc2626", preview: "🥷" },
      { id: "shoes_gold",    name: "Gold Boots",     price: 16, pants: "#334155", shoe: "#facc15", preview: "👢" },
      { id: "shoes_cyber",   name: "Neon Treads",    price: 22, pants: "#0f172a", shoe: "#22d3ee", preview: "⚡" },
      // +3 NEW SHOES
      { id: "shoes_galaxy",  name: "Galaxy Runners", price: 14, pants: "#1e1b4b", shoe: "#c084fc", preview: "🌌" },
      { id: "shoes_rocket",  name: "Rocket Boots",   price: 20, pants: "#334155", shoe: "#f97316", preview: "🚀" },
      { id: "shoes_slippers",name: "Cozy Slippers",  price: 4,  pants: "#475569", shoe: "#fbbf24", preview: "🥿" }
    ],
    pet: [
      { id: "pet_none",    name: "No Pet",         price: 0,  preview: "🚫" },
      { id: "pet_dog",     name: "Blocky Pup",     price: 12, preview: "🐶" },
      { id: "pet_cat",     name: "Cyber Kitty",    price: 18, preview: "🐱" },
      { id: "pet_panda",   name: "Panda Cub",      price: 25, preview: "🐼" },
      { id: "pet_dino",    name: "Baby T-Rex",     price: 35, preview: "🦖" },
      { id: "pet_dragon",  name: "Mini Dragon",    price: 55, preview: "🐉" },
      // +3 NEW PETS
      { id: "pet_fox",     name: "Fox Cub",        price: 16, preview: "🦊" },
      { id: "pet_unicorn", name: "Uni-Puff",       price: 30, preview: "🦄" },
      { id: "pet_bot",     name: "Robo-Bot",       price: 42, preview: "🤖" }
    ],
    mount: [
      { id: "mount_none",    name: "Walk (Default)", price: 0,   speed: 0.16, preview: "🚶" },
      { id: "mount_skate",   name: "Pro Skateboard", price: 15,  speed: 0.20, preview: "🛹" },
      { id: "mount_horse",   name: "Gallop Horse",   price: 28,  speed: 0.23, preview: "🐴" },
      { id: "mount_hover",   name: "Cyber Hover",    price: 45,  speed: 0.27, preview: "⚡" },
      { id: "mount_dragon",  name: "Fire Dragon",    price: 75,  speed: 0.30, preview: "🔥" },
      { id: "mount_ufo",     name: "UFO Saucer",     price: 100, speed: 0.33, preview: "🛸" },
      // +2 NEW MOUNTS
      { id: "mount_phoenix", name: "Crystal Phoenix",price: 88,  speed: 0.31, preview: "🦅" },
      { id: "mount_jetbike", name: "Neon Jetbike",   price: 62,  speed: 0.29, preview: "🏍️" }
    ]
  },

  // === 125 WEAPONS (5 CLASSIC + 20 EACH: BOW, STAFF, BLADE, GREATSWORD, CHAKRAMS, GUN) ===
  WEAPON_CATALOG: (() => {
    const base = [
      { id: "wpn_wood",    type: "blade",      name: "Wooden Training Sword",   price: 0,  dmg: 35,  range: 3.7, cd: 14, color: 0xa16207, glow: 0x000000, ranged: false },
      { id: "wpn_iron",    type: "blade",      name: "Knight's Iron Broadsword",price: 10, dmg: 52,  range: 4.1, cd: 13, color: 0xcbd5e1, glow: 0x38bdf8, ranged: false },
      { id: "wpn_emerald", type: "blade",      name: "Emerald Venom Blade",     price: 25, dmg: 70,  range: 4.4, cd: 12, color: 0x22c55e, glow: 0x4ade80, ranged: false },
      { id: "wpn_crimson", type: "blade",      name: "Inferno Flame Saber",     price: 45, dmg: 95,  range: 4.8, cd: 11, color: 0xef4444, glow: 0xf97316, ranged: false },
      { id: "wpn_void",    type: "greatsword", name: "Void Emperor Greatsword", price: 80, dmg: 135, range: 5.4, cd: 10, color: 0xa855f7, glow: 0xfacc15, ranged: false }
    ];

    const tiers = [
      { pre: "Apprentice",   c: 0x94a3b8, g: 0x000000 },
      { pre: "Bronze",       c: 0xb45309, g: 0x000000 },
      { pre: "Iron",         c: 0xcbd5e1, g: 0x38bdf8 },
      { pre: "Steel",        c: 0x64748b, g: 0x38bdf8 },
      { pre: "Silver",       c: 0xf1f5f9, g: 0x7dd3fc },
      { pre: "Jade",         c: 0x10b981, g: 0x34d399 },
      { pre: "Crimson",      c: 0xdc2626, g: 0xf87171 },
      { pre: "Cobalt",       c: 0x2563eb, g: 0x60a5fa },
      { pre: "Golden",       c: 0xfacc15, g: 0xfef08a },
      { pre: "Amethyst",     c: 0x9333ea, g: 0xc084fc },
      { pre: "Frostbite",    c: 0x06b6d4, g: 0x67e8f9 },
      { pre: "Magma",        c: 0xea580c, g: 0xfb923c },
      { pre: "Venom",        c: 0x65a30d, g: 0xa3e635 },
      { pre: "Storm",        c: 0x0284c7, g: 0x38bdf8 },
      { pre: "Solar",        c: 0xf59e0b, g: 0xfde047 },
      { pre: "Lunar",        c: 0x818cf8, g: 0xc7d2fe },
      { pre: "Obsidian",     c: 0x1e293b, g: 0xa855f7 },
      { pre: "Dragonbone",   c: 0xe11d48, g: 0xfda4af },
      { pre: "Celestial",    c: 0x22d3ee, g: 0xfacc15 },
      { pre: "Godslayer",    c: 0xf43f5e, g: 0xfacc15 }
    ];

    const archetypes = [
      { type: "bow",        label: "Bow",        baseDmg: 32, dmgStep: 7,  range: 16.0, cd: 15, ranged: true,  proj: "arrow" },
      { type: "staff",      label: "Staff",      baseDmg: 38, dmgStep: 8,  range: 15.0, cd: 16, ranged: true,  proj: "orb"   },
      { type: "blade",      label: "Blade",      baseDmg: 36, dmgStep: 7,  range: 4.3,  cd: 10, ranged: false, proj: null    },
      { type: "greatsword", label: "Greatsword", baseDmg: 48, dmgStep: 10, range: 5.6,  cd: 15, ranged: false, proj: null    },
      { type: "chakrams",   label: "Chakrams",   baseDmg: 34, dmgStep: 7,  range: 13.5, cd: 11, ranged: true,  proj: "disc"  },
      { type: "gun",        label: "Gun",        baseDmg: 30, dmgStep: 7,  range: 18.0, cd: 9,  ranged: true,  proj: "bullet"}
    ];

    archetypes.forEach(arc => {
      tiers.forEach((t, idx) => {
        const tierNum = idx + 1;
        base.push({
          id: `wpn_${arc.type}_${tierNum}`,
          type: arc.type,
          name: `${t.pre} ${arc.label}`,
          price: tierNum * 5,
          dmg: arc.baseDmg + idx * arc.dmgStep,
          range: arc.range + (arc.ranged ? idx * 0.25 : idx * 0.05),
          cd: Math.max(6, arc.cd - Math.floor(idx / 5)),
          color: t.c,
          glow: t.g,
          ranged: arc.ranged,
          proj: arc.proj,
          tier: tierNum
        });
      });
    });

    return base;
  })(),

  getEquippedWeapon(user) {
    const loadout = this.getAvatarLoadout(user);
    const wId = loadout.weapon || "wpn_wood";
    return this.WEAPON_CATALOG.find(w => w.id === wId) || this.WEAPON_CATALOG[0];
  },

  build3DWeapon(user, rightArm, leftArm = null) {
    const wpn = this.getEquippedWeapon(user);
    const oldR = rightArm.getObjectByName("equippedWeaponMesh");
    if (oldR) rightArm.remove(oldR);
    if (leftArm) {
      const oldL = leftArm.getObjectByName("equippedWeaponMeshLeft");
      if (oldL) leftArm.remove(oldL);
    }

    const matMain = new THREE.MeshStandardMaterial({
      color: wpn.color,
      emissive: wpn.glow,
      emissiveIntensity: wpn.glow ? 0.35 : 0
    });
    const matDark = new THREE.MeshLambertMaterial({ color: 0x27272a });
    const matGold = new THREE.MeshLambertMaterial({ color: 0xfacc15 });

    const wGroup = new THREE.Group();
    wGroup.name = "equippedWeaponMesh";
    wGroup.position.set(0, -0.78, 0.25);

    if (wpn.type === "bow") {
      wGroup.position.set(0, -0.75, 0.35);
      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.45, 0.12), matDark);
      const limbTop = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.75, 0.1), matMain);
      limbTop.position.set(0, 0.52, -0.15); limbTop.rotation.x = -0.38;
      const limbBot = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.75, 0.1), matMain);
      limbBot.position.set(0, -0.52, -0.15); limbBot.rotation.x = 0.38;
      const string = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.65, 0.02), new THREE.MeshBasicMaterial({ color: 0xf8fafc }));
      string.position.set(0, 0, -0.28);
      wGroup.add(grip, limbTop, limbBot, string);
    }
    else if (wpn.type === "staff") {
      wGroup.rotation.x = Math.PI / 2.2;
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.3, 8), matDark);
      shaft.position.y = 0.45;
      const crown = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.04, 8, 16), matGold);
      crown.position.y = 1.62;
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.16), matMain);
      orb.position.y = 1.62;
      wGroup.add(shaft, crown, orb);
    }
    else if (wpn.type === "greatsword") {
      wGroup.rotation.x = Math.PI / 2;
      const hilt = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.48, 0.16), matDark);
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.14, 0.24), matGold);
      guard.position.y = 0.28;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.15, 0.08), matMain);
      blade.position.y = 1.4;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.35, 4), matMain);
      tip.position.y = 2.62; tip.rotation.y = Math.PI / 4;
      wGroup.add(hilt, guard, blade, tip);
    }
    else if (wpn.type === "chakrams") {
      const makeRing = () => {
        const g = new THREE.Group();
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.055, 8, 20), matMain);
        const grip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.34, 0.08), matDark);
        g.add(ring, grip);
        return g;
      };
      const rightChakram = makeRing();
      rightChakram.rotation.y = Math.PI / 2;
      wGroup.add(rightChakram);

      if (leftArm) {
        const lGroup = new THREE.Group();
        lGroup.name = "equippedWeaponMeshLeft";
        lGroup.position.set(0, -0.78, 0.25);
        const leftChakram = makeRing();
        leftChakram.rotation.y = Math.PI / 2;
        lGroup.add(leftChakram);
        leftArm.add(lGroup);
      }
    }
    else if (wpn.type === "gun") {
      wGroup.position.set(0, -0.72, 0.32);
      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.18), matDark);
      grip.rotation.x = 0.25;
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.68), matMain);
      body.position.set(0, 0.16, 0.24);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.35, 8), matDark);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0, 0.18, 0.68);
      const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), matMain);
      muzzle.position.set(0, 0.18, 0.86);
      wGroup.add(grip, body, barrel, muzzle);
    }
    else {
      // Blade (default & 20 new blades)
      wGroup.rotation.x = Math.PI / 2;
      const hilt = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.35, 0.13), matDark);
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.1, 0.18), matGold);
      guard.position.y = 0.2;
      const bladeLen = 1.45 + ((wpn.tier || 1) * 0.015);
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.15, bladeLen, 0.05), matMain);
      blade.position.y = 0.25 + bladeLen / 2;
      wGroup.add(hilt, guard, blade);
    }

    rightArm.add(wGroup);
  },

  getAvatarLoadout(user) {
    const defaults = {
      hair: "hair_none",
      eyes: "eyes_classic",
      mouth: "mouth_smile",
      shirt: "shirt_classic",
      shoes: "shoes_classic",
      pet: "pet_none",
      mount: "mount_none",
      weapon: "wpn_wood"
    };
    if (!user || !user.avatar) return defaults;
    if (typeof user.avatar === "object") return { ...defaults, ...user.avatar };
    if (typeof user.avatar === "string" && user.avatar.startsWith("{")) {
      try { return { ...defaults, ...JSON.parse(user.avatar) }; } catch (e) {}
    }
    if (user.avatar === "ninja_red") return { ...defaults, hair: "hair_ninja", shirt: "shirt_ninja", shoes: "shoes_kicks" };
    if (user.avatar === "cyber_gold") return { ...defaults, eyes: "eyes_cyber", shirt: "shirt_cyber", shoes: "shoes_gold" };
    return defaults;
  },

  createFaceTexture(eyesId, mouthId) {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#f5cd30";
    ctx.fillRect(0, 0, 128, 128);

    // === EYES ===
    ctx.fillStyle = "#111827";
    ctx.strokeStyle = "#111827";
    ctx.lineWidth = 5;

    if (eyesId === "eyes_happy") {
      ctx.beginPath(); ctx.arc(42, 52, 10, Math.PI, 0); ctx.stroke();
      ctx.beginPath(); ctx.arc(86, 52, 10, Math.PI, 0); ctx.stroke();
    } else if (eyesId === "eyes_wink") {
      ctx.beginPath(); ctx.arc(42, 48, 7, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(86, 52, 10, Math.PI, 0); ctx.stroke();
    } else if (eyesId === "eyes_shades") {
      ctx.fillStyle = "#090d16";
      ctx.fillRect(20, 38, 38, 22);
      ctx.fillRect(70, 38, 38, 22);
      ctx.fillRect(58, 43, 12, 6);
      ctx.fillStyle = "rgba(255,255,255,0.4)";
      ctx.fillRect(26, 42, 10, 4);
      ctx.fillRect(76, 42, 10, 4);
    } else if (eyesId === "eyes_heart") {
      ctx.fillStyle = "#ef4444";
      ctx.font = "bold 26px sans-serif";
      ctx.fillText("♥", 30, 58);
      ctx.fillText("♥", 76, 58);
    } else if (eyesId === "eyes_star") {
      ctx.fillStyle = "#f59e0b";
      ctx.font = "bold 26px sans-serif";
      ctx.fillText("★", 28, 58);
      ctx.fillText("★", 74, 58);
    } else if (eyesId === "eyes_laser") {
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(22, 41, 34, 14);
      ctx.fillRect(72, 41, 34, 14);
      ctx.fillStyle = "#fef08a";
      ctx.fillRect(28, 45, 22, 6);
      ctx.fillRect(78, 45, 22, 6);
    } else if (eyesId === "eyes_cyber") {
      ctx.fillStyle = "#06b6d4";
      ctx.fillRect(18, 40, 92, 18);
      ctx.fillStyle = "#cffafe";
      ctx.fillRect(24, 44, 80, 5);
    } else if (eyesId === "eyes_shock") {
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(42, 48, 11, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(86, 48, 11, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(42, 48, 3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(86, 48, 3, 0, Math.PI * 2); ctx.fill();
    } else if (eyesId === "eyes_dizzy") {
      ctx.lineWidth = 4;
      [[42, 48], [86, 48]].forEach(([ex, ey]) => {
        ctx.beginPath();
        ctx.moveTo(ex - 8, ey - 8); ctx.lineTo(ex + 8, ey + 8);
        ctx.moveTo(ex + 8, ey - 8); ctx.lineTo(ex - 8, ey + 8);
        ctx.stroke();
      });
    } else if (eyesId === "eyes_galaxy") {
      ctx.fillStyle = "#7e22ce";
      ctx.beginPath(); ctx.arc(42, 48, 10, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(86, 48, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f0abfc";
      ctx.fillRect(39, 45, 5, 5);
      ctx.fillRect(83, 45, 5, 5);
    } else {
      ctx.beginPath(); ctx.arc(42, 48, 7, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(86, 48, 7, 0, Math.PI * 2); ctx.fill();
    }

    // === MOUTH ===
    ctx.strokeStyle = "#111827";
    ctx.lineWidth = 5;
    if (mouthId === "mouth_grin") {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(64, 76, 20, 0, Math.PI); ctx.fill(); ctx.stroke();
    } else if (mouthId === "mouth_tongue") {
      ctx.beginPath(); ctx.arc(64, 74, 18, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
      ctx.fillStyle = "#fb7185";
      ctx.beginPath(); ctx.arc(68, 89, 9, 0, Math.PI); ctx.fill(); ctx.stroke();
    } else if (mouthId === "mouth_cat") {
      ctx.beginPath(); ctx.arc(54, 80, 9, 0, Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.arc(74, 80, 9, 0, Math.PI); ctx.stroke();
    } else if (mouthId === "mouth_smirk") {
      ctx.beginPath(); ctx.moveTo(46, 84); ctx.quadraticCurveTo(68, 88, 86, 74); ctx.stroke();
    } else if (mouthId === "mouth_fangs") {
      ctx.beginPath(); ctx.moveTo(42, 82); ctx.lineTo(86, 82); ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.moveTo(48, 82); ctx.lineTo(53, 95); ctx.lineTo(58, 82); ctx.fill();
      ctx.beginPath(); ctx.moveTo(70, 82); ctx.lineTo(75, 95); ctx.lineTo(80, 82); ctx.fill();
    } else if (mouthId === "mouth_bubble") {
      ctx.fillStyle = "#f472b6";
      ctx.beginPath(); ctx.arc(74, 86, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.beginPath(); ctx.arc(69, 81, 4, 0, Math.PI * 2); ctx.fill();
    } else if (mouthId === "mouth_fire") {
      ctx.fillStyle = "#f97316";
      ctx.beginPath(); ctx.moveTo(48, 80); ctx.lineTo(80, 80); ctx.lineTo(64, 108); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#facc15";
      ctx.beginPath(); ctx.moveTo(55, 80); ctx.lineTo(73, 80); ctx.lineTo(64, 98); ctx.closePath(); ctx.fill();
    } else if (mouthId === "mouth_whistle") {
      ctx.beginPath(); ctx.arc(72, 84, 7, 0, Math.PI * 2); ctx.stroke();
    } else if (mouthId === "mouth_mustache") {
      ctx.fillStyle = "#3f2305";
      ctx.beginPath(); ctx.ellipse(54, 82, 12, 6, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(74, 82, 12, 6, 0.2, 0, Math.PI * 2); ctx.fill();
    } else if (mouthId === "mouth_cyber") {
      ctx.fillStyle = "#22d3ee";
      ctx.fillRect(42, 78, 44, 10);
    } else {
      ctx.beginPath();
      ctx.arc(64, 74, 18, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  },

  build3DAvatar(user, targetGroup) {
    while (targetGroup.children.length > 0) targetGroup.remove(targetGroup.children[0]);

    const loadout = this.getAvatarLoadout(user);
    const hairItem  = this.AVATAR_CATALOG.hair.find(i => i.id === loadout.hair)   || this.AVATAR_CATALOG.hair[0];
    const shirtItem = this.AVATAR_CATALOG.shirt.find(i => i.id === loadout.shirt) || this.AVATAR_CATALOG.shirt[0];
    const shoesItem = this.AVATAR_CATALOG.shoes.find(i => i.id === loadout.shoes) || this.AVATAR_CATALOG.shoes[0];

    const skinMat   = new THREE.MeshLambertMaterial({ color: 0xf5cd30 });
    const torsoMat  = new THREE.MeshLambertMaterial({ color: shirtItem.torso });
    const sleeveMat = new THREE.MeshLambertMaterial({ color: shirtItem.sleeve });
    const pantsMat  = new THREE.MeshLambertMaterial({ color: shoesItem.pants });
    const shoeMat   = new THREE.MeshLambertMaterial({ color: shoesItem.shoe });

    const leftLeg = new THREE.Group();
    leftLeg.position.set(-0.25, 0.9, 0);
    const lPant = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.65, 0.45), pantsMat);
    lPant.position.y = -0.32;
    const lShoe = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.26, 0.56), shoeMat);
    lShoe.position.set(0, -0.77, 0.05);
    leftLeg.add(lPant, lShoe);

    const rightLeg = new THREE.Group();
    rightLeg.position.set(0.25, 0.9, 0);
    const rPant = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.65, 0.45), pantsMat);
    rPant.position.y = -0.32;
    const rShoe = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.26, 0.56), shoeMat);
    rShoe.position.set(0, -0.77, 0.05);
    rightLeg.add(rPant, rShoe);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.0, 0.5), torsoMat);
    torso.position.y = 1.4;

    const leftArm = new THREE.Group();
    leftArm.position.set(-0.75, 1.85, 0);
    const lSleeve = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.55, 0.4), sleeveMat);
    lSleeve.position.y = -0.27;
    const lHand = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.4, 0.38), skinMat);
    lHand.position.y = -0.72;
    leftArm.add(lSleeve, lHand);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.75, 1.85, 0);
    const rSleeve = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.55, 0.4), sleeveMat);
    rSleeve.position.y = -0.27;
    const rHand = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.4, 0.38), skinMat);
    rHand.position.y = -0.72;
    rightArm.add(rSleeve, rHand);

    const faceTex = this.createFaceTexture(loadout.eyes, loadout.mouth);
    const headMats = [
      skinMat, skinMat, skinMat, skinMat,
      new THREE.MeshBasicMaterial({ map: faceTex }),
      skinMat
    ];
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.72, 0.76), headMats);
    head.position.y = 2.32;

    // Hair / Hat Geometry (12 Styles)
    const hairMat = new THREE.MeshLambertMaterial({ color: hairItem.color });
    if (hairItem.style === "spiky") {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.22, 0.82), hairMat);
      base.position.y = 2.72;
      const spike1 = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.4, 4), hairMat);
      spike1.position.set(-0.18, 2.95, 0);
      const spike2 = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.45, 4), hairMat);
      spike2.position.set(0.18, 2.98, 0.05);
      targetGroup.add(base, spike1, spike2);
    } else if (hairItem.style === "bob") {
      const top = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.24, 0.84), hairMat);
      top.position.y = 2.72;
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.65, 0.22), hairMat);
      back.position.set(0, 2.38, -0.34);
      targetGroup.add(top, back);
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
    this.build3DWeapon(user, rightArm, leftArm);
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

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      return await res.json();
    } catch (e) {
      console.warn("saveProgress failed:", e);
      return { status: "error", message: String(e) };
    }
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
  },

  drawRobloxAvatar(ctx, x, y, name, avatarSkin = "default_noob", frame = 0) {
    const skins = {
      default_noob: { head: "#F5CD30", torso: "#0D69AC", legs: "#A4BD47" },
      ninja_red:    { head: "#222222", torso: "#C4281C", legs: "#1B2A35" },
      cyber_gold:   { head: "#FFD700", torso: "#2C3E50", legs: "#E67E22" }
    };
    const colors = skins[avatarSkin] || skins.default_noob;
    const bounce = Math.sin(frame * 0.2) * 2;

    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.beginPath();
    ctx.ellipse(x, y + 22, 16, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = colors.legs;
    ctx.fillRect(x - 11, y + 4, 10, 16);
    ctx.fillRect(x + 1, y + 4, 10, 16);

    ctx.fillStyle = colors.torso;
    ctx.fillRect(x - 13, y - 16 + bounce, 26, 20);

    ctx.fillStyle = colors.head;
    ctx.fillRect(x - 20, y - 15 + bounce, 6, 18);
    ctx.fillRect(x + 14, y - 15 + bounce, 6, 18);

    ctx.fillStyle = colors.head;
    ctx.fillRect(x - 11, y - 36 + bounce, 22, 19);

    ctx.fillStyle = "#111";
    ctx.fillRect(x - 6, y - 30 + bounce, 3, 4);
    ctx.fillRect(x + 3, y - 30 + bounce, 3, 4);
    ctx.beginPath();
    ctx.arc(x, y - 24 + bounce, 5, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#111";
    ctx.stroke();

    ctx.font = "bold 12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(0,0,0,0.6)";
    const textW = ctx.measureText(name).width + 10;
    ctx.fillRect(x - textW / 2, y - 56 + bounce, textW, 16);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(name, x, y - 44 + bounce);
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

  // Build Pet Follower in Scene (9 Pets)
  const isLocal = !!(window.avatarGroup && window.avatarGroup === avatarGroup);
  let petObj = null;
  if (isLocal && window._activePetMesh) {
    scene.remove(window._activePetMesh);
    window._activePetMesh = null;
  }

  if (petId !== "pet_none") {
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
    const stage = typeof SchoolBlox.getPetStage === "function" ? SchoolBlox.getPetStage(user, petId) : 1;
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

  const pet = (mountState && mountState.petObj) || null;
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

  let camTouchId = null;
  const findCamTouch = list => {
    for (const t of list) if (t.identifier === camTouchId) return t;
    return null;
  };

  domElement.addEventListener("touchstart", e => {
    if (camTouchId !== null) return;
    const t = e.changedTouches[0];
    camTouchId = t.identifier;
    state.dragging = true;
    state.lastX = t.clientX;
    state.lastY = t.clientY;
  }, { passive: true });

  domElement.addEventListener("touchmove", e => {
    if (camTouchId === null) return;
    const t = findCamTouch(e.changedTouches);
    if (!t) return;
    const dx = t.clientX - state.lastX;
    const dy = t.clientY - state.lastY;
    state.lastX = t.clientX;
    state.lastY = t.clientY;

    state.yaw -= dx * 0.008;
    state.pitch = Math.max(0.12, Math.min(1.25, state.pitch + dy * 0.007));
  }, { passive: true });

  ["touchend", "touchcancel"].forEach(ev =>
    domElement.addEventListener(ev, e => {
      if (findCamTouch(e.changedTouches)) {
        camTouchId = null;
        state.dragging = false;
      }
    })
  );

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

// ==========================================
// FRAME GATE: game logic is frame-based, so cap it at ~60 ticks/sec
// ==========================================
SchoolBlox.createFrameGate = function (stepMs) {
  stepMs = stepMs || 15.5;
  let acc = 0;
  let last = performance.now();
  return function () {
    const now = performance.now();
    acc += Math.min(now - last, 100);
    last = now;
    if (acc < stepMs) return false;
    acc -= stepMs;
    if (acc > stepMs) acc = 0;
    return true;
  };
};
