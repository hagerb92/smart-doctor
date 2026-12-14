/* =========================================================
   1. بداية البيانات الطبية لكل قسم/تخصص (CLINICAL_DATA)
   ========================================================= */
const CLINICAL_DATA = {
  specialties: [
    {
      id: "internal-medicine",
      name: "باطنية عامة",
      shortDesc: "ألم البطن، المعدة، الحمى، الغثيان، أو الأعراض العامة",
      placeholder: "مثال: ألم في أعلى البطن يشتد بعد الأكل مع غثيان خفيف منذ يومين...",
      symptoms: [
        "ألم في البطن أو المعدة",
        "غثيان أو قيء",
        "حمى أو ارتفاع حرارة",
        "إرهاق أو تغير في الشهية",
        "انتفاخ أو اضطراب في الهضم"
      ],
      focusPrompts: [
        "هل توجد حمى أو تغير في الشهية أو الغثيان أو اضطراب في الهضم؟",
        "هل سبق أن حدث ألم مشابه أو راجعت طبيباً بسببه من قبل؟"
      ]
    },
    {
      id: "dermatology-sensitive",
      name: "جلدية وصحة حساسة",
      shortDesc: "تغيرات الجلد، الحكة، أو الحالات الحساسة بخصوصية تامة",
      placeholder: "اكتب تفاصيل العرض أو التغير براحتك ووضوح لتقديمها للطبيب مباشرة...",
      symptoms: [
        "حكة أو تهيج جلدي",
        "طفح أو احمرار أو تغير لون",
        "جفاف أو تقشر أو تشقق",
        "ألم أو حرقان موضعي",
        "حالة حساسة يفضّل شرحها بخصوصية"
      ],
      focusPrompts: [
        "منذ متى لاحظت هذا التغير، وهل يصحبه حكة أو ألم أو إفرازات أو تغير في الشكل؟",
        "هل ظهر بعد استخدام كريم أو صابون أو ملابس جديدة أو احتكاك أو تعرق؟"
      ]
    },
    {
      id: "ent-respiratory",
      name: "أنف وأذن وحنجرة / صدر",
      shortDesc: "الحلق، الأنف، الأذن، السعال، أو ضيق التنفس الخفيف",
      placeholder: "مثال: احتقان وحلق مؤلم مع سعال جاف منذ يومين...",
      symptoms: [
        "سعال أو التهاب حلق",
        "احتقان أو رشح أو عطاس",
        "ألم أو طنين في الأذن",
        "بحة أو تغير في الصوت",
        "إرهاق أو سخونة خفيفة"
      ],
      focusPrompts: [
        "هل يوجد احتقان، ألم في الحلق، سعال، أو تغير في الصوت؟",
        "هل يزداد العرض عند الاستلقاء أو مع تغير الجو؟"
      ]
    },
    {
      id: "ortho-pain",
      name: "عظام ومفاصل وآلام",
      shortDesc: "آلام الظهر، المفاصل، العضلات، أو التيبس والحركة",
      placeholder: "مثال: ألم في أسفل الظهر يزيد عند الجلوس الطويل أو الانحناء...",
      symptoms: [
        "ألم في الظهر أو الرقبة",
        "ألم في المفاصل أو الركبة",
        "شد أو ألم عضلي",
        "تيبس صباحي أو صعوبة حركة",
        "تورم موضعي"
      ],
      focusPrompts: [
        "هل الألم مرتبط بحركة معينة أو مجهود أو وضعية جلوس/نوم؟",
        "هل يوجد تورم أو تيبس صباحي؟"
      ]
    },
    {
      id: "neuro-headache",
      name: "صداع وأعصاب ودوخة",
      shortDesc: "الصداع، الدوخة، التنميل، أو اضطراب النوم والتركيز",
      placeholder: "مثال: صداع نابض في جانب واحد يزداد مع الضوء أو الإجهاد...",
      symptoms: [
        "صداع",
        "دوخة أو شعور بعدم الاتزان",
        "تنميل أو وخز في الأطراف",
        "حساسية للضوء أو الصوت",
        "اضطراب في النوم أو التركيز"
      ],
      focusPrompts: [
        "أين يتركز الصداع أو العرض تحديداً، وهل يسبقه تنميل أو زغللة أو غثيان؟",
        "هل يرتبط بقلة النوم، الإجهاد الذهني، أو الجفاف؟"
      ]
    },
    {
      id: "general-check",
      name: "متابعة عامة / غير محدد بعد",
      shortDesc: "إذا لم تكن متأكداً من القسم الأنسب أو لديك عدة أعراض",
      placeholder: "اكتب ما يزعجك حالياً بأسلوبك البسيط...",
      symptoms: [
        "إرهاق أو دوخة",
        "حمى أو ارتفاع حرارة",
        "صداع",
        "ألم في البطن أو المعدة",
        "ألم في الظهر أو المفاصل"
      ],
      focusPrompts: [
        "ما أكثر شيء يزعجك الآن ويجعلك تريد توضيحه للطبيب؟"
      ]
    }
  ],

  redFlags: [
    "ألم أو ضغط شديد في الصدر",
    "ضيق تنفس مفاجئ أو صعوبة في التنفس",
    "إغماء، تشوش ذهني مفاجئ، أو ضعف مفاجئ في جانب من الجسم",
    "نزيف حاد أو قيء دموي أو براز أسود داكن",
    "ارتفاع شديد ومستمر في الحرارة لا يستجيب أو يصحبه تيبس رقبة"
  ],

  chronicConditions: [
    "ارتفاع ضغط الدم",
    "السكري",
    "قرحة أو التهاب مزمن في المعدة",
    "مشاكل في الكلى أو الكبد",
    "ربو أو حساسية صدرية",
    "حساسية جلدية سابقة"
  ],

  /* إرشادات سلامة دوائية دون أي اقتراح لمسكن أو مضاد */
  medicationSafetyNotes: [
    "لا تتناول مضاداً حيوياً لمجرد تشابه الأعراض مع حالة سابقة؛ فكثيراً من الأعراض تكون فيروسية أو غير بكتيرية، واستخدام المضاد دون تقييم طبي قد يضر أو يسبب مقاومة دوائية.",
    "تجنب الاعتماد على مسكنات أو كريمات عشوائية أو تكرارها دون مراجعة الطبيب أو الصيدلي، خاصة إذا كان لديك مشاكل في المعدة أو الكلى أو الكبد أو حساسية دوائية أو حمل أو رضاعة."
  ]
};
/* نهاية البيانات الطبية لكل قسم/تخصص */

/* =========================================================
   2. بداية إدارة الحالة والتخزين المحلي (State & localStorage)
   ========================================================= */
const STORAGE_KEY = "smart_doctor_intake_v2";

const defaultState = {
  currentStep: 1,
  isDoctorPreview: false,
  specialtyId: "internal-medicine",
  doctorOrClinicName: "",
  mainSymptomText: "",
  selectedSymptoms: [],
  redFlagsSelected: [],
  onset: "",
  severity: 5,
  aggravatingRelieving: "",
  symptomUpdates: [],
  updateDraftText: "",
  updateDraftSeverity: 5,
  medicationsTaken: [],
  medDraftName: "",
  medDraftTiming: "",
  medDraftEffect: "",
  ageGroup: "",
  chronicConditions: [],
  allergies: "",
  extraNotesForDoctor: "",
  hidePrivateNotesOnShare: true,
  updatedAt: null
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { ...defaultState };
    return { ...defaultState, ...JSON.parse(saved) };
  } catch {
    return { ...defaultState };
  }
}

let state = loadState();

function saveState() {
  state.updatedAt = new Date().toLocaleString("ar-SA");
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // تجاهل أخطاء التخزين المحلي
  }
}
/* نهاية إدارة الحالة والتخزين المحلي */

/* =========================================================
   3. بداية عناصر الواجهة والدوال المساعدة
   ========================================================= */
const welcomeView = document.getElementById("welcome-view");
const intakeView = document.getElementById("intake-view");
const summaryView = document.getElementById("summary-view");
const welcomeSpecialtyGrid = document.getElementById("welcome-specialty-grid");
const stepContainer = document.getElementById("step-container");
const stepIndicator = document.getElementById("step-indicator");
const stepPercent = document.getElementById("step-percent");
const progressBar = document.getElementById("progress-bar");

const startBtn = document.getElementById("start-intake-btn");
const prevBtn = document.getElementById("prev-step-btn");
const nextBtn = document.getElementById("next-step-btn");
const backToWelcomeBtn = document.getElementById("back-to-welcome-btn");
const toggleDoctorViewBtn = document.getElementById("toggle-doctor-view-btn");
const editAnswersBtn = document.getElementById("edit-answers-btn");
const printSummaryBtn = document.getElementById("print-summary-btn");
const whatsappSummaryBtn = document.getElementById("whatsapp-summary-btn");
const copySummaryBtn = document.getElementById("copy-summary-btn");
const resetIntakeBtn = document.getElementById("reset-intake-btn");
const copyFeedback = document.getElementById("copy-feedback");

function showView(viewName) {
  welcomeView.classList.add("is-hidden");
  intakeView.classList.add("is-hidden");
  summaryView.classList.add("is-hidden");

  if (viewName === "welcome") {
    welcomeView.classList.remove("is-hidden");
    renderWelcomeSpecialties();
  }
  if (viewName === "intake") intakeView.classList.remove("is-hidden");
  if (viewName === "summary") summaryView.classList.remove("is-hidden");
}

function toggleArrayItem(arr, value) {
  const idx = arr.indexOf(value);
  if (idx === -1) arr.push(value);
  else arr.splice(idx, 1);
}

function getSpecialtyObj() {
  return CLINICAL_DATA.specialties.find((s) => s.id === state.specialtyId) || CLINICAL_DATA.specialties[0];
}

function renderWelcomeSpecialties() {
  welcomeSpecialtyGrid.innerHTML = CLINICAL_DATA.specialties
    .map((spec) => {
      const active = spec.id === state.specialtyId ? "is-active" : "";
      return `
        <button type="button" class="specialty-card-btn ${active}" data-welcome-spec="${spec.id}">
          <span class="specialty-card-title">${spec.name}</span>
          <span class="specialty-card-desc">${spec.shortDesc}</span>
        </button>
      `;
    })
    .join("");

  welcomeSpecialtyGrid.querySelectorAll("[data-welcome-spec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextSpecId = btn.dataset.welcomeSpec;
      if (state.specialtyId !== nextSpecId) {
        state.specialtyId = nextSpecId;
        state.selectedSymptoms = [];
        saveState();
      }
      renderWelcomeSpecialties();
    });
  });
}

function renderStepperHeader() {
  const total = 3;
  const pct = Math.round((state.currentStep / total) * 100);
  stepIndicator.textContent = `الخطوة ${state.currentStep} من ${total}`;
  stepPercent.textContent = `${pct}%`;
  progressBar.style.width = `${pct}%`;

  prevBtn.disabled = state.currentStep === 1;
  nextBtn.textContent = state.currentStep === total ? "إنشاء الملخص المنظم" : "التالي";
}

function renderRedFlagAlertIfAny() {
  if (!state.redFlagsSelected.length) return "";
  return `
    <div class="red-flag-box" role="alert">
      <strong>تنبيه علامات تستدعي انتباهاً عاجلاً:</strong>
      <p>لقد اخترت مؤشرات قد تتطلب تقييماً طبياً فورياً أو طوارئ حسب شدتها:</p>
      <ul>
        ${state.redFlagsSelected.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </div>
  `;
}
/* نهاية عناصر الواجهة والدوال المساعدة */

/* =========================================================
   4. بداية الخطوة 1: القسم المختار، الشكوى، وعلامات الانتباه
   ========================================================= */
function renderStep1() {
  const specialty = getSpecialtyObj();
  const isSensitive = specialty.id === "dermatology-sensitive";

  stepContainer.innerHTML = `
    <div class="step-block">
      <h2 class="step-title">1. قسم ${specialty.name} — الشكوى وعلامات الانتباه</h2>
      <p class="step-desc">اكتب تفاصيل حالتك بهدوء وبأسلوبك الخاص؛ ويمكنك تبديل القسم في أي وقت إذا شعرت أن قسماً آخر أنسب.</p>

      ${
        isSensitive
          ? `<div class="privacy-note-box">
              <strong>مساحة خاصة ومريحة:</strong> البيانات تُحفظ محلياً على جهازك فقط. إذا كنت في العيادة بصحبة مرافق، يمكنك إظهار الملخص للطبيب مباشرة أو إخفاء الملاحظات الحساسة عند مشاركة واتساب أو الطباعة.
            </div>`
          : ""
      }

      <div class="form-grid-2">
        <div class="field-group">
          <label for="specialty-select">القسم / التخصص المختار</label>
          <select id="specialty-select" class="input-control">
            ${CLINICAL_DATA.specialties
              .map((s) => `<option value="${s.id}" ${s.id === state.specialtyId ? "selected" : ""}>${s.name}</option>`)
              .join("")}
          </select>
        </div>

        <div class="field-group">
          <label for="doctor-clinic-input">الجهة أو العيادة (اختياري)</label>
          <input
            type="text"
            id="doctor-clinic-input"
            class="input-control"
            value="${state.doctorOrClinicName}"
            placeholder="مثال: عيادة جلدية / لم أحدد بعد"
          />
        </div>
      </div>

      <div class="specialty-hint">
        <strong>أسئلة تذكيرية خاصة بقسم (${specialty.name}):</strong>
        <ul>
          ${specialty.focusPrompts.map((q) => `<li>${q}</li>`).join("")}
        </ul>
      </div>

      <div class="field-group">
        <label for="main-symptom-input">ما الأعراض أو التغيرات التي تلاحظها وكيف بدأت؟</label>
        <textarea
          id="main-symptom-input"
          class="input-control"
          rows="3"
          placeholder="${specialty.placeholder}"
        >${state.mainSymptomText}</textarea>
      </div>

      <div class="field-group">
        <span class="field-label">أعراض شائعة مرتبطة بقسم (${specialty.name}):</span>
        <div class="chips-wrap">
          ${specialty.symptoms
            .map((sym) => {
              const active = state.selectedSymptoms.includes(sym) ? "is-selected" : "";
              return `<button type="button" class="chip-btn ${active}" data-symptom="${sym}">${sym}</button>`;
            })
            .join("")}
        </div>
      </div>

      <div class="field-group">
        <span class="field-label">هل يوجد أي من العلامات التحذيرية التالية؟</span>
        <div class="check-list">
          ${CLINICAL_DATA.redFlags
            .map((rf) => {
              const checked = state.redFlagsSelected.includes(rf) ? "checked" : "";
              return `
                <label class="check-row">
                  <input type="checkbox" class="red-flag-checkbox" value="${rf}" ${checked} />
                  <span>${rf}</span>
                </label>
              `;
            })
            .join("")}
        </div>
      </div>

      ${renderRedFlagAlertIfAny()}
    </div>
  `;

  document.getElementById("specialty-select").addEventListener("change", (e) => {
    state.specialtyId = e.target.value;
    state.selectedSymptoms = [];
    saveState();
    renderCurrentStep();
  });

  document.getElementById("doctor-clinic-input").addEventListener("input", (e) => {
    state.doctorOrClinicName = e.target.value;
    saveState();
  });

  document.getElementById("main-symptom-input").addEventListener("input", (e) => {
    state.mainSymptomText = e.target.value;
    saveState();
  });

  stepContainer.querySelectorAll(".chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleArrayItem(state.selectedSymptoms, btn.dataset.symptom);
      saveState();
      renderCurrentStep();
    });
  });

  stepContainer.querySelectorAll(".red-flag-checkbox").forEach((box) => {
    box.addEventListener("change", () => {
      toggleArrayItem(state.redFlagsSelected, box.value);
      saveState();
      renderCurrentStep();
    });
  });
}
/* نهاية الخطوة 1 */

/* =========================================================
   5. بداية الخطوة 2: المدة، الشدة، التحديثات السريعة، وسجل الأدوية
   ========================================================= */
function renderStep2() {
  stepContainer.innerHTML = `
    <div class="step-block">
      <h2 class="step-title">2. المدة والشدة، التحديثات السريعة، وسجل الأدوية المتناولة</h2>
      <p class="step-desc">سجّل كيف بدأ العرض أو تغيّر، وما تناولته من أدوية أو مسكنات أو مضادات لتوضيح الصورة للطبيب.</p>

      <div class="form-grid-2">
        <div class="field-group">
          <label for="onset-input">متى بدأ العرض أو الألم؟</label>
          <input
            type="text"
            id="onset-input"
            class="input-control"
            value="${state.onset}"
            placeholder="مثال: منذ 3 أيام / مساء أمس"
          />
        </div>

        <div class="field-group">
          <label for="severity-range">درجة الشدة أو الانزعاج حالياً: <strong>${state.severity} من 10</strong></label>
          <input
            type="range"
            id="severity-range"
            min="1"
            max="10"
            value="${state.severity}"
            class="range-control"
          />
        </div>
      </div>

      <div class="field-group">
        <label for="aggravating-input">ما الذي يزيد العرض أو يخففه؟</label>
        <input
          type="text"
          id="aggravating-input"
          class="input-control"
          value="${state.aggravatingRelieving}"
          placeholder="مثال: يزيد ليلاً أو مع الحركة، ويخف بالراحة أو البرودة"
        />
      </div>

      <!-- صندوق التحديثات السريعة لحظة بلحظة -->
      <div class="updates-box">
        <h3>تحديث سريع للأعراض (اختياري)</h3>
        <p class="updates-subnote">اكتب ملاحظة قصيرة كلما تغيرت الأعراض أو انتظرت موعد الكشف ليُحفظ وقتها تلقائياً.</p>
        <div class="updates-row">
          <input
            type="text"
            id="update-text-input"
            class="input-control"
            value="${state.updateDraftText}"
            placeholder="مثال: زادت الحكة أو الألم مساءً..."
          />
          <select id="update-severity-select" class="input-control">
            ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
              .map((n) => `<option value="${n}" ${n === Number(state.updateDraftSeverity) ? "selected" : ""}>الشدة: ${n}/10</option>`)
              .join("")}
          </select>
          <button type="button" id="add-update-btn" class="btn btn-primary">إضافة تحديث</button>
        </div>

        ${
          state.symptomUpdates.length
            ? `<ul class="updates-list">
                ${state.symptomUpdates
                  .map(
                    (u, idx) => `
                  <li>
                    <div>
                      <strong>${u.note}</strong>
                      <span class="update-meta">الشدة: ${u.severity}/10 — ${u.loggedAt}</span>
                    </div>
                    <button type="button" class="remove-med-btn" data-update-index="${idx}">حذف</button>
                  </li>
                `
                  )
                  .join("")}
              </ul>`
            : `<p class="empty-note">لا توجد تحديثات إضافية مسجلة بعد.</p>`
        }
      </div>

      <!-- صندوق سجل الأدوية أو المسكنات أو المضادات المتناولة مسبقاً -->
      <div class="med-logger-box">
        <h3>سجل الأدوية أو المسكنات أو المضادات التي تناولتها مسبقاً</h3>
        <div class="med-inputs-grid">
          <input
            type="text"
            id="med-name-input"
            class="input-control"
            value="${state.medDraftName}"
            placeholder="اسم الدواء أو المسكن أو المضاد المتناول"
          />
          <input
            type="text"
            id="med-timing-input"
            class="input-control"
            value="${state.medDraftTiming}"
            placeholder="متى أخذته وكم مرة؟"
          />
          <input
            type="text"
            id="med-effect-input"
            class="input-control"
            value="${state.medDraftEffect}"
            placeholder="هل خفّف العرض؟"
          />
          <button type="button" id="add-med-btn" class="btn btn-primary">إضافة للسجل</button>
        </div>

        ${
          state.medicationsTaken.length
            ? `<ul class="med-list">
                ${state.medicationsTaken
                  .map(
                    (m, idx) => `
                  <li>
                    <div>
                      <strong>${m.name}</strong>
                      <span>${m.timing ? `— ${m.timing}` : ""} ${m.effect ? `(${m.effect})` : ""}</span>
                    </div>
                    <button type="button" class="remove-med-btn" data-index="${idx}" aria-label="حذف الدواء">حذف</button>
                  </li>
                `
                  )
                  .join("")}
              </ul>`
            : `<p class="empty-note">لم تُضف أدوية أو مسكنات متناولة بعد.</p>`
        }

        <div class="safety-guardrail-box">
          <strong>إرشاد سلامة دوائية:</strong>
          <ul>
            ${CLINICAL_DATA.medicationSafetyNotes.map((note) => `<li>${note}</li>`).join("")}
          </ul>
        </div>
      </div>
    </div>
  `;

  document.getElementById("onset-input").addEventListener("input", (e) => {
    state.onset = e.target.value;
    saveState();
  });

  document.getElementById("severity-range").addEventListener("input", (e) => {
    state.severity = Number(e.target.value);
    saveState();
    renderCurrentStep();
  });

  document.getElementById("aggravating-input").addEventListener("input", (e) => {
    state.aggravatingRelieving = e.target.value;
    saveState();
  });

  document.getElementById("update-text-input").addEventListener("input", (e) => {
    state.updateDraftText = e.target.value;
    saveState();
  });

  document.getElementById("update-severity-select").addEventListener("change", (e) => {
    state.updateDraftSeverity = Number(e.target.value);
    saveState();
  });

  document.getElementById("add-update-btn").addEventListener("click", () => {
    const note = state.updateDraftText.trim();
    if (!note) return;
    state.symptomUpdates.push({
      note,
      severity: Number(state.updateDraftSeverity) || 5,
      loggedAt: new Date().toLocaleString("ar-SA")
    });
    state.updateDraftText = "";
    state.updateDraftSeverity = 5;
    saveState();
    renderCurrentStep();
  });

  stepContainer.querySelectorAll("[data-update-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.symptomUpdates.splice(Number(btn.dataset.updateIndex), 1);
      saveState();
      renderCurrentStep();
    });
  });

  document.getElementById("med-name-input").addEventListener("input", (e) => {
    state.medDraftName = e.target.value;
    saveState();
  });

  document.getElementById("med-timing-input").addEventListener("input", (e) => {
    state.medDraftTiming = e.target.value;
    saveState();
  });

  document.getElementById("med-effect-input").addEventListener("input", (e) => {
    state.medDraftEffect = e.target.value;
    saveState();
  });

  document.getElementById("add-med-btn").addEventListener("click", () => {
    const name = state.medDraftName.trim();
    if (!name) return;
    state.medicationsTaken.push({
      name,
      timing: state.medDraftTiming.trim(),
      effect: state.medDraftEffect.trim()
    });
    state.medDraftName = "";
    state.medDraftTiming = "";
    state.medDraftEffect = "";
    saveState();
    renderCurrentStep();
  });

  stepContainer.querySelectorAll("[data-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.medicationsTaken.splice(Number(btn.dataset.index), 1);
      saveState();
      renderCurrentStep();
    });
  });
}
/* نهاية الخطوة 2 */

/* =========================================================
   6. بداية الخطوة 3: التاريخ المرضي، الحساسية، والخصوصية
   ========================================================= */
function renderStep3() {
  stepContainer.innerHTML = `
    <div class="step-block">
      <h2 class="step-title">3. التاريخ المرضي، الحساسية، وملاحظات الخصوصية</h2>
      <p class="step-desc">معلومات تساعد الطبيب على التقييم الآمن وتمنحك تحكماً كاملاً فيما يظهر عند المشاركة.</p>

      <div class="field-group">
        <label for="age-group-input">الفئة العمرية أو العمر</label>
        <input
          type="text"
          id="age-group-input"
          class="input-control"
          value="${state.ageGroup}"
          placeholder="مثال: 28 سنة / شاب / مسن"
        />
      </div>

      <div class="field-group">
        <span class="field-label">حالات معروفة مسبقاً:</span>
        <div class="chips-wrap">
          ${CLINICAL_DATA.chronicConditions
            .map((cond) => {
              const active = state.chronicConditions.includes(cond) ? "is-selected" : "";
              return `<button type="button" class="chip-btn ${active}" data-condition="${cond}">${cond}</button>`;
            })
            .join("")}
        </div>
      </div>

      <div class="field-group">
        <label for="allergies-input">حساسية دوائية أو جلدية أو غذائية (إن وجدت)</label>
        <input
          type="text"
          id="allergies-input"
          class="input-control"
          value="${state.allergies}"
          placeholder="مثال: حساسية من البنسلين أو عطور معينة، أو لا توجد حساسية معروفة"
        />
      </div>

      <div class="field-group">
        <label for="extra-notes-input">ملاحظات خاصة أو نقاط تحب أن تقولها للطبيب مباشرة</label>
        <textarea
          id="extra-notes-input"
          class="input-control"
          rows="3"
          placeholder="اكتب هنا أي نقطة خاصة أو سؤال تحب طرحه على الطبيب..."
        >${state.extraNotesForDoctor}</textarea>
      </div>

      <div class="field-group">
        <label class="check-row">
          <input
            type="checkbox"
            id="hide-private-notes-checkbox"
            ${state.hidePrivateNotesOnShare ? "checked" : ""}
          />
          <span>إخفاء الملاحظات الخاصة من نص مشاركة واتساب (والإبقاء عليها في شاشة المعاينة للطبيب)</span>
        </label>
      </div>
    </div>
  `;

  document.getElementById("age-group-input").addEventListener("input", (e) => {
    state.ageGroup = e.target.value;
    saveState();
  });

  stepContainer.querySelectorAll(".chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleArrayItem(state.chronicConditions, btn.dataset.condition);
      saveState();
      renderCurrentStep();
    });
  });

  document.getElementById("allergies-input").addEventListener("input", (e) => {
    state.allergies = e.target.value;
    saveState();
  });

  document.getElementById("extra-notes-input").addEventListener("input", (e) => {
    state.extraNotesForDoctor = e.target.value;
    saveState();
  });

  document.getElementById("hide-private-notes-checkbox").addEventListener("change", (e) => {
    state.hidePrivateNotesOnShare = e.target.checked;
    saveState();
  });
}
/* نهاية الخطوة 3 */

/* =========================================================
   7. بداية الملخص، الطباعة، زر واتساب، والأحداث
   ========================================================= */
function renderCurrentStep() {
  renderStepperHeader();
  if (state.currentStep === 1) renderStep1();
  else if (state.currentStep === 2) renderStep2();
  else renderStep3();
}

function buildPlainSummaryText() {
  const specialty = getSpecialtyObj();
  const generatedAt = new Date().toLocaleString("ar-SA");
  const doctorLabel = state.doctorOrClinicName.trim()
    ? ` | الجهة: ${state.doctorOrClinicName.trim()}`
    : "";

  const updatesText = state.symptomUpdates.length
    ? state.symptomUpdates
        .map((u) => `- [${u.loggedAt}] (${u.severity}/10): ${u.note}`)
        .join("\n")
    : "- لا توجد تحديثات إضافية";

  const medsText = state.medicationsTaken.length
    ? state.medicationsTaken
        .map((m) => `- ${m.name}${m.timing ? ` | التوقيت: ${m.timing}` : ""}${m.effect ? ` | الأثر: ${m.effect}` : ""}`)
        .join("\n")
    : "- لم تُسجل أدوية أو مسكنات متناولة";

  const notesLine = state.hidePrivateNotesOnShare
    ? "ملاحظات خاصة: مخفية من المشاركة (يُعرض للطبيب مباشرة)"
    : `ملاحظات للطبيب: ${state.extraNotesForDoctor || "لا يوجد"}`;

  return [
    "ملخص ما قبل الكشف — تطبيق الطبيب الذكي",
    `تاريخ ووقت التوليد: ${generatedAt}`,
    "تنبيه: ملخص تنظيمي مبدئي للمساعدة قبل الكشف؛ لا يُعد تشخيصاً أو وصفة دوائية.",
    "----------------------------------------",
    `القسم المختار: ${specialty.name}${doctorLabel}`,
    `الشكوى الرئيسية: ${state.mainSymptomText || "غير مذكور"}`,
    `أعراض مصاحبة: ${state.selectedSymptoms.length ? state.selectedSymptoms.join("، ") : "لا يوجد"}`,
    `علامات تحذيرية مختارة: ${state.redFlagsSelected.length ? state.redFlagsSelected.join("، ") : "لا يوجد"}`,
    `البداية: ${state.onset || "غير محدد"} | الشدة: ${state.severity}/10`,
    `عوامل مؤثرة: ${state.aggravatingRelieving || "غير محدد"}`,
    "تحديثات الأعراض السريعة:",
    updatesText,
    "الأدوية/المسكنات المتناولة:",
    medsText,
    `العمر/الفئة: ${state.ageGroup || "غير محدد"}`,
    `تاريخ مرضي سابق: ${state.chronicConditions.length ? state.chronicConditions.join("، ") : "لا يوجد"}`,
    `الحساسية: ${state.allergies || "غير مذكور"}`,
    notesLine
  ].join("\n");
}

function renderSummary() {
  const specialty = getSpecialtyObj();
  const badge = document.getElementById("summary-mode-badge");
  const title = document.getElementById("summary-title");
  const content = document.getElementById("summary-content");

  if (state.isDoctorPreview) {
    badge.textContent = "معاينة عرض الطبيب قبل الكشف";
    title.textContent = `ملف متابعة الحالة — قسم ${specialty.name}`;
  } else {
    badge.textContent = "ملخص منظم للعيادة";
    title.textContent = "الملخص السريري المنظم قبل الكشف";
  }

  content.innerHTML = `
    ${renderRedFlagAlertIfAny()}

    <div class="summary-section">
      <h3>القسم والجهة</h3>
      <p>
        <strong>القسم:</strong> ${specialty.name}
        ${state.doctorOrClinicName.trim() ? ` — <strong>الجهة أو العيادة:</strong> ${state.doctorOrClinicName.trim()}` : ""}
      </p>
    </div>

    <div class="summary-section">
      <h3>الشكوى والأعراض</h3>
      <p><strong>الوصف:</strong> ${state.mainSymptomText || "لم يُكتب وصف تفصيلي بعد."}</p>
      <p><strong>أعراض مرتبطة بالقسم:</strong> ${state.selectedSymptoms.length ? state.selectedSymptoms.join("، ") : "لا يوجد"}</p>
      <p><strong>البداية والشدة:</strong> ${state.onset || "غير محدد"} — الشدة: <strong>${state.severity} / 10</strong></p>
      <p><strong>ما يزيد أو يخفف:</strong> ${state.aggravatingRelieving || "غير محدد"}</p>
    </div>

    <div class="summary-section">
      <h3>تحديثات الأعراض السريعة</h3>
      ${
        state.symptomUpdates.length
          ? `<ul class="summary-list">
              ${state.symptomUpdates
                .map((u) => `<li><strong>${u.note}</strong> — الشدة: ${u.severity}/10 <span class="update-meta">${u.loggedAt}</span></li>`)
                .join("")}
            </ul>`
          : `<p>لا توجد تحديثات إضافية مسجلة.</p>`
      }
    </div>

    <div class="summary-section">
      <h3>المسكنات والأدوية التي تم تناولها</h3>
      ${
        state.medicationsTaken.length
          ? `<ul class="summary-list">
              ${state.medicationsTaken
                .map(
                  (m) =>
                    `<li><strong>${m.name}</strong>${m.timing ? ` — ${m.timing}` : ""}${m.effect ? ` (${m.effect})` : ""}</li>`
                )
                .join("")}
            </ul>`
          : `<p>لم يتم تسجيل مسكنات أو مضادات متناولة.</p>`
      }
    </div>

    <div class="summary-section">
      <h3>التاريخ المرضي والحساسية ونقاط النقاش</h3>
      <p><strong>العمر/الفئة:</strong> ${state.ageGroup || "غير محدد"}</p>
      <p><strong>حالات سابقة:</strong> ${state.chronicConditions.length ? state.chronicConditions.join("، ") : "لا يوجد"}</p>
      <p><strong>الحساسية:</strong> ${state.allergies || "غير مذكور"}</p>
      <p><strong>نقاط يود المريض توضيحها للطبيب:</strong> ${state.extraNotesForDoctor || "لا يوجد"}</p>
    </div>
  `;

  copyFeedback.textContent = "";
}

startBtn.addEventListener("click", () => {
  showView("intake");
  renderCurrentStep();
});

backToWelcomeBtn.addEventListener("click", () => {
  showView("welcome");
});

prevBtn.addEventListener("click", () => {
  if (state.currentStep > 1) {
    state.currentStep -= 1;
    saveState();
    renderCurrentStep();
  }
});

nextBtn.addEventListener("click", () => {
  if (state.currentStep < 3) {
    state.currentStep += 1;
    saveState();
    renderCurrentStep();
  } else {
    state.isDoctorPreview = false;
    toggleDoctorViewBtn.textContent = "معاينة عرض الطبيب";
    saveState();
    showView("summary");
    renderSummary();
  }
});

toggleDoctorViewBtn.addEventListener("click", () => {
  state.isDoctorPreview = !state.isDoctorPreview;
  toggleDoctorViewBtn.textContent = state.isDoctorPreview ? "العودة لوضع المريض" : "معاينة عرض الطبيب";
  saveState();
  showView("summary");
  renderSummary();
});

editAnswersBtn.addEventListener("click", () => {
  state.isDoctorPreview = false;
  toggleDoctorViewBtn.textContent = "معاينة عرض الطبيب";
  showView("intake");
  renderCurrentStep();
});

printSummaryBtn.addEventListener("click", () => {
  window.print();
});

whatsappSummaryBtn.addEventListener("click", () => {
  const text = buildPlainSummaryText();
  const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

copySummaryBtn.addEventListener("click", async () => {
  const text = buildPlainSummaryText();
  try {
    await navigator.clipboard.writeText(text);
    copyFeedback.textContent = "تم نسخ الملخص بنجاح ويمكن لصقه أو مشاركته.";
  } catch {
    copyFeedback.textContent = "تعذر النسخ التلقائي؛ يمكنك تحديد النص ونسخه يدوياً.";
  }
});

resetIntakeBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  state = { ...defaultState };
  toggleDoctorViewBtn.textContent = "معاينة عرض الطبيب";
  showView("welcome");
});

renderWelcomeSpecialties();
/* نهاية الملخص، الطباعة، زر واتساب، والأحداث */