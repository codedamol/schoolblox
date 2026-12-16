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

  // ------------------------------------------------------------------
  // WEAPON CATALOG  -  to add a sword, add ONE row here (nothing else).
  //   Gameplay : dmg, range, cd (swing cooldown in frames, 60 = 1 sec), price (Stars)
  //   Look     : shape, len, w, guard, pommel, color, glow, hilt, trim, gem, fuller
  //   shape    : plain | straight | broad | serrated | curved | wavy | crystal | leaf
  //              | bolt | twin | pencil | ruler | shard
  //   guard    : cross | bar | disc | wing | horns | crescent | basket | none
  //   pommel   : none | ball | spike | ring | eraser | gem
  //   extras   : tip (tip length), teeth (1|2 sides), curve (radians), spikes, shards
  // Rows are listed from cheapest to most expensive (the Armory shows them in this order).
  // ------------------------------------------------------------------
  WEAPON_CATALOG: [
    { id: "wpn_wood",      name: "Wooden Training Sword",    price: 0,   dmg: 35,  range: 3.7, cd: 14, color: 0xa16207, glow: 0x000000, shape: "plain", len: 1.4,  w: 0.16,
      blurb: "Standard issue. Free for every student." },
    { id: "wpn_pencil",    name: "Giant Pencil Sword",       price: 5,   dmg: 35,  range: 3.7, cd: 11, color: 0xfacc15, glow: 0x000000, shape: "pencil", len: 1.5, w: 0.2, guard: "none", pommel: "eraser", hilt: 0xfacc15, trim: 0x9ca3af,
      blurb: "Sharpened for exams. Cheap, cheerful and surprisingly pointy." },
    { id: "wpn_ruler",     name: "Steel Ruler Saber",        price: 8,   dmg: 30,  range: 3.5, cd: 8,  color: 0xd1d5db, glow: 0x000000, shape: "ruler", len: 1.45, w: 0.26, guard: "cross", pommel: "ring", hilt: 0x374151, trim: 0x9ca3af,
      blurb: "Short reach, very quick. Measure twice, slash once." },
    { id: "wpn_iron",      name: "Knight's Iron Broadsword", price: 10,  dmg: 52,  range: 4.1, cd: 13, color: 0xcbd5e1, glow: 0x38bdf8, shape: "plain", len: 1.4,  w: 0.16,
      blurb: "A solid broadsword: more reach and a faster swing." },
    { id: "wpn_bone",      name: "Fossil Bone Cleaver",      price: 12,  dmg: 66,  range: 3.9, cd: 16, color: 0xf5f1e0, glow: 0x000000, shape: "serrated", teeth: 1, len: 1.5, w: 0.27, guard: "horns", pommel: "ball", hilt: 0xd6d3c4, trim: 0xe7e5d3,
      blurb: "Heavy and slow. Dug out of the science lab's back room." },
    { id: "wpn_rapier",    name: "Silver Rapier",            price: 15,  dmg: 40,  range: 4.6, cd: 9,  color: 0xe5e7eb, glow: 0x93c5fd, shape: "straight", len: 2.0, w: 0.07, tip: 0.45, guard: "basket", pommel: "ball", hilt: 0x1f2937, trim: 0xfacc15,
      blurb: "Thin, long and quick. Hit them before they reach you." },
    { id: "wpn_gladius",   name: "Bronze Gladius",           price: 18,  dmg: 60,  range: 3.8, cd: 12, color: 0xcd7f32, glow: 0x000000, shape: "straight", len: 1.15, w: 0.22, fuller: 0x7c4a15, guard: "bar", pommel: "ball", hilt: 0x7f1d1d, trim: 0xb45309,
      blurb: "A short Roman-style blade with dependable damage." },
    { id: "wpn_katana",    name: "Moonlit Katana",           price: 22,  dmg: 55,  range: 4.3, cd: 10, color: 0xe5e7eb, glow: 0x60a5fa, shape: "curved", curve: 0.38, len: 1.9, w: 0.1, guard: "disc", pommel: "none", hilt: 0x1e3a8a, trim: 0xfacc15,
      blurb: "A slim curved blade that cuts fast and far." },
    { id: "wpn_emerald",   name: "Emerald Venom Blade",      price: 25,  dmg: 70,  range: 4.4, cd: 12, color: 0x22c55e, glow: 0x4ade80, shape: "plain", len: 1.4,  w: 0.16,
      blurb: "Venom-green steel that hits hard and recovers fast." },
    { id: "wpn_scimitar",  name: "Desert Scimitar",          price: 28,  dmg: 76,  range: 4.2, cd: 12, color: 0xe2e8f0, glow: 0x000000, shape: "curved", curve: 0.9, len: 1.55, w: 0.2, guard: "crescent", pommel: "ball", hilt: 0x78350f, trim: 0xfbbf24,
      blurb: "A sweeping curved blade with strong, steady hits." },
    { id: "wpn_saw",       name: "Sawfish Blade",            price: 32,  dmg: 100, range: 4.0, cd: 15, color: 0x94a3b8, glow: 0x000000, shape: "serrated", teeth: 2, len: 1.6, w: 0.3, guard: "bar", pommel: "spike", hilt: 0x1f2937, trim: 0x64748b,
      blurb: "Jagged teeth on both edges. Slow swing, heavy bite." },
    { id: "wpn_ice",       name: "Frostbite Shard",          price: 38,  dmg: 77,  range: 4.5, cd: 10, color: 0x7dd3fc, glow: 0xe0f2fe, shape: "crystal", shards: 3, len: 1.7, w: 0.26, guard: "wing", pommel: "gem", gem: 0x38bdf8, hilt: 0x0c4a6e, trim: 0xbae6fd,
      blurb: "A crystal of living ice. Quick, cold and sharp." },
    { id: "wpn_leaf",      name: "Elven Leafblade",          price: 42,  dmg: 66,  range: 4.6, cd: 8,  color: 0x86efac, glow: 0x22c55e, shape: "leaf", len: 1.6, w: 0.28, guard: "wing", pommel: "gem", gem: 0xa3e635, hilt: 0x713f12, trim: 0x4d7c0f,
      blurb: "Light as a leaf and very fast." },
    { id: "wpn_crimson",   name: "Inferno Flame Saber",      price: 45,  dmg: 95,  range: 4.8, cd: 11, color: 0xef4444, glow: 0xf97316, shape: "plain", len: 1.65, w: 0.16,
      blurb: "A flame saber with serious reach and heavy damage." },
    { id: "wpn_claymore",  name: "Knight's Claymore",        price: 50,  dmg: 112, range: 5.0, cd: 12, color: 0xcbd5e1, glow: 0x000000, shape: "broad", fuller: 0x64748b, len: 1.95, w: 0.3, guard: "bar", pommel: "ball", hilt: 0x44403c, trim: 0xfacc15,
      blurb: "A great two-handed sword with real weight behind it." },
    { id: "wpn_bolt",      name: "Thunderbolt Saber",        price: 55,  dmg: 90,  range: 4.8, cd: 9,  color: 0xfef08a, glow: 0x38bdf8, shape: "bolt", len: 1.8, w: 0.14, guard: "horns", pommel: "spike", hilt: 0x1e293b, trim: 0xfacc15,
      blurb: "Crackling lightning in blade form. Fast and long." },
    { id: "wpn_flamberge", name: "Flamberge of Embers",      price: 60,  dmg: 118, range: 5.0, cd: 11, color: 0xfb923c, glow: 0xf97316, shape: "wavy", len: 1.85, w: 0.2, guard: "horns", pommel: "gem", gem: 0xef4444, hilt: 0x450a0a, trim: 0xdc2626,
      blurb: "A wavy blade that burns hot and hits hard." },
    { id: "wpn_twin",      name: "Twin Fang Blade",          price: 65,  dmg: 91,  range: 4.2, cd: 8,  color: 0xe2e8f0, glow: 0xa78bfa, shape: "twin", len: 1.6, w: 0.08, guard: "bar", pommel: "ring", hilt: 0x312e81, trim: 0xa78bfa,
      blurb: "Two blades in one swing. Very quick strikes." },
    { id: "wpn_odachi",    name: "Shogun Odachi",            price: 70,  dmg: 130, range: 5.6, cd: 11, color: 0xf1f5f9, glow: 0xfda4af, shape: "curved", curve: 0.3, len: 2.3, w: 0.13, guard: "disc", pommel: "none", hilt: 0x7f1d1d, trim: 0xfacc15,
      blurb: "A giant curved sword with huge reach." },
    { id: "wpn_obsidian",  name: "Obsidian Reaper",          price: 75,  dmg: 112, range: 4.9, cd: 9,  color: 0x2a1b45, glow: 0xe11d48, shape: "shard", len: 1.7, w: 0.26, guard: "horns", pommel: "gem", gem: 0xe11d48, hilt: 0x0f0a1a, trim: 0x4c1d95,
      blurb: "Shattered volcanic glass that still cuts like new." },
    { id: "wpn_void",      name: "Void Emperor Greatsword",  price: 80,  dmg: 135, range: 5.4, cd: 10, color: 0xa855f7, glow: 0xfacc15, shape: "plain", len: 1.85, w: 0.16,
      blurb: "Void-forged steel with the longest reach below the legendary tier." },
    { id: "wpn_solar",     name: "Solar Sunblade",           price: 100, dmg: 150, range: 5.5, cd: 10, color: 0xfef3c7, glow: 0xfacc15, shape: "broad", fuller: 0xfbbf24, len: 1.9, w: 0.24, guard: "disc", pommel: "gem", gem: 0xf97316, hilt: 0x78350f, trim: 0xf59e0b,
      blurb: "Legendary. A blade forged from sunlight." },
    { id: "wpn_galaxy",    name: "Galaxy Splitter",          price: 125, dmg: 165, range: 5.7, cd: 10, color: 0x6366f1, glow: 0xc084fc, shape: "crystal", shards: 4, len: 2.0, w: 0.3, guard: "crescent", pommel: "gem", gem: 0x38bdf8, hilt: 0x1e1b4b, trim: 0xc4b5fd,
      blurb: "Legendary. It cuts through the night sky itself." },
    { id: "wpn_dragon",    name: "Dragonfang Greatsword",    price: 150, dmg: 180, range: 5.9, cd: 9,  color: 0xb91c1c, glow: 0xf97316, shape: "curved", curve: 0.55, spikes: true, len: 1.95, w: 0.26, guard: "horns", pommel: "spike", hilt: 0x1c1917, trim: 0xfacc15,
      blurb: "Legendary. Carved from an ancient dragon's tooth." },
    { id: "wpn_eternity",  name: "Eternity Edge",            price: 200, dmg: 200, range: 6.1, cd: 8,  color: 0xf8fafc, glow: 0x67e8f9, shape: "broad", fuller: 0x22d3ee, len: 2.1, w: 0.22, guard: "wing", pommel: "gem", gem: 0x67e8f9, hilt: 0x0f172a, trim: 0xe2e8f0,
      blurb: "The ultimate blade. Very few students will ever own it." }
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

    this.buildSwordModel(wpn, wGroup);
    rightArm.add(wGroup);
  },

  // Builds one sword along the local +Y axis (hilt at y=0, blade starts at y=0.25).
  buildSwordModel(d, g) {
    const L = d.len || 1.4, W = d.w || 0.16, T = d.t || 0.06;
    const hiltC = d.hilt !== undefined ? d.hilt : 0x451a03;
    const trimC = d.trim !== undefined ? d.trim : 0xfacc15;
    const gemC = d.gem !== undefined ? d.gem : (d.glow || d.color);
    const bladeMat = new THREE.MeshStandardMaterial({ color: d.color, emissive: d.glow || 0, emissiveIntensity: d.glow ? 0.2 : 0 });
    const hiltMat = new THREE.MeshLambertMaterial({ color: hiltC });
    const trimMat = new THREE.MeshLambertMaterial({ color: trimC });
    const gemMat = new THREE.MeshStandardMaterial({ color: gemC, emissive: gemC, emissiveIntensity: 0.5 });
    const B = (a, b, c) => new THREE.BoxGeometry(a, b, c);
    const mesh = (geo, mat, x, y, z, parent) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x || 0, y || 0, z || 0);
      (parent || g).add(m);
      return m;
    };

    // ---- hilt + pommel ----
    mesh(B(0.14, 0.35, 0.14), hiltMat, 0, 0, 0);
    switch (d.pommel) {
      case "ball":   mesh(new THREE.SphereGeometry(0.11, 8, 6), trimMat, 0, -0.24, 0); break;
      case "spike":  { const m = mesh(new THREE.ConeGeometry(0.08, 0.24, 6), trimMat, 0, -0.3, 0); m.rotation.x = Math.PI; break; }
      case "ring":   mesh(new THREE.TorusGeometry(0.1, 0.03, 6, 12), trimMat, 0, -0.27, 0); break;
      case "eraser": mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.16, 8), new THREE.MeshLambertMaterial({ color: 0xf9a8d4 }), 0, -0.26, 0); break;
      case "gem":    mesh(new THREE.OctahedronGeometry(0.11), gemMat, 0, -0.27, 0); break;
    }

    // ---- guard ----
    const gy = 0.2, gd = d.guard === undefined ? "cross" : d.guard;
    if (gd === "cross") mesh(B(0.45, 0.1, 0.18), trimMat, 0, gy, 0);
    else if (gd === "bar") mesh(B(0.72, 0.08, 0.14), trimMat, 0, gy, 0);
    else if (gd === "disc") mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.05, 14), trimMat, 0, gy, 0);
    else if (gd === "wing") {
      mesh(B(0.12, 0.1, 0.14), trimMat, 0, gy, 0);
      [-1, 1].forEach(s => { const m = mesh(B(0.3, 0.07, 0.12), trimMat, s * 0.2, gy + 0.06, 0); m.rotation.z = s * 0.5; });
    } else if (gd === "horns") {
      mesh(B(0.14, 0.1, 0.16), trimMat, 0, gy, 0);
      [-1, 1].forEach(s => { const m = mesh(new THREE.ConeGeometry(0.06, 0.34, 5), trimMat, s * 0.2, gy + 0.1, 0); m.rotation.z = -s * 0.9; });
    } else if (gd === "crescent") {
      const m = mesh(new THREE.TorusGeometry(0.22, 0.04, 6, 14, Math.PI), trimMat, 0, gy + 0.12, 0);
      m.rotation.z = Math.PI;
      mesh(B(0.12, 0.1, 0.14), trimMat, 0, gy, 0);
    } else if (gd === "basket") {
      const m = mesh(new THREE.SphereGeometry(0.24, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshLambertMaterial({ color: trimC, wireframe: true }), 0, gy + 0.02, 0);
      m.rotation.x = Math.PI;
      mesh(B(0.5, 0.05, 0.07), trimMat, 0, gy + 0.02, 0);
    }

    // ---- blade ----
    const bl = new THREE.Group();
    bl.position.y = 0.25;
    g.add(bl);
    const bm = (geo, x, y, z, mat) => mesh(geo, mat || bladeMat, x, y, z, bl);
    const fullerMat = d.fuller !== undefined
      ? new THREE.MeshStandardMaterial({ color: d.fuller, emissive: d.glow || 0, emissiveIntensity: d.glow ? 0.2 : 0 })
      : null;
    // flat 4-sided pyramid used for blade tips (apex points +Y)
    const pyr = (w, t, h) => {
      const geo = new THREE.CylinderGeometry(0, w * 0.7071, h, 4);
      geo.rotateY(Math.PI / 4);
      const m = new THREE.Mesh(geo, bladeMat);
      m.scale.z = t / w;
      return m;
    };
    const tipLen = d.tip || W * 1.7;
    const shape = d.shape || "plain";

    if (shape === "plain") {
      bm(B(W, L, T), 0, L / 2, 0);

    } else if (shape === "straight" || shape === "broad" || shape === "serrated") {
      const th = Math.min(tipLen, L * 0.35), body = L - th;
      bm(B(W, body, T), 0, body / 2, 0);
      const tp = pyr(W, T, th); tp.position.y = body + th / 2; bl.add(tp);
      if (fullerMat && shape !== "serrated") bm(B(W * 0.22, body * 0.9, T + 0.02), 0, body * 0.5, 0, fullerMat);
      if (shape === "serrated") {
        const sides = d.teeth === 1 ? [1] : [1, -1];
        const n = Math.floor((body - 0.1) / 0.17);
        for (let i = 0; i < n; i++) {
          sides.forEach(s => {
            const tooth = bm(new THREE.ConeGeometry(0.06, 0.15, 4), s * (W / 2 + 0.02), 0.12 + i * 0.17, 0);
            tooth.rotation.z = -s * 1.2;
          });
        }
      }

    } else if (shape === "curved") {
      const N = 8, curve = d.curve || 0.5, th = Math.min(tipLen, L * 0.3), seg = (L - th) / N;
      let px = 0, py = 0;
      for (let i = 0; i < N; i++) {
        const a = (i + 0.5) * curve / N, dx = Math.sin(a), dy = Math.cos(a);
        const m = bm(B(W, seg * 1.1, T), px + dx * seg / 2, py + dy * seg / 2, 0);
        m.rotation.z = -a;
        if (d.spikes && i % 2 === 1) {
          const sp = bm(new THREE.ConeGeometry(0.05, 0.16, 4),
            px + dx * seg / 2 - Math.cos(a) * (W / 2 + 0.03), py + dy * seg / 2 + Math.sin(a) * (W / 2 + 0.03), 0);
          sp.rotation.z = Math.PI / 2 - a - 0.4;
        }
        px += dx * seg; py += dy * seg;
      }
      const tp = pyr(W, T, th);
      tp.rotation.z = -curve;
      tp.position.set(px + Math.sin(curve) * th / 2, py + Math.cos(curve) * th / 2, 0);
      bl.add(tp);

    } else if (shape === "wavy") {
      const th = Math.min(tipLen, L * 0.3), body = L - th, N = 9, seg = body / N;
      let lx = 0;
      for (let i = 0; i < N; i++) { lx = Math.sin(i * 1.4) * 0.06; bm(B(W, seg * 1.12, T), lx, seg * (i + 0.5), 0); }
      const tp = pyr(W, T, th); tp.position.set(lx, body + th / 2, 0); bl.add(tp);

    } else if (shape === "crystal") {
      const main = bm(new THREE.OctahedronGeometry(1), 0, L / 2, 0);
      main.scale.set(W / 2, L / 2, T * 0.9);
      const n = d.shards || 2;
      for (let i = 0; i < n; i++) {
        const s = i % 2 === 0 ? 1 : -1;
        const sh = bm(new THREE.OctahedronGeometry(1), s * W * 0.55, L * (0.28 + 0.2 * i), 0);
        sh.scale.set(W * 0.2, L * 0.13, T * 0.8);
        sh.rotation.z = -s * 0.35;
      }

    } else if (shape === "leaf") {
      const m = bm(new THREE.SphereGeometry(1, 10, 8), 0, L / 2, 0);
      m.scale.set(W / 2, L / 2, T * 0.9);

    } else if (shape === "bolt") {
      const N = 6, seg = L / N;
      let px = 0, py = 0;
      for (let i = 0; i < N; i++) {
        const a = i % 2 === 0 ? 0.42 : -0.42, dx = Math.sin(a), dy = Math.cos(a);
        const m = bm(B(W, seg * 1.15, T), px + dx * seg / 2, py + dy * seg / 2, 0);
        m.rotation.z = -a;
        px += dx * seg; py += dy * seg;
      }
      const tp = pyr(W, T, W * 2); tp.position.set(px, py + W, 0); bl.add(tp);

    } else if (shape === "twin") {
      const th = Math.min(tipLen, L * 0.3), body = L - th;
      [-1, 1].forEach(s => {
        bm(B(W, body, T), s * W * 1.4, body / 2, 0);
        const tp = pyr(W, T, th); tp.position.set(s * W * 1.4, body + th / 2, 0); bl.add(tp);
      });
      bm(B(W * 4.6, 0.07, T + 0.02), 0, 0.03, 0, trimMat);

    } else if (shape === "pencil") {
      const bodyL = L * 0.74, r = W / 2, coneL = L * 0.19, gL = Math.max(L - bodyL - coneL, 0.06);
      bm(new THREE.CylinderGeometry(r, r, bodyL, 6), 0, bodyL / 2, 0);
      bm(new THREE.CylinderGeometry(r + 0.012, r + 0.012, 0.1, 6), 0, 0.05, 0, new THREE.MeshLambertMaterial({ color: 0x9ca3af }));
      bm(new THREE.ConeGeometry(r, coneL, 6), 0, bodyL + coneL / 2, 0, new THREE.MeshLambertMaterial({ color: 0xf5d0a0 }));
      bm(new THREE.ConeGeometry(r * 0.3, gL, 6), 0, bodyL + coneL + gL / 2, 0, new THREE.MeshLambertMaterial({ color: 0x1f2937 }));

    } else if (shape === "ruler") {
      bm(B(W, L, 0.03), 0, L / 2, 0);
      const tm = new THREE.MeshLambertMaterial({ color: 0x1f2937 });
      for (let i = 0; i * 0.11 < L - 0.1; i++) {
        const tl = i % 5 === 0 ? W * 0.45 : W * 0.25;
        bm(B(tl, 0.014, 0.036), -W / 2 + tl / 2, 0.08 + i * 0.11, 0, tm);
      }

    } else if (shape === "shard") {
      const lo = bm(new THREE.OctahedronGeometry(1), 0, L * 0.3, 0);
      lo.scale.set(W / 2, L * 0.3, T * 1.1);
      const up = bm(new THREE.OctahedronGeometry(1), W * 0.25, L * 0.72, 0);
      up.scale.set(W * 0.36, L * 0.3, T * 0.9);
      up.rotation.z = -0.2;
      [[0.2, 0.5, 0.35], [-0.17, 0.86, -0.3], [0.1, 1.03, 0.1]].forEach(([x, yf, rz]) => {
        const sh = bm(new THREE.OctahedronGeometry(1), x, L * yf, 0);
        sh.scale.set(0.05, 0.1, 0.04);
        sh.rotation.z = rz;
      });

    } else {
      bm(B(W, L, T), 0, L / 2, 0); // unknown shape: fall back to a plain blade
    }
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
      // Network/server problem: never block teleports or dungeon exit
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
  // Only the LOCAL player's avatar owns window._activePetMesh. Remote players'
  // pets are tracked on their own mountState.petObj.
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

  // Track the camera finger by identifier so it still works while the joystick is held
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
// (otherwise 120/144Hz screens, e.g. iPad Pro, run the game ~2x faster)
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
