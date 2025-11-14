// script.js
// ข้อมูลฮีโร่ตัวอย่าง (แก้ไข/เพิ่มได้ตามต้องการ)
const heroes = [
    {
      id: "1",
      name: "Florentino",
      role: "Fighter",
      difficulty: 4,
      short: "นักดวลตัวฉมัง เน้น 1v1 และยืดเวลาการต่อสู้",
      abilities: [
        "โจมตีเร็ว",
        "เลเซอร์คัท (สกิลทำความเสียหายแบบต่อเนื่อง)",
        "ท่าไม้ตายสุดโหด"
      ]
    },
    {
      id: "2",
      name: "Yorn",
      role: "Marksman",
      difficulty: 3,
      short: "ตัวตีไกล DPS สูง เหมาะสำหรับ late game",
      abilities: ["ยิงไกล", "สกิลพื้นที่", "อัลติสร้างความเสียหายมหาศาล"]
    },
    {
      id: "3",
      name: "Eland'orr",
      role: "Assassin",
      difficulty: 5,
      short: "นักฆ่าเคลื่อนที่เร็ว แรงในช่วงต้นถึงกลางเกม",
      abilities: ["กระโดดเข้า", "สตัน", "คอมโบสังหารเร็ว"]
    },
    {
      id: "4",
      name: "Tulen",
      role: "Mage",
      difficulty: 4,
      short: "พ่อมดไฟฟ้า เน้นดาเมจสกิลระยะไกล",
      abilities: ["พลาสม่าระเบิด", "สกิลช็อตต่อเนื่อง", "อัลติไฟฟ้าครั้งใหญ่"]
    },
    {
      id: "5",
      name: "Toro",
      role: "Tank",
      difficulty: 2,
      short: "แทงค์หน้า บุกได้ทนทาน เหมาะเปิดทีมไฟต์",
      abilities: ["ลดความเสียหาย", "สามารถควบคุมพื้นที่", "สกิลพุ่งชน"]
    },
    {
      id: "6",
      name: "Alice",
      role: "Support",
      difficulty: 3,
      short: "ซัพพอร์ตรักษา/ควบคุม ช่วยเพื่อนร่วมทีม",
      abilities: ["ฮีล", "โล่ป้องกัน", "อัลติเรียกความปลอดภัย"]
    }
  ];
  
  // DOM elements
  const heroGrid = document.getElementById("heroGrid");
  const searchInput = document.getElementById("search");
  const roleFilter = document.getElementById("roleFilter");
  const sortBy = document.getElementById("sortBy");
  const heroModal = document.getElementById("heroModal");
  const modalBody = document.getElementById("modalBody");
  const closeModal = document.getElementById("closeModal");
  
  // render grid
  function renderGrid(list){
    heroGrid.innerHTML = "";
    if (list.length === 0) {
      heroGrid.innerHTML = `<p style="color:var(--muted); padding:16px">ไม่พบผลลัพธ์</p>`;
      return;
    }
    list.forEach(h => {
      const card = document.createElement("article");
      card.className = "card";
      card.tabIndex = 0;
      card.innerHTML = `
        <div style="display:flex; gap:12px; align-items:center;">
          <div class="avatar badge" aria-hidden="true">${h.name.charAt(0)}</div>
          <div style="flex:1">
            <div class="hero-name">${h.name}</div>
            <div class="hero-role">${h.role} • ระดับความยาก ${h.difficulty}/5</div>
          </div>
        </div>
        <div class="meta">
          <div style="flex:1; color:var(--muted)">${h.short}</div>
          <div class="badge">ดูรายละเอียด</div>
        </div>
      `;
      // click opens modal
      card.addEventListener("click", ()=> openModal(h));
      card.addEventListener("keypress", (e)=> { if(e.key === "Enter") openModal(h) })
      heroGrid.appendChild(card);
    });
  }
  
  // modal
  function openModal(hero){
    modalBody.innerHTML = `
      <h2 style="margin-top:0">${hero.name}</h2>
      <div class="hero-role">${hero.role} • ความยาก ${hero.difficulty}/5</div>
      <p style="color:var(--muted)">${hero.short}</p>
      <h4>สกิล / ความสามารถ</h4>
      <ul>${hero.abilities.map(a => `<li>${a}</li>`).join("")}</ul>
    `;
    heroModal.setAttribute("aria-hidden","false");
  }
  function closeModalFunc(){
    heroModal.setAttribute("aria-hidden","true");
  }
  closeModal.addEventListener("click", closeModalFunc);
  heroModal.addEventListener("click", (e)=>{
    if(e.target === heroModal) closeModalFunc();
  });
  document.addEventListener("keydown", (e)=> {
    if(e.key === "Escape") closeModalFunc();
  });
  
  // filter / sort logic
  function filterAndRender(){
    const q = searchInput.value.trim().toLowerCase();
    const role = roleFilter.value;
    const sort = sortBy.value;
  
    let result = heroes.filter(h => {
      const inName = h.name.toLowerCase().includes(q);
      const inRole = h.role.toLowerCase().includes(q);
      const matchQuery = q === "" ? true : (inName || inRole);
      const matchRole = role === "" ? true : h.role === role;
      return matchQuery && matchRole;
    });
  
    if(sort === "name"){
      result.sort((a,b)=> a.name.localeCompare(b.name));
    } else if (sort === "difficulty"){
      result.sort((a,b)=> a.difficulty - b.difficulty);
    } else if (sort === "role"){
      result.sort((a,b)=> a.role.localeCompare(b.role));
    }
  
    renderGrid(result);
  }
  
  // listeners
  searchInput.addEventListener("input", debounce(filterAndRender, 180));
  roleFilter.addEventListener("change", filterAndRender);
  sortBy.addEventListener("change", filterAndRender);
  
  // simple debounce
  function debounce(fn, delay){
    let t;
    return (...args)=>{
      clearTimeout(t);
      t = setTimeout(()=>fn(...args), delay);
    };
  }
  
  // initial render
  filterAndRender();
  