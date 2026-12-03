// =====================================
// TAM GIANG AI - LANGUAGE & THEME
// =====================================
let currentLang = localStorage.getItem("tg-language") || "vi";
const placeEnglish = {
  TG001:{name:"Ru Cha Mangrove Forest",label:"NATURE",desc:"A characteristic mangrove forest, suitable for learning about ecosystems and natural landscapes."},
  TG002:{name:"Dam Chuon Lagoon",label:"NATURE",desc:"A lagoon landscape connected with local waterscapes and livelihoods."},
  TG003:{name:"Tam Giang Lagoon",label:"NATURE",desc:"A large lagoon area with scenic, ecological and cultural value."},
  TG004:{name:"Hai Duong Area",label:"CULTURE",desc:"A lagoon-side area where specific visitor sites and local information still need to be confirmed."},
  TG005:{name:"Thuan An",label:"COMMUNITY",desc:"A coastal area connected with community life and local activities."},
  TG006:{name:"Ngu My Thanh Community Tourism Site",label:"COMMUNITY",desc:"A destination included in the project's community-tourism category."},
  TG007:{name:"Con Toc",label:"COMMUNITY",desc:"A destination listed for community experiences in the project's database."},
  TG008:{name:"An Truyen Communal House",label:"CULTURE",desc:"A cultural and historical site associated with Chuon village."},
  TG009:{name:"Chuon Village Rice Cake Craft Village",label:"CULTURE",desc:"The destination name still needs to be cross-checked with the project's route data."}
};
const tr = (vi,en) => currentLang === "en" ? en : vi;
const placeName = p => currentLang === "en" ? (placeEnglish[p.code]?.name || p.name) : p.name;
const placeDesc = p => currentLang === "en" ? (placeEnglish[p.code]?.desc || p.desc) : p.desc;
const placeLabel = p => currentLang === "en" ? (placeEnglish[p.code]?.label || p.label.toUpperCase()) : p.label.toUpperCase();

const places = [
 {code:"TG001",name:"Rú Chá",category:"nature",label:"Thiên nhiên",icon:"🌿",desc:"Khu rừng ngập mặn đặc trưng, phù hợp tìm hiểu hệ sinh thái và cảnh quan tự nhiên."},
 {code:"TG002",name:"Đầm Chuồn",category:"nature",label:"Thiên nhiên",icon:"🌅",desc:"Không gian đầm phá gắn với cảnh quan mặt nước và sinh kế địa phương."},
 {code:"TG003",name:"Phá Tam Giang",category:"nature",label:"Thiên nhiên",icon:"🌊",desc:"Vùng đầm phá rộng lớn, có giá trị cảnh quan, sinh thái và văn hóa."},
 {code:"TG004",name:"Khu vực Hải Dương cũ",category:"culture",label:"Văn hóa",icon:"🏘️",desc:"Khu vực ven phá cần tiếp tục xác định điểm tham quan và thông tin địa phương cụ thể."},
 {code:"TG005",name:"Thuận An",category:"community",label:"Cộng đồng",icon:"⛵",desc:"Khu vực ven biển gắn với đời sống cộng đồng và hoạt động địa phương."},
 {code:"TG006",name:"Điểm du lịch cộng đồng Ngư Mỹ Thạnh",category:"community",label:"Cộng đồng",icon:"🛶",desc:"Địa điểm được dự án đưa vào nhóm du lịch cộng đồng."},
 {code:"TG007",name:"Cồn Tộc",category:"community",label:"Cộng đồng",icon:"🏝️",desc:"Địa điểm thuộc nhóm trải nghiệm cộng đồng trong cơ sở dữ liệu dự án."},
 {code:"TG008",name:"Đình làng An Truyền (đình làng Chuồn)",category:"culture",label:"Văn hóa",icon:"🏛️",desc:"Địa điểm văn hóa, lịch sử gắn với không gian làng Chuồn."},
 {code:"TG009",name:"Làng nghề bánh chưng, bánh tét làng Chuồn",category:"culture",label:"Văn hóa",icon:"🎋",desc:"Tên địa điểm đang cần đối chiếu lại với bảng kết nối tuyến trong dữ liệu dự án."}
];
const grid=document.getElementById("placeGrid"), search=document.getElementById("searchInput");
let active="all";
function render(){
 const q=search.value.trim().toLocaleLowerCase();
 const shown=places.filter(p=>(active==="all"||p.category===active)&&(`${p.name} ${placeName(p)}`).toLocaleLowerCase().includes(q));
 grid.innerHTML=shown.length?shown.map(p=>`<article class="place-card" tabindex="0" role="button" data-code="${p.code}"><div class="place-top"><span class="place-code">${p.code}</span><span class="place-icon">${p.icon}</span></div><h3>${placeName(p)}</h3><p>${placeDesc(p)}</p><span class="place-category">${placeLabel(p)}</span></article>`).join(""):`<p>${tr("Không tìm thấy địa điểm phù hợp.","No matching destinations found.")}</p>`;
 grid.querySelectorAll(".place-card").forEach(card=>{card.addEventListener("click",()=>openPlace(card.dataset.code));card.addEventListener("keydown",e=>{if(e.key==="Enter")openPlace(card.dataset.code)})});
}
function openPlace(code){
 const p=places.find(x=>x.code===code);if(!p)return;
 document.getElementById("modalCode").textContent=p.code;
 document.getElementById("modalTitle").textContent=placeName(p);
 document.getElementById("modalDescription").textContent=placeDesc(p);
 const m=document.getElementById("placeModal");m.classList.add("show");m.setAttribute("aria-hidden","false");
}
function closeModal(){const m=document.getElementById("placeModal");m.classList.remove("show");m.setAttribute("aria-hidden","true")}
search.addEventListener("input",render);
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");b.classList.add("active");active=b.dataset.filter;render()}));
document.getElementById("modalClose").addEventListener("click",closeModal);
document.getElementById("placeModal").addEventListener("click",e=>{if(e.target.id==="placeModal")closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
render();

// ================================
// KHOI TAO BAN DO TAM GIANG AI
// ================================

const leafletMap = L.map('leafletMap').setView([16.55, 107.55], 10);

// Ban do nen CARTO VOYAGER
L.tileLayer(
    'https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=cb1_5j78_1_ff8416106c43045a45582ba4',
    {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        maxZoom: 20
    }
).addTo(leafletMap);

// DU LIEU GOOGLE SHEETS
const GOOGLE_SHEET_CSV =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vTqvbfCY31yrlkgxZg68y_T0PKlds5I0a_MsxTQDYdL8odeh1Gw7nrjuV56y70nGsHhPNaWWUuGDV1G/pub?gid=1827304340&single=true&output=csv";
// DU LIEU 9 DIA DIEM THAM KHAO
const diaDiemThamKhao = [
    { id:"TG001", ten:"Rú Chá", lat:16.5576434792532, lng:107.611407935788, trangThai:"Tọa độ đã xác thực trong dữ liệu dự án. Khả năng đón khách cần xác minh." },

    { id:"TG002", ten:"Đầm Chuồn", lat:16.5175256060128, lng:107.646731266475, trangThai:"Tọa độ tham khảo – cần xác minh." },

    { id:"TG003", ten:"Phá Tam Giang", lat:16.6153925652321, lng:107.5032578199, trangThai:"Khu vực rộng – cần xác định điểm tham quan cụ thể." },

    { id:"TG004", ten:"Khu vực Hải Dương cũ", lat:16.5884988308145, lng:107.603806546996, trangThai:"Tọa độ tham khảo – cần xác minh." },

    { id:"TG005", ten:"Thuận An", lat:16.5695670298764, lng:107.622524555409, trangThai:"Tọa độ tham khảo – cần xác minh." },

    { id:"TG006", ten:"Ngư Mỹ Thạnh", lat:16.5992510735094, lng:107.496486379970, trangThai:"Tọa độ tham khảo – cần xác minh." },

    { id:"TG007", ten:"Cồn Tộc", lat:16.6028397384936, lng:107.509888054071, trangThai:"Tọa độ tham khảo – cần xác minh." },

    { id:"TG008", ten:"Đình làng An Truyền", lat:16.5073793569098, lng:107.633035164623, trangThai:"Tọa độ tham khảo – cần xác minh." },

    { id:"TG009", ten:"Làng nghề bánh làng Chuồn", lat:16.5072124593343, lng:107.631316772297, trangThai:"Tọa độ tham khảo – cần xác minh." }
];

// DU LIEU GOOGLE SHEETS

// DOC DU LIEU TU GOOGLE SHEETS
async function taiDuLieuGoogleSheets() {
    try {
        const response = await fetch(GOOGLE_SHEET_CSV);

        if (!response.ok) {
            throw new Error("Không thể tải dữ liệu Google Sheets");
        }

        const csvText = await response.text();

        const ketQua = Papa.parse(csvText, {
            header: true,
            skipEmptyLines: true
        });

        console.log("Du lieu Google Sheets:", ketQua.data);

        return ketQua.data;

    } catch (error) {
        console.error("Loi doc Google Sheets:", error);
        return [];
    }
}
// HIEN THI CAC GHIM VA THONG TIN TU GOOGLE SHEETS
async function hienThiGhim() {
    const duLieuSheet = await taiDuLieuGoogleSheets();
    const tatCaGhim = [];

    diaDiemThamKhao.forEach(diaDiem => {
        const thongTin = duLieuSheet.find(row =>
    (row.ID || "").trim() === diaDiem.id
);

        const ten = thongTin?.TEN_DIA_DIEM || diaDiem.ten;
        const moTa = thongTin?.MO_TA || diaDiem.trangThai;
        const anh = (thongTin?.URL_ANH || "").trim();

        const popup = `
            <div style="width:250px">
                <h3>${ten}</h3>
                ${anh ? `
                    <img src="${anh}"
                         alt="${ten}"
                         style="width:100%; border-radius:8px; margin:8px 0;">
                ` : ""}
                <p>${moTa}</p>
                ${thongTin?.GIA_TRI_SINH_THAI
                    ? `<p><b>${tr("Giá trị sinh thái:","Ecological value:")}</b> ${thongTin.GIA_TRI_SINH_THAI}</p>` : ""}
                ${thongTin?.GIA_TRI_VAN_HOA
                    ? `<p><b>${tr("Giá trị văn hóa:","Cultural value:")}</b> ${thongTin.GIA_TRI_VAN_HOA}</p>` : ""}
                ${thongTin?.HOAT_DONG_TRAI_NGHIEM
                    ? `<p><b>${tr("Hoạt động trải nghiệm:","Activities:")}</b> ${thongTin.HOAT_DONG_TRAI_NGHIEM}</p>` : ""}
                ${thongTin?.KHUYEN_NGHI_BAO_TON
                    ? `<p><b>${tr("Khuyến nghị bảo tồn:","Conservation recommendations:")}</b> ${thongTin.KHUYEN_NGHI_BAO_TON}</p>` : ""}
            </div>
        `;

        const ghim = L.marker([diaDiem.lat, diaDiem.lng])
            .addTo(leafletMap)
            .bindPopup(popup);

        tatCaGhim.push(ghim);
    });

    const nhomGhim = L.featureGroup(tatCaGhim);

    leafletMap.fitBounds(nhomGhim.getBounds(), {
        padding: [35, 35]
    });
}

hienThiGhim();

// CHUYỂN ĐỔI CHẾ ĐỘ AI SMART ROUTE
const routeModeButtons = document.querySelectorAll(".route-mode-btn");
const manualSelection = document.getElementById("manualPlaceSelection");

routeModeButtons.forEach(button => {
    button.addEventListener("click", function () {
        // Xóa trạng thái active của cả hai nút
        routeModeButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Đánh dấu nút đang được chọn
        this.classList.add("active");

        // Hiện hoặc ẩn phần chọn địa điểm thủ công
        const mode = this.dataset.mode;

        if (manualSelection) {
            manualSelection.hidden = mode !== "manual";
        }
    });
});
// HIỂN THỊ DANH SÁCH ĐỊA ĐIỂM ĐỂ TỰ CHỌN
const routePlaceOptions = document.getElementById("routePlaceOptions");

if (routePlaceOptions) {
    routePlaceOptions.innerHTML = places.map(place => `
        <label class="route-place-option">
            <input type="checkbox" value="${place.code}">
            <span>${place.icon} ${placeName(place)}</span>
        </label>
    `).join("");
}

// ========================================
// CHUC NANG TAO HANH TRINH AI SMART ROUTE
// ========================================

const createRouteBtn = document.getElementById("createRouteBtn");
const routeResult = document.getElementById("routeResult");

let routeLine = null;

// TINH KHOANG CACH GIUA HAI DIA DIEM
function tinhKhoangCach(a, b) {
    const R = 6371;
    const rad = x => x * Math.PI / 180;

    const dLat = rad(b.lat - a.lat);
    const dLng = rad(b.lng - a.lng);

    const value =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(rad(a.lat)) *
        Math.cos(rad(b.lat)) *
        Math.sin(dLng / 2) ** 2;

    return 2 * R * Math.asin(Math.sqrt(value));
}

// SAP XEP DIA DIEM THEO KHOANG CACH GAN NHAU
function sapXepHanhTrinh(danhSach) {
    if (danhSach.length <= 1) return danhSach;

    const conLai = [...danhSach];
    const ketQua = [conLai.shift()];

    while (conLai.length > 0) {
        const hienTai = ketQua[ketQua.length - 1];

        let viTriGanNhat = 0;
        let khoangCachNhoNhat = Infinity;

        conLai.forEach((diem, index) => {
            const kc = tinhKhoangCach(hienTai, diem);

            if (kc < khoangCachNhoNhat) {
                khoangCachNhoNhat = kc;
                viTriGanNhat = index;
            }
        });

        ketQua.push(conLai.splice(viTriGanNhat, 1)[0]);
    }

    return ketQua;
}

// TAO HANH TRINH
createRouteBtn.addEventListener("click", function () {

    const mode = document.querySelector(".route-mode-btn.active")?.dataset.mode;
    const interest = document.getElementById("routeInterest").value;
    const time = document.getElementById("routeTime").value;

    let soDiemToiDa = 3;

    if (time === "one") soDiemToiDa = 5;
    if (time === "two") soDiemToiDa = 7;

    let danhSach = [];

    // CHE DO TU CHON DIA DIEM
    if (mode === "manual") {

        const selectedCodes = [
            ...document.querySelectorAll(
                "#routePlaceOptions input:checked"
            )
        ].map(input => input.value);

        if (selectedCodes.length < 2) {
            routeResult.innerHTML = `
                <p>⚠️ ${tr("Bạn hãy chọn ít nhất 2 địa điểm để tạo hành trình.","Please select at least two destinations to create an itinerary.")}</p>
            `;
            return;
        }

        danhSach = places.filter(place =>
            selectedCodes.includes(place.code)
        );

    }

    // CHE DO AI TU THIET KE
    else {

        let diaDiemPhuHop = places;

        if (interest !== "all") {
            diaDiemPhuHop = places.filter(place =>
                place.category === interest
            );
        }

        danhSach = diaDiemPhuHop.slice(0, soDiemToiDa);

        if (danhSach.length < 2) {
            routeResult.innerHTML = `
                <p>⚠️ ${tr("Chưa đủ địa điểm phù hợp để tạo hành trình.","There are not enough matching destinations to create an itinerary.")}</p>
            `;
            return;
        }
    }

    // KET NOI VOI TOA DO BAN DO
    let hanhTrinh = danhSach.map(place => {
        const toaDo = diaDiemThamKhao.find(
            item => item.id === place.code
        );

        if (!toaDo) return null;

        return {
            ...place,
            lat: toaDo.lat,
            lng: toaDo.lng
        };
    }).filter(Boolean);

    if (hanhTrinh.length < 2) {
        routeResult.innerHTML = `
            <p>⚠️ ${tr("Không đủ tọa độ để tạo hành trình.","There are not enough coordinates to create this itinerary.")}</p>
        `;
        return;
    }

    // SAP XEP CAC DIEM DEN
    hanhTrinh = sapXepHanhTrinh(hanhTrinh);

    // HIEN THI KET QUA
    routeResult.innerHTML = `
        <div class="route-result-content">
            <h3>🧭 ${tr("Hành trình khám phá Tam Giang","Your Tam Giang itinerary")}</h3>

            <p>
                ${mode === "manual"
                    ? tr("Hành trình được sắp xếp từ các địa điểm bạn đã chọn.","This itinerary is arranged from the destinations you selected.")
                    : tr("Hành trình được đề xuất theo sở thích và thời gian của bạn.","This itinerary is suggested based on your interests and available time.")
                }
            </p>

            <div class="route-stop-list">
                ${hanhTrinh.map((place, index) => `
                    <article class="route-stop">
                        <span class="route-stop-number">${index + 1}</span>
                        <div>
                            <h4>${place.icon} ${placeName(place)}</h4>
                            <p>${placeDesc(place)}</p>
                        </div>
                    </article>
                `).join("")}
            </div>

            <p class="data-note">
                ${tr("Đường nối trên bản đồ chỉ thể hiện thứ tự các điểm đến, chưa phải tuyến đường giao thông thực tế. Tọa độ và điều kiện tham quan cần được xác minh.","The map line only shows the order of destinations; it is not an actual road route. Coordinates and visitor access conditions must be verified.")}
            </p>
        </div>
    `;

    // VE DUONG NOI CAC DIA DIEM TREN BAN DO
    if (routeLine) {
        leafletMap.removeLayer(routeLine);
    }

    const toaDoTuyen = hanhTrinh.map(place => [
        place.lat,
        place.lng
    ]);

    routeLine = L.polyline(toaDoTuyen, {
        color: "#16865b",
        weight: 5,
        opacity: 0.8,
        dashArray: "10, 8"
    }).addTo(leafletMap);

    leafletMap.fitBounds(routeLine.getBounds(), {
        padding: [50, 50]
    });

    // CUON DEN KET QUA
    routeResult.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});


// =====================================

// =====================================
// AI ECOGUIDE - CHAT + VOICE ASSISTANT
// =====================================

const chatInput = document.getElementById("chatInput");
const sendChatBtn = document.getElementById("sendChatBtn");
const chatMessages = document.getElementById("chatMessages");

const voiceBtn = document.getElementById("voiceBtn");
const voiceToggleBtn = document.getElementById("voiceToggleBtn");
const voiceStatus = document.getElementById("voiceStatus");

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition = null;
let isListening = false;
let voiceEnabled = true;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = currentLang === "en" ? "en-US" : "vi-VN";

    recognition.onstart = function() {
        isListening = true;
        voiceBtn.classList.add("listening");
        voiceStatus.textContent =
            currentLang === "en"
                ? "Listening... Please speak."
                : "Đang nghe... Bạn hãy nói nhé.";
    };

    recognition.onresult = function(event) {
        chatInput.value = event.results[0][0].transcript;
        guiTinNhan();
    };

    recognition.onerror = function(event) {
        console.error("Speech recognition error:", event.error);
        voiceStatus.textContent =
            currentLang === "en"
                ? "Could not recognize your voice. Please try again."
                : "Chưa nhận diện được giọng nói. Bạn hãy thử lại nhé.";
    };

    recognition.onend = function() {
        isListening = false;
        voiceBtn.classList.remove("listening");
    };
}

function getSpeechLanguage(question) {
    const vietnamesePattern =
        /[ăâđêôơưáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểệíìỉĩịóòỏõọốồổỗộớờởợúùủũụứừửữựýỳỷỹỵ]/i;

    return vietnamesePattern.test(question) ? "vi-VN" : "en-US";
}

function speakReply(text, question) {
    if (!voiceEnabled || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = getSpeechLanguage(question);
    utterance.rate = 1;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
}

async function guiTinNhan() {
    const question = chatInput.value.trim();
    if (!question) return;

    const userMessage = document.createElement("div");
    userMessage.className = "chat-message user-message";
    userMessage.textContent = question;
    chatMessages.appendChild(userMessage);

    chatInput.value = "";

    const loadingMessage = document.createElement("div");
    loadingMessage.className = "chat-message ai-message";
    loadingMessage.textContent =
        currentLang === "en" ? "Thinking..." : "Đang xử lý câu hỏi...";

    chatMessages.appendChild(loadingMessage);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {
        const response = await fetch("https://tam-giang-ai-backend.onrender.com/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: question })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.reply || "Server error");
        }

        const reply =
            data.reply ||
            tr("Chưa có câu trả lời.", "No answer is available yet.");

        loadingMessage.textContent = reply;
        speakReply(reply, question);

        voiceStatus.textContent =
            currentLang === "en" ? "AI has replied." : "AI đã trả lời.";

    } catch (error) {
        loadingMessage.textContent = tr(
            "Không thể kết nối máy chủ. Hãy kiểm tra Flask nhé.",
            "Cannot connect to the server. Please check that the Flask server is running."
        );

        console.error("Lỗi kết nối AI:", error);
    }

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

if (sendChatBtn) {
    sendChatBtn.addEventListener("click", guiTinNhan);
}

if (chatInput) {
    chatInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            guiTinNhan();
        }
    });
}

if (voiceBtn) {
    voiceBtn.addEventListener("click", function() {
        if (!recognition) {
            voiceStatus.textContent =
                currentLang === "en"
                    ? "Your browser does not support voice recognition. Please use Chrome."
                    : "Trình duyệt chưa hỗ trợ nhận diện giọng nói. Bạn hãy dùng Chrome nhé.";
            return;
        }

        if (isListening) {
            recognition.stop();
        } else {
            recognition.lang = currentLang === "en" ? "en-US" : "vi-VN";

            try {
                recognition.start();
            } catch (error) {
                console.error(error);
            }
        }
    });
}

if (voiceToggleBtn) {
    voiceToggleBtn.addEventListener("click", function() {
        voiceEnabled = !voiceEnabled;

        voiceToggleBtn.classList.toggle("muted", !voiceEnabled);
        voiceToggleBtn.textContent = voiceEnabled ? "🔊" : "🔇";

        if (!voiceEnabled && "speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }

        voiceStatus.textContent = voiceEnabled
            ? (currentLang === "en" ? "Voice responses enabled." : "Đã bật giọng đọc.")
            : (currentLang === "en" ? "Voice responses disabled." : "Đã tắt giọng đọc.");
    });
}

document.querySelectorAll(".chat-suggestions button").forEach(button => {
    button.addEventListener("click", function() {
        chatInput.value =
            currentLang === "en"
                ? (this.dataset.questionEn || this.dataset.question)
                : this.dataset.question;

        guiTinNhan();
    });
});




// =====================================
// APPLY LANGUAGE AND LIGHT/DARK THEME
// =====================================
function applyLanguage(){
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-en]").forEach(el => {
    if (el.dataset.vi === undefined) el.dataset.vi = el.innerHTML;
    el.innerHTML = currentLang === "en" ? el.dataset.en : el.dataset.vi;
  });
  document.querySelectorAll("[data-en-placeholder]").forEach(el => {
    if (el.dataset.viPlaceholder === undefined) el.dataset.viPlaceholder = el.placeholder;
    el.placeholder = currentLang === "en" ? el.dataset.enPlaceholder : el.dataset.viPlaceholder;
  });
  const langButton = document.getElementById("languageToggle");
  if (langButton) langButton.textContent = currentLang === "vi" ? "EN" : "VI";
  render();
  if (routePlaceOptions) {
    routePlaceOptions.innerHTML = places.map(place => `
      <label class="route-place-option"><input type="checkbox" value="${place.code}"><span>${place.icon} ${placeName(place)}</span></label>
    `).join("");
  }
}
function applyTheme(){
  const theme = localStorage.getItem("tg-theme") || "light";
  document.body.classList.toggle("dark-theme", theme === "dark");
  const themeButton = document.getElementById("themeToggle");
  if (themeButton) themeButton.textContent = theme === "dark" ? "☀" : "☾";
}
const languageToggle = document.getElementById("languageToggle");
if (languageToggle) languageToggle.addEventListener("click", () => {
  currentLang = currentLang === "vi" ? "en" : "vi";
  localStorage.setItem("tg-language", currentLang);
  applyLanguage();
});
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) themeToggle.addEventListener("click", () => {
  const next = document.body.classList.contains("dark-theme") ? "light" : "dark";
  localStorage.setItem("tg-theme", next);
  applyTheme();
});
applyLanguage();
applyTheme();

// ===== AI GREEN MISSION SYSTEM =====

const missionButtons = document.querySelectorAll(".mission-complete");

let missionData = JSON.parse(
  localStorage.getItem("tamGiangGreenMission") || '{"completed":[]}'
);

function updateMissionUI() {
  const completed = missionData.completed;
  const points = completed.length * 10;

  document.getElementById("ecoPoints").textContent = points;
  document.getElementById("completedTasks").textContent =
    `${completed.length}/4`;

  const badgeCount = Math.floor(completed.length / 2);
  document.getElementById("greenBadges").textContent = badgeCount;

  missionButtons.forEach(button => {
    const taskId = button.dataset.task;

    if (completed.includes(taskId)) {
      button.textContent = "✓ Đã hoàn thành";
      button.classList.add("completed");
      button.disabled = true;
    }
  });

  const badgeDisplay = document.getElementById("badgeDisplay");

  if (completed.length === 4) {
    badgeDisplay.innerHTML = "🏆 🌿 Nhà bảo vệ Tam Giang";
  } else if (completed.length >= 2) {
    badgeDisplay.innerHTML = "🥉 Huy hiệu Mầm Xanh";
  } else {
    badgeDisplay.innerHTML =
      "🔒 Hoàn thành nhiệm vụ để mở khóa huy hiệu";
  }
}

missionButtons.forEach(button => {
  button.addEventListener("click", () => {
    const taskId = button.dataset.task;

    if (!missionData.completed.includes(taskId)) {
      missionData.completed.push(taskId);

      localStorage.setItem(
        "tamGiangGreenMission",
        JSON.stringify(missionData)
      );

      updateMissionUI();
    }
  });
});

updateMissionUI();

// ===== AI FEEDBACK SYSTEM =====

const feedbackButton = document.getElementById("submitFeedback");

function getFeedbackData() {
  return JSON.parse(localStorage.getItem("tamGiangFeedback") || "[]");
}

function updateFeedbackStats() {
  const feedbacks = getFeedbackData();

  const count = feedbacks.length;
  const average = count
    ? feedbacks.reduce((sum, item) => sum + item.rating, 0) / count
    : 0;

  document.getElementById("feedbackCount").textContent = count;
  document.getElementById("feedbackAverage").textContent =
    average.toFixed(1) + "/5";
}

feedbackButton.addEventListener("click", () => {
  const name = document.getElementById("feedbackName").value.trim();
  const place = document.getElementById("feedbackPlace").value;
  const rating = document.querySelector(
    'input[name="feedbackRating"]:checked'
  );
  const eco = document.getElementById("feedbackEco").value;
  const message = document.getElementById("feedbackMessage").value.trim();
  const notice = document.getElementById("feedbackNotice");

  if (!name || !place || !rating || !eco || !message) {
    notice.textContent = "Vui lòng điền đầy đủ thông tin nhé!";
    return;
  }

  const feedbacks = getFeedbackData();

  feedbacks.push({
    name: name,
    place: place,
    rating: Number(rating.value),
    eco: eco,
    message: message,
    date: new Date().toLocaleDateString("vi-VN")
  });

  localStorage.setItem("tamGiangFeedback", JSON.stringify(feedbacks));

  notice.textContent = "Cảm ơn bạn! Đánh giá đã được ghi nhận.";

  document.getElementById("feedbackName").value = "";
  document.getElementById("feedbackPlace").value = "";
  document.getElementById("feedbackEco").value = "";
  document.getElementById("feedbackMessage").value = "";

  document.querySelectorAll('input[name="feedbackRating"]').forEach(input => {
    input.checked = false;
  });

  updateFeedbackStats();
});

updateFeedbackStats();
