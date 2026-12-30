const navItems = [
  ["首页", "0.png"],
  ["挂号", "1.png"],
  ["门诊", "home"],
  ["收费", "3.png", "2"],
  ["执行", "4.png", "2"],
  ["药房", "5.png", "8"],
  ["库存", "6.png"],
  ["患者", "team"],
  ["统计", "8.png"],
  ["管理", "9.png"]
];

const history = [
  ["咳嗽病", "演示医生", "12-01", "咳嗽", [["中药示例 A", "10"]]],
  ["感冒", "示例医生甲", "11-26", "鼻塞", []],
  ["不寐病", "示例医生乙", "11-21", "入睡困难", []],
  ["不寐病", "演示医生", "11-16", "夜间易醒", []],
  ["胃痞病", "示例医生甲", "11-11", "胃胀", []],
  ["腰痛病", "演示医生", "11-05", "腰部酸痛", []],
  ["头痛病", "示例医生乙", "10-29", "头痛", []],
  ["眩晕病", "示例医生甲", "10-22", "头晕", []],
  ["胃痞病", "演示医生", "10-16", "复诊", []],
  ["不寐病", "示例医生乙", "10-09", "复诊", []],
  ["咳嗽病", "示例医生甲", "10-02", "复诊", []],
  ["感冒", "演示医生", "09-26", "复诊", []],
  ["腰痛病", "示例医生甲", "09-19", "复诊", []],
  ["眩晕病", "示例医生乙", "09-12", "复诊", []]
].map(([name, doctor, date, chief, herbs]) => ({
  name, doctor, date, onset: "2026-" + date, chief, dx: name, time: "2026-" + date + " 19:57:30", fee: "0", herbs
}));

const complaintGroups = [
  ["整体", "感冒 发烧 全身痛 乏力 失眠 嗜睡 怕风怕冷 怕热 易出汗 盗汗 全身水肿"],
  ["头面部", "头晕 头痛 眼睛干涩 眼痒 眼红 口干 口苦 鼻塞 流涕 流鼻血 耳鸣 耳聋"],
  ["咳喘", "咳嗽 干咳 咳痰 咳血 哮喘 咽干 咽痛 声音嘶哑 咽部异物感"],
  ["颈项躯干", "肩痛 背痛 腰酸 腰痛 颈椎痛 颈项连肩背疼 项强"],
  ["心胸", "心慌 气短 胸闷 胸痛 呼吸困难 烧心 胃反酸"],
  ["胃部", "胃胀 胃痛 腹胀 腹痛 乳房痛 嗳气 恶心 干呕 呕吐 吞咽困难"],
  ["二便", "尿频 尿急 尿痛 遗尿 排尿困难 尿失禁 便溏 便秘 大便干 腹泻 大便黏腻不畅 大便失禁"],
  ["皮肤", "皮肤暗黄 皮肤苍白 红斑 白斑 皮肤干燥脱屑 皮肤瘙痒"],
  ["四肢", "腿肿 关节疼痛 四肢冰凉 手足心热 四肢麻木 四肢无力"],
  ["月经", "痛经 闭经 崩漏 月经量多 月经量少 月经提前 月经延后 经期错乱 带下量多 带下量少 带下异味 黄带"],
  ["其他", "烦躁 焦虑 抑郁 言语不利 视物模糊 抽搐 癫痫 阳痿 早泄 中风 痴呆"],
  ["时间", "偶尔 1天 2天 3天 4天 5天 1周 2周 3周 1个月 2个月 3个月 半年 1年 2年 3年"]
].map(([name, terms]) => ({ name, terms: terms.split(" ") }));

const recordChoices = {
  observations: ["脉微欲绝", "脉微迟", "脉微涩", "皮损颜色", "脉微紧", "白苔", "脉微数", "老舌", "淡红舌", "薄白苔", "黄苔", "少苔"],
  diagnosis: ["咳嗽病", "头痛病", "不寐病", "腰痛病", "眩晕病", "胃痞病", "中风病", "痰饮病", "感冒", "少阳病"]
};

const rxCategories = ["贴敷", "治疗", "套餐", "其他", "模板", "用药说明"];

function formula(name, herbs, price, creator) {
  return {
    name,
    herbs,
    price: price || "10.00",
    creator: creator || "系统内置",
    frequency: "1剂 1日1剂 1日3次 每次100ml 饭后服用",
    method: "加冷水1600ml，泡40分钟以上（泡透），大火煮开，小火再煮40分钟以上，余下约400ml。去渣，温服200mL"
  };
}
const classicFormulas = [
  formula("三物黄芩汤", [["黄芩", "15"], ["苦参", "30"], ["干地黄", "60"]]),
  formula("腹胎散", [["当归", "10"], ["川芎", "6"], ["白芍", "10"], ["白术", "10"]]),
  formula("血府逐瘀汤", [["桃仁", "12"], ["红花", "9"], ["当归", "9"], ["生地黄", "9"], ["川芎", "5"]]),
  formula("泻心汤", [["大黄", "6"], ["黄连", "3"], ["黄芩", "3"]]),
  formula("麻黄杏仁薏苡甘草汤", [["麻黄", "9"], ["杏仁", "6"], ["薏苡仁", "15"], ["甘草", "6"]]),
  formula("侯氏黑散", [["菊花", "40"], ["白术", "10"], ["防风", "10"], ["桔梗", "8"]]),
  formula("桂枝去芍药汤", [["桂枝", "9"], ["甘草", "6"], ["生姜", "9"], ["大枣", "4"]]),
  formula("风引汤", [["大黄", "12"], ["干姜", "12"], ["龙骨", "12"], ["牡蛎", "12"]]),
  formula("补阳还五汤", [["黄芪", "120"], ["当归尾", "6"], ["赤芍", "5"], ["地龙", "3"]]),
  formula("仙方活命饮", [["金银花", "9"], ["陈皮", "9"], ["当归", "6"], ["防风", "6"]]),
  formula("镇肝熄风汤", [["怀牛膝", "30"], ["代赭石", "30"], ["龙骨", "15"], ["牡蛎", "15"]]),
  formula("定喘汤", [["白果", "9"], ["麻黄", "9"], ["款冬花", "9"], ["半夏", "9"]]),
  formula("归脾汤", [["白术", "9"], ["茯神", "9"], ["黄芪", "12"], ["龙眼肉", "12"], ["酸枣仁", "12"]]),
  formula("小柴胡汤", [["柴胡", "24"], ["黄芩", "9"], ["人参", "9"], ["半夏", "9"], ["甘草", "9"]]),
  formula("桂枝汤", [["桂枝", "9"], ["芍药", "9"], ["甘草", "6"], ["生姜", "9"], ["大枣", "4"]])
];
function halfFormulas(list) {
  return list.map((item) => formula(item.name, item.herbs.map(([name, dose]) => [name, String(Number(dose) / 2)]), item.price));
}
const formulaBook = {
  "仲圣方剂": {
    "仲圣经方": classicFormulas,
    "仲圣经方（半量）": halfFormulas(classicFormulas),
    "常量经方": [
      formula("桂枝汤", [["桂枝", "9"], ["芍药", "9"], ["甘草", "6"], ["生姜", "9"], ["大枣", "4"]]),
      formula("麻黄汤", [["麻黄", "9"], ["桂枝", "6"], ["杏仁", "6"], ["甘草", "3"]]),
      formula("白虎汤", [["石膏", "50"], ["知母", "18"], ["甘草", "6"], ["粳米", "9"]])
    ]
  },
  "诊所公用": {
    "诊所方": [
      formula("诊所感冒方", [["荆芥", "10"], ["防风", "10"], ["桔梗", "6"], ["甘草", "3"]], "18.00", "示例中医门诊"),
      formula("诊所咳嗽方", [["杏仁", "10"], ["桔梗", "6"], ["紫菀", "10"], ["甘草", "3"]], "16.00", "示例中医门诊")
    ]
  },
  "个人专用": {
    "我的方": [
      formula("个人调理方", [["党参", "15"], ["白术", "10"], ["茯苓", "10"], ["甘草", "6"]], "22.00", "示例医生 A")
    ]
  }
};

const ages = [10, 30, 38, 22, 18, 10, 60, 23, 45, 9, 32, 30, 45, 16, 30, 29, 28, 42];
const onlineIds = new Set([2, 5, 8, 13]);
const patients = ages.map((age, index) => {
  const day = String(Math.max(1, 7 - Math.floor(index / 3))).padStart(2, "0");
  const date = "2026-12-" + day;
  const records = index === 0
    ? [
        { type: "挂号记录", title: "门诊", date, note: "示例医生 A · 普通门诊" },
        { type: "病历记录", title: "门诊", date, note: "示例医生 A · 复诊；演示病历" },
        { type: "收费记录", title: "待收费", date, note: "演示处方费用", due: 954 },
        { type: "诊疗项目", title: "门诊咨询", date, note: "普通门诊" }
      ]
    : [{ type: "挂号记录", title: "门诊", date, note: "示例医生 B · 普通门诊" }];
  return {
    name: "演示患者" + String(index + 1).padStart(2, "0"),
    age,
    gender: index % 3 === 1 ? "男" : "女",
    phone: "138****" + String(101 + index).padStart(4, "0"),
    date,
    created: date + " 09:28",
    level: index === 3 ? "银卡会员" : "普通患者",
    online: onlineIds.has(index + 1),
    records
  };
});

const onlinePatients = [
  { name: "测试患者甲", status: "问诊中", kind: "专家问诊图文", clinic: "示例中医门诊 · 中医科", gender: "女", age: "32岁", phone: "138****2201", note: "近期容易疲劳，想咨询体检结果。", messages: [["患者", "您好，我刚提交了图文问诊，想了解接下来的流程。"], ["医生", "您好，请补充本次问诊资料。"]] },
  { name: "测试患者乙", status: "问诊中", kind: "普通问诊图文", clinic: "全科", gender: "男", age: "41岁", phone: "139****1180", note: "想咨询近期睡眠情况。", messages: [["患者", "您好，我想确认一下问诊需要准备哪些资料。"], ["医生", "已收到，我先核对您提交的信息。"]] },
  { name: "测试患者丙", status: "问诊中", kind: "复诊图文", clinic: "复诊室", gender: "女", age: "27岁", phone: "137****6630", note: "按上次约定复诊，想反馈近期情况。", messages: [["患者", "您好，我预约了图文复诊，想继续上次的咨询。"], ["医生", "谢谢您的配合。"]] }
];

const queuePatients = [
  ["张品杰", "男", "138****2101", "A001", 36],
  ["王凯乐", "男", "139****2102", "A002", 28],
  ["王志强", "女", "137****2103", "A003", 41],
  ["杨华", "女", "136****2104", "A004", 33],
  ["张白鸽", "女", "135****2105", "A005", 29],
  ["张涵", "男", "158****2106", "A006", 24],
  ["刘永梅", "女", "159****2107", "A007", 52],
  ["朱凯迪", "男", "150****2108", "A008", 19],
  ["朱彦飞", "男", "151****2109", "A009", 45]
].map(([name, gender, phone, no, age]) => ({ name, gender, phone, no, age, date: "2026-12-15", status: name === "张品杰" ? "待诊" : "已诊" }));

const state = {
  page: "门诊",
  channel: "门诊",
  onlineStatus: "问诊中",
  queueOpen: true,
  queueIndex: 0,
  queueQuery: "",
  histOpen: 0,
  sideTab: "history",
  showBrain: false,
  showTongue: false,
  tongueDraft: "",
  rx: "",
  herbs: [],
  patents: [],
  fees: [],
  finished: false,
  visitNo: 14,
  patientName: "张品杰",
  files: [],
  archiveQuery: "",
  archiveFilter: false,
  gender: "不限",
  selected: 0,
  mainTab: "患者档案",
  detailTab: "患者详情",
  onlineIndex: 0,
  menu: "",
  tplTab: "仲圣方剂",
  tplGroup: "仲圣经方",
  tplName: "三物黄芩汤",
  tplQuery: "",
  tplChecked: ["三物黄芩汤"]
};

const $ = (id) => document.getElementById(id);
let toastTimer;

function toast(text) {
  const el = $("toast");
  el.textContent = text;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 1800);
}

function navIcon(item) {
  if (item[1].endsWith(".png")) return '<img class="nav-icon" alt="" src="assets/nav/' + item[1] + location.search + '">';
  return icon(item[1], "workspace-nav-icon");
}

function render() {
  $("root").innerHTML = `
    <div class="app queue-open medium-text" id="app">
      <aside class="rail" aria-label="工作站导航"><nav>
        ${navItems.map((item) => `<button type="button" data-nav="${item[0]}" class="${item[0] === "门诊" ? "active" : ""}">${navIcon(item)}<span>${item[0]}</span>${item[2] ? `<small>${item[2]}</small>` : ""}</button>`).join("")}
      </nav></aside>
      <header class="topbar">
        <div class="top-popover">
          <button type="button" class="clinic-name" id="clinicBtn" aria-expanded="false"><span title="示例中医门诊">示例中医门诊</span>${icon("down")}</button>
          <div class="top-menu" id="clinicMenu" hidden>示例中医门诊</div>
        </div>
        <div class="top-actions">
          <button type="button" aria-label="全屏" id="fullBtn">${icon("fullscreen")}<span>全屏</span></button>
          <button type="button" aria-label="客服" data-toast="可向门诊工作站管理员咨询。">${icon("customer-service")}<span>客服</span></button>
          <button type="button" aria-label="主题" id="themeBtn" aria-pressed="false">${icon("skin")}<span>主题</span></button>
          <button type="button" aria-label="字号" id="fontBtn" aria-pressed="false"><span class="font-icon">A⁺</span><span>字号</span></button>
          <button type="button" aria-label="学习公示" data-toast="当前暂无公示。">${icon("info-circle")}<span>学习公示</span></button>
          <button type="button" aria-label="消息" data-toast="消息中心 · 11 条未读">${icon("bell")}<span>消息</span><small class="badge">11</small></button>
          <div class="top-popover">
            <button type="button" class="account" id="userBtn" aria-label="当前用户" aria-expanded="false"><img alt="" src="assets/clinic-avatar.png${location.search}"><span>示例医生 A</span>${icon("down")}</button>
            <div class="top-menu right" id="userMenu" hidden>示例医生 A · 当前账号</div>
          </div>
        </div>
      </header>
      <main class="archive-workspace" id="archive" aria-label="患者模块" hidden></main>
      <div id="visit">
        <div class="patient-list-dock">
          <button type="button" class="queue-toggle" id="queueToggle" aria-label="收起患者列表">${icon("left")}</button>
          <aside class="patient-list">
            <div class="patient-list-search"><label>${icon("search")}<input id="queueSearch" aria-label="搜索患者" placeholder="姓名/手机号/诊号" type="search"></label></div>
            <div class="patient-list-filter">
              <div class="patient-list-channels" role="group" aria-label="就诊方式">
                <button type="button" data-channel="门诊" aria-pressed="true">全部</button>
              </div>
              <time datetime="2026-12-15">${icon("calendar")}2026-12-15</time>
            </div>
            <div class="online-status-tabs" id="onlineStatusTabs" role="tablist" aria-label="问诊状态" hidden></div>
            <div class="patient-list-entries" id="queueEntries"></div>
            <button type="button" class="patient-list-call" id="callBtn">排队叫号 <span aria-hidden="true">-- ${icon("right-circle")}</span></button>
          </aside>
        </div>
        <main class="workspace">
          <div class="work-column" id="clinicWork"></div>
          <div class="work-column" id="onlineWork" hidden></div>
          <aside class="card history-column" id="historyColumn"></aside>
        </main>
      </div>
    </div>
    <dialog class="modal" id="modal"><form class="modal-content" method="dialog">
      <header><h2 id="modalTitle"></h2><button type="button" class="icon-button" id="modalClose">×</button></header>
      <div class="modal-body" id="modalBody"></div>
      <footer id="modalFoot"></footer>
    </form></dialog>
    <div class="toast" id="toast" hidden></div>
    <div class="tpl-mask" id="tplMask" hidden></div>
  `;
  renderQueue();
  renderClinic();
  renderOnline();
  renderHistory();
  renderArchive();
  showPage(location.hash === "#patient" ? "患者" : "门诊");
  bind();
}

function renderQueue() {
  const clinic = state.channel === "门诊";
  const tabs = $("onlineStatusTabs");
  tabs.hidden = clinic;
  if (clinic) {
    const q = state.queueQuery.trim().toLowerCase();
    const rows = queuePatients.map((item, index) => ({ item, index })).filter(({ item }) =>
      !q || item.name.toLowerCase().includes(q) || item.phone.toLowerCase().includes(q) || item.no.toLowerCase().includes(q)
    );
    $("queueEntries").innerHTML = rows.length ? `<ul class="queue-list">${rows.map(({ item, index }) => `
      <li><button type="button" class="queue-row${index === state.queueIndex ? " current" : ""}" data-queue="${index}" aria-current="${index === state.queueIndex ? "true" : "false"}">
        <span class="avatar ${item.gender === "女" ? "female" : "male"}">${icon("user")}</span>
        <span class="name">${item.name}</span>
        <span class="meta"><time>${item.date}</time><span>${item.status}</span></span>
      </button></li>`).join("")}</ul>` : `<p class="empty">暂无匹配的患者</p>`;
    return;
  }
  const counts = { "问诊中": 0, "已结束": 0 };
  onlinePatients.forEach((item) => { counts[item.status] += 1; });
  tabs.innerHTML = ["问诊中", "已结束"].map((name) =>
    `<button type="button" role="tab" data-online-status="${name}" aria-pressed="${state.onlineStatus === name}">${name}（${counts[name]}）</button>`
  ).join("");
  const rows = onlinePatients.map((item, i) => ({ item, i })).filter((row) => row.item.status === state.onlineStatus);
  $("queueEntries").innerHTML = rows.length ? `
    <ul class="online-entries">${rows.map(({ item, i }) => `
      <li><button type="button" class="online-patient" data-online="${i}" aria-pressed="${i === state.onlineIndex}">
        <span class="online-patient-name">${item.name}</span><span class="online-patient-type">${item.kind}</span>
        <span class="online-patient-clinic">${item.clinic}</span><span class="online-patient-source${item.status === "已结束" ? " withdrawn" : ""}">网院toC</span>
      </button></li>`).join("")}</ul>` : `<p class="empty">暂无${state.onlineStatus}的问诊</p>`;
}

function renderClinic() {
  $("clinicWork").innerHTML = `
    <section class="card patient-card">
      <div class="visit-head">
        <h1>门诊接诊 <span id="visitState">第${state.visitNo}次就诊</span></h1>
        <div class="page-actions">
          <button type="button" id="backBtn">返回</button>
          <button type="button" class="green-text" id="newVisitPatient">新建患者</button>
          <button type="button" class="primary" id="finishBtn">完成接诊</button>
          <button type="button" id="deleteBtn">删除</button>
        </div>
      </div>
      <div class="visit-body">
        <div class="patient-summary">
          <span class="patient-name" id="visitName">${queuePatients[state.queueIndex].name}</span>
          <select aria-label="性别" id="visitGender"><option ${queuePatients[state.queueIndex].gender === "男" ? "selected" : ""}>男</option><option ${queuePatients[state.queueIndex].gender === "女" ? "selected" : ""}>女</option><option>未填写</option></select>
          <span id="ageY">${queuePatients[state.queueIndex].age}</span><span class="unit">岁</span><span id="ageM">0</span><span class="unit">月</span><span id="ageD">0</span><span class="unit">天</span>
          <span class="phone" id="visitPhone">${queuePatients[state.queueIndex].phone}</span>
          <button type="button" class="close-patient" id="switchBtn" aria-label="更换患者">${icon("close-circle")}</button>
        </div>
        <div class="visit-selects">
          <select aria-label="接诊医生"><option>演示医生</option><option>示例医生甲</option><option>示例医生乙</option></select>
          <select aria-label="就诊类型" id="visitType"><option>复诊</option><option>初诊</option></select>
          <span class="visit-price"><span>¥</span><b id="visitFee">0</b></span>
        </div>
      </div>
    </section>
    <div class="treatment-plan">
      <section class="card medical-card">
        <div class="section-head"><h2>门诊病历</h2><div class="section-actions">
          <div class="more-actions"><button type="button" class="more-trigger" data-menu="emrMore" aria-expanded="false">更多 ${icon("down")}</button>
            <div class="more-popover" id="emrMore" hidden><button type="button" data-panel="voice">语音输入</button><button type="button" data-panel="tongue">舌象分析</button><button type="button" data-panel="upload">上传病历</button><button type="button" data-panel="parse">病历解析</button></div>
          </div>
          <input id="recordFile" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" hidden>
          <div class="settings-anchor medical-settings"><button type="button" class="settings" data-menu="emrSet" aria-label="病历设置" aria-expanded="false">${icon("setting")}</button>
            <div class="settings-flyout" id="emrSet" hidden>
              <div class="medical-settings-head"><div class="medical-settings-tabs"><button type="button" aria-pressed="true">中医格式</button><button type="button" data-toast="已切换为西医格式预览。">西医格式</button></div><button type="button" class="restore-medical-settings" data-toast="已恢复默认病历字段。">恢复默认</button></div>
              <fieldset class="settings-format"><h3>选择常用的病历类型</h3><div class="settings-format-options"><label><input type="checkbox" checked> 中医格式</label><label><input type="checkbox"> 西医格式</label></div></fieldset>
              <fieldset><h3>选择需要的病历字段</h3><div class="settings-field-grid"><label><input type="checkbox" checked disabled> 主诉</label><label><input type="checkbox" checked> 望闻问切</label><label><input type="checkbox" checked disabled> 诊断</label><label><input type="checkbox"> 发病日期</label><label><input type="checkbox"> 现病史</label><label><input type="checkbox"> 既往史</label></div></fieldset>
              <fieldset class="settings-assist"><label><input type="checkbox" checked> 显示辅助诊疗入口</label></fieldset>
            </div>
          </div>
        </div></div>
        <div class="medical-form">
          <div class="medical-row complaint-row"><label for="complaint">主诉 <span class="required">*</span></label><div class="record-entry"><input id="complaint" aria-required="true" autocomplete="off" aria-haspopup="dialog">
            <div class="record-choices complaint-choices" id="complaintChoices" hidden role="dialog" aria-label="主诉常用词">
              <div class="complaint-groups">${complaintGroups.map((group) => `<div class="complaint-group"><b>${group.name}</b><div class="complaint-terms">${group.terms.map((term) => `<button type="button" data-term="${term}" data-group="${group.name}">${term}</button>`).join("")}</div></div>`).join("")}</div>
              <button type="button" class="choice-close" data-close-choice="complaintChoices">关闭</button>
            </div>
          </div><button type="button" class="inline-link orange-text" id="assistBtn">✦ 辅助诊疗</button></div>
          <div class="medical-row observations-row"><label for="observations">望闻问切</label><div class="record-entry"><input id="observations" autocomplete="off" role="combobox" aria-expanded="false">
            <div class="record-choices" id="observationChoices" hidden role="listbox"></div>
          </div>
            <div class="observation-tools"><button type="button" class="inline-link blue-green" data-panel="survey">问诊单</button><button type="button" class="inline-link blue-green" data-panel="tongue-pulse">舌脉选择</button></div>
          </div>
          <div class="medical-row"><label for="diagnosis">诊断 <span class="required">*</span></label><div class="record-entry"><input id="diagnosis" aria-required="true" autocomplete="off" role="combobox" aria-expanded="false">
            <div class="record-choices" id="diagnosisChoices" hidden role="listbox"></div>
          </div></div>
        </div>
      </section>
      <section class="card prescription-card">
        <div class="section-head"><div class="prescription-heading"><h2>处方医嘱</h2></div>
          <div class="category-actions">
            <button type="button" data-rx="中药" aria-pressed="false">中药</button>
            <button type="button" data-rx="成药" aria-pressed="false">成药</button>
            <button type="button" class="more-trigger" id="tplBtn">模版 ${icon("down")}</button>
            <div class="settings-anchor prescription-settings"><button type="button" class="settings" data-menu="rxSet" aria-label="处方设置" aria-expanded="false">${icon("setting")}</button>
              <div class="settings-flyout" id="rxSet" hidden>
                <div class="medical-settings-head"><h2>处方设置</h2></div>
                <div class="prescription-settings-actions"><h3>显示的处方入口</h3><div class="prescription-settings-grid"><label class="checked"><input type="checkbox" checked> 中药</label><label class="checked"><input type="checkbox" checked> 成药</label>${rxCategories.map((name) => `<label><input type="checkbox"> ${name}</label>`).join("")}</div></div>
                <div class="prescription-preset"><h3>选择默认的处方类型</h3><div class="prescription-settings-grid"><label><input type="radio" name="preset"> 无默认处方</label><label><input type="radio" name="preset" checked> 中药处方-饮片</label><label><input type="radio" name="preset"> 中药处方-颗粒</label><label><input type="radio" name="preset"> 成药处方</label><label><input type="radio" name="preset"> 治疗/理疗-处方</label></div></div>
              </div>
            </div>
          </div>
        </div>
        <div id="rxMount"></div>
      </section>
      <section class="card extra-row"><label for="note">注意事项</label><input id="note" placeholder="请输入注意事项"></section>
      <section class="card extra-row"><strong>附加费</strong><div class="fee-list" id="feeList"><button type="button" class="add-fee" id="addFee">点击添加附加费</button></div></section>
    </div>`;
}

function renderOnline() {
  const item = onlinePatients[state.onlineIndex];
  $("onlineWork").innerHTML = `
    <section class="card online-visit-card">
      <div class="visit-head"><h1>互联网接诊 <span>接诊中</span></h1><div class="page-actions"><button type="button" id="endInquiry">结束问诊</button><button type="button" data-toast="已准备新的接诊记录。">新接诊</button></div></div>
      <div class="inquiry-patient-details">
        <div class="inquiry-patient-head"><div class="inquiry-patient-identity"><h2>${item.name}</h2><span>${item.gender}</span><span>${item.age}</span><span class="inquiry-patient-phone">${item.phone}</span></div></div>
        <div class="inquiry-patient-data"><div class="inquiry-questionnaire"><h3>病情描述</h3><p>${item.note}</p></div><div class="inquiry-follow-up"><h3>复诊信息</h3><p>${item.clinic}</p></div></div>
      </div>
      <div class="online-inquiry">
        <div class="inquiry-messages">${item.messages.map(([who, text]) => `
          <div class="inquiry-message ${who === "医生" ? "inquiry-message-reply" : ""}">
            <span class="inquiry-avatar">${icon("user")}</span>
            <div class="inquiry-message-content"><div class="inquiry-message-meta"><span>${who}</span></div><div class="inquiry-bubble">${text}</div></div>
          </div>`).join("")}</div>
        <div class="inquiry-composer">
          <textarea id="replyBox" placeholder="说点什么吧"></textarea>
          <div class="inquiry-composer-actions"><button type="button" class="primary" id="sendReply">发送</button></div>
        </div>
      </div>
    </section>`;
}

function esc(value) {
  return String(value || "").replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
}
function sideTabs() {
  const tabs = [["history", `就诊历史 <small class="history-count">（${history.length}）</small>`]];
  if (state.showBrain) tabs.push(["brain", `<img class="vip" src="assets/vip.png${location.search}" alt="">仲圣大脑`]);
  if (state.showTongue) tabs.push(["tongue", `舌象分析 <small class="tongue-badge">${esc(state.patientName)}</small>`]);
  if (!tabs.some(([id]) => id === state.sideTab)) state.sideTab = "history";
  return `<div class="side-tabs" role="tablist">${tabs.map(([id, label]) => `<button type="button" role="tab" data-side="${id}" aria-selected="${state.sideTab === id}">${label}</button>`).join("")}</div>`;
}
function sidePane() {
  if (state.sideTab === "brain") {
    const complaint = $("complaint") ? $("complaint").value.trim() : "";
    const diagnosis = $("diagnosis") ? $("diagnosis").value.trim() : "";
    return `<div class="side-tool"><p>辅助诊疗参考，供执业中医师核对，不会自动写入诊断或处方。</p><p>主诉：${esc(complaint) || "未填写"}</p><p>诊断：${esc(diagnosis) || "未填写"}</p></div>`;
  }
  if (state.sideTab === "tongue") {
    const draft = state.tongueDraft || ($("observations") ? $("observations").value : "");
    return `<div class="side-tool"><label class="stack">舌象记录<textarea id="tongueText" rows="6">${esc(draft)}</textarea></label><button type="button" class="primary" id="saveTongue">写入病历</button></div>`;
  }
  return `<div class="history-list" id="historyList">
      ${history.map((item, i) => `
        <article class="history-entry ${state.histOpen === i ? "open" : ""}">
          <button type="button" class="history-row" data-hist="${i}" aria-expanded="${state.histOpen === i}">
            <span class="history-title">${item.name}</span>
            <span class="history-meta">${item.doctor} <time>${item.date}</time>${icon("down")}</span>
          </button>
          ${state.histOpen === i ? `<div class="history-detail">
            <div class="history-actions"><button type="button" data-cite="rx" data-i="${i}">引用处方</button><button type="button" data-cite="all" data-i="${i}">全部引用</button><button type="button" data-cite="print" data-i="${i}">打印</button></div>
            <div class="history-record"><span>病历</span><button type="button" class="inline-link green-text" data-cite="emr" data-i="${i}">引用</button></div>
            <div class="history-lines"><p>主诉：${item.chief}</p><p>发病日期：${item.onset}</p><p>诊断：${item.dx}</p></div>
            <div class="history-footer"><span>${item.time}</span><span>已收：${item.fee}元</span></div>
          </div>` : ""}
        </article>`).join("")}
    </div>`;
}
function interactionNotes() {
  return `<section class="interact-note"><h3>交互说明</h3><ul>
    <li>点击左侧患者，切换当前接诊。</li>
    <li>点击辅助诊疗，右侧出现仲圣大脑。</li>
    <li>门诊病历「更多」里点舌象分析，右侧出现舌象分析。</li>
    <li>点击模版，选择方剂后点使用，写入当前处方。</li>
    <li>进入页面默认中号字体，点字号可切换大小。</li>
  </ul></section>`;
}
function renderHistory() {
  $("historyColumn").innerHTML = sideTabs() + interactionNotes() + sidePane();
}
function currentFormulas() {
  const groups = formulaBook[state.tplTab] || {};
  const list = groups[state.tplGroup] || [];
  const query = state.tplQuery.trim();
  return query ? list.filter((item) => item.name.includes(query)) : list;
}
function currentFormula() {
  const groups = formulaBook[state.tplTab] || {};
  const list = groups[state.tplGroup] || [];
  return list.find((item) => item.name === state.tplName) || currentFormulas()[0] || list[0] || null;
}
function renderTemplate() {
  const mask = $("tplMask");
  if (!mask || mask.hidden) return;
  const groups = Object.keys(formulaBook[state.tplTab] || {});
  if (!groups.includes(state.tplGroup)) state.tplGroup = groups[0] || "";
  const formulas = currentFormulas();
  const current = currentFormula();
  if (current) state.tplName = current.name;
  const folder = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 3.5h4l1.2 1.5H14.5v8H1.5z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';
  mask.innerHTML = `<section class="tpl-dialog" role="dialog" aria-modal="true" aria-label="处方模版">
    <header class="tpl-head"><strong>仲圣方剂</strong><span>${current ? esc(current.name) : ""}</span><button type="button" class="tpl-close" id="tplClose" aria-label="关闭">×</button></header>
    <div class="tpl-body">
      <aside class="tpl-side">
        <label class="tpl-search">${icon("search")}<input id="tplSearch" value="${esc(state.tplQuery)}" placeholder="搜索处方模版"></label>
        <div class="tpl-tabs">${Object.keys(formulaBook).map((name) => `<button type="button" data-tpl-tab="${name}" aria-selected="${state.tplTab === name}">${name}</button>`).join("")}</div>
        <div class="tpl-groups">${groups.map((name) => `<button type="button" data-tpl-group="${name}" class="${state.tplGroup === name ? "current" : ""}">${folder}<span>${name}</span></button>`).join("")}</div>
      </aside>
      <div class="tpl-list">${formulas.length ? formulas.map((item) => `<button type="button" class="tpl-item${item.name === state.tplName ? " current" : ""}" data-tpl-name="${item.name}"><span class="tpl-check${state.tplChecked.includes(item.name) ? " on" : ""}" data-tpl-check="${item.name}"></span><span>${item.name}</span></button>`).join("") : '<p class="empty">没有匹配的模版</p>'}</div>
      <div class="tpl-detail">${current ? `<div class="tpl-meta"><span>创建人：${esc(current.creator)}</span>${state.tplTab === "仲圣方剂" ? "<span>该剂量由汉代1两约等于15克换算</span>" : ""}</div>
        <section class="tpl-rx"><div class="tpl-rx-head"><strong>中药处方</strong><button type="button" id="tplPriceEdit">编辑售价</button></div>
          <div class="tpl-herbs">${current.herbs.map(([name, dose]) => `<div><b>${esc(name)}</b><span>${esc(dose)}g</span></div>`).join("")}</div>
          <p class="tpl-frequency">用药频率：${esc(current.frequency)}</p>
          <p class="tpl-price">模版售价：<b>¥${esc(current.price)}</b></p>
          <p class="tpl-method">煎服方法：${esc(current.method)}</p>
        </section>` : '<p class="empty">请选择模版</p>'}</div>
    </div>
    <footer class="tpl-foot"><button type="button" class="primary" id="tplUse">使用</button></footer>
  </section>`;
  const search = $("tplSearch");
  if (search && state.tplFocus) {
    search.focus();
    search.setSelectionRange(search.value.length, search.value.length);
    state.tplFocus = false;
  }
}
function openTemplate() {
  state.tplTab = "仲圣方剂";
  state.tplGroup = "仲圣经方";
  state.tplName = "三物黄芩汤";
  state.tplQuery = "";
  state.tplChecked = ["三物黄芩汤"];
  $("tplMask").hidden = false;
  renderTemplate();
}
function closeTemplate() {
  $("tplMask").hidden = true;
  $("tplMask").innerHTML = "";
}
function useTemplate() {
  const group = (formulaBook[state.tplTab] || {})[state.tplGroup] || [];
  const picked = group.filter((item) => state.tplChecked.includes(item.name));
  const list = picked.length ? picked : (currentFormula() ? [currentFormula()] : []);
  if (!list.length) { toast("请选择模版"); return; }
  state.rx = "中药";
  list.forEach((item) => item.herbs.forEach((row) => state.herbs.push(row.slice())));
  renderRx();
  closeTemplate();
  toast("已使用模版");
}
function revealSide(tab) {
  if (tab === "brain") state.showBrain = true;
  if (tab === "tongue") state.showTongue = true;
  state.sideTab = tab;
  closeMenus();
  renderHistory();
}

function renderRx() {
  const mount = $("rxMount");
  if (!mount) return;
  document.querySelectorAll("[data-rx]").forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.rx === state.rx)));
  if (state.rx === "中药") {
    mount.innerHTML = `<div class="rx-editors"><section class="rx-editor">
      <div class="rx-editor-head"><div class="rx-editor-heading"><h3>中药处方一</h3><select aria-label="中药剂型"><option>饮片</option><option>颗粒</option></select></div>
        <label class="check"><input type="checkbox" id="process"> 加工</label><div class="rx-editor-actions"><button type="button" class="rx-scan">智能识方</button><button type="button" id="saveRx">保存</button><button type="button" id="clearRx">删除</button></div></div>
      <div class="rx-entry-row herbal-medicine-grid">${state.herbs.map((row, i) => `<div class="herbal-medicine-card"><div class="herbal-medicine-dose"><span class="herbal-medicine-name">${row[0]}</span><input value="${row[1]}" aria-label="用量" data-dose="${i}"><span class="herb-unit">g</span></div><button type="button" class="herbal-medicine-remove" data-del-herb="${i}">×</button></div>`).join("")}</div>
      <div class="rx-entry-row herbal"><div class="medicine-entry herb-entry"><input id="herbName" placeholder="输入药名或拼音码" aria-label="药名"><input id="herbDose" class="herb-quantity" placeholder="用量" aria-label="中药用量"></div></div>
      <div class="rx-directions"><span class="rx-dose-count"><input value="7" aria-label="剂数">剂</span><select aria-label="用法"><option>煎服</option><option>冲服</option><option>外用</option></select><span>日1剂</span><span>日3次</span><span>每次200ml</span><output>¥${state.herbs.length * 2}</output></div>
      <textarea class="rx-patient-message" placeholder="请输入想对患者说的话"></textarea>
    </section></div>`;
  } else if (state.rx === "成药") {
    mount.innerHTML = `<div class="rx-editors"><section class="rx-editor">
      <div class="rx-editor-head"><div class="rx-editor-heading"><h3>成药处方</h3></div><div class="rx-editor-actions"><button type="button" id="saveRx">保存</button><button type="button" id="clearRx">删除</button></div></div>
      <div class="prescription-list"><div class="rx-row rx-labels"><span>药品</span><span>数量</span><span>金额</span><span></span></div>
        ${state.patents.map((row, i) => `<div class="rx-row"><span>${row[0]}</span><span>${row[1]}</span><span>¥${row[2]}</span><button type="button" data-del-patent="${i}">×</button></div>`).join("")}
      </div>
      <div class="rx-entry-row"><div class="medicine-entry"><input id="patentName" placeholder="输入药名或拼音码" aria-label="药名"></div><input id="patentQty" placeholder="数量" style="width:70px"><input id="patentPrice" placeholder="金额" style="width:70px"></div>
    </section></div>`;
  } else mount.innerHTML = "";
  $("visitFee").textContent = String(state.fees.reduce((sum, item) => sum + item.price, 0) + state.herbs.length * 2);
}

function renderFees() {
  const list = $("feeList");
  list.innerHTML = state.fees.map((item) => `<span class="pill">${item.name} ¥${item.price}</span>`).join("") + '<button type="button" class="add-fee" id="addFee">点击添加附加费</button>';
  $("visitFee").textContent = String(state.fees.reduce((sum, item) => sum + item.price, 0) + state.herbs.length * 2);
}

function filteredPatients() {
  const q = state.archiveQuery.trim();
  return patients.filter((item) => {
    const genderOk = state.gender === "不限" || item.gender === state.gender;
    const textOk = !q || item.name.includes(q) || item.phone.includes(q);
    return genderOk && textOk;
  });
}

function renderArchive() {
  const list = filteredPatients();
  const current = patients[state.selected];
  const mainTabs = ["患者档案", "会员等级", "卡项管理", "随访任务", "病历管理"];
  const detailTabs = ["患者详情", "挂号记录", "病历记录", "收费记录", "随访记录", "诊疗项目", "病历附件"];
  const due = current.records.reduce((sum, row) => sum + (row.due || 0), 0);
  const visitCount = current.records.filter((row) => row.type === "挂号记录" || row.type === "病历记录").length;
  $("archive").innerHTML = `
    <nav class="archive-main-tabs" aria-label="患者管理导航">
      ${mainTabs.map((name) => `<button type="button" data-main="${name}" aria-pressed="${state.mainTab === name}">${name}</button>`).join("")}
    </nav>
    ${state.mainTab === "患者档案" ? `<div class="archive-layout">
      <aside class="card archive-patients" aria-label="患者档案列表">
        <div class="archive-list-tools"><label>${icon("search")}<input id="archiveSearch" aria-label="搜索档案" placeholder="姓名/手机号" type="search" value="${state.archiveQuery}"></label>
          <button type="button" class="archive-create" id="newArchivePatient">${icon("plus")}新建患者</button></div>
        <div class="archive-list-bar"><strong>共 ${list.length} 人</strong><button type="button" class="archive-text-button" id="filterBtn" aria-expanded="${state.archiveFilter}">${icon("filter")}筛选</button></div>
        <div class="archive-filters" ${state.archiveFilter ? "" : "hidden"}><label>性别<select id="genderFilter" aria-label="性别筛选"><option>不限</option><option>女</option><option>男</option><option>未填写</option></select></label></div>
        <div class="archive-list-scroll"><ul>${list.map((item) => {
          const index = patients.indexOf(item);
          return `<li><button class="archive-patient-row" type="button" data-patient="${index}" aria-pressed="${index === state.selected}"><span class="archive-patient-avatar" data-gender="${item.gender}">${icon("user")}</span><span class="archive-patient-label"><span class="archive-patient-name">${item.name}</span>${item.online ? '<span class="archive-online-tag" title="网诊">网</span>' : ""}</span><span>${item.age}岁</span><time>${item.date}</time></button></li>`;
        }).join("") || '<li><p class="empty">暂无匹配的患者</p></li>'}</ul></div>
      </aside>
      <section class="card archive-detail">
        <nav class="archive-detail-tabs">${detailTabs.map((name) => `<button type="button" data-detail="${name}" aria-pressed="${state.detailTab === name}">${name}</button>`).join("")}</nav>
        <div class="archive-detail-scroll">${state.detailTab === "患者详情" ? profileHtml(current, due, visitCount) : recordHtml(current)}</div>
      </section>
    </div>` : managementHtml()}`;
  const gender = $("genderFilter");
  if (gender) gender.value = state.gender;
  const level = $("levelSelect");
  if (level) level.value = patients[state.selected].level;
  const search = $("archiveSearch");
  if (search) search.value = state.archiveQuery;
}

function profileHtml(current, due, visitCount) {
  const rows = current.records.filter((row) => row.type === "挂号记录" || row.type === "病历记录");
  return `<div class="archive-details-layout"><div class="archive-detail-stack">
    <section class="card archive-profile">
      <header class="archive-profile-header"><div class="archive-identity"><h2>${current.name}</h2><span>${current.gender}</span><span>${current.age}岁</span><span>${current.phone}</span></div>
        <div class="archive-profile-actions">
          <button type="button" data-toast="暂无可合并的重复档案。">${icon("merge-cells")}合并</button>
          <button type="button" id="editArchive">${icon("edit")}修改</button>
          <button type="button" data-toast="已为${current.name}新增随访。">${icon("phone")}随访</button>
          <button type="button" data-toast="已为${current.name}演示挂号。">${icon("calendar")}挂号</button>
        </div></header>
      <div class="archive-profile-body"><div class="archive-visit-summary"><span>门诊 <b>${visitCount}</b> 次</span><span>待收 <b>¥${due.toFixed(2)}</b></span></div>
        <dl class="archive-fields">${[["最近就诊", current.date + " · 示例中医门诊"], ["建档时间", current.created], ["婚否", "—"], ["证件", "—"], ["民族", "—"], ["职业", "—"], ["工作单位", "—"], ["体重", "—"], ["既往史", "—"], ["过敏史", "—"], ["家庭住址", "—"], ["初诊来源", "—"], ["备注", "—"]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
      </div>
    </section>
    <section class="card archive-family">
      <div class="archive-family-heading"><h2>家庭成员</h2><span>总消费 ¥0.00</span></div>
      <div class="archive-family-controls"><button type="button" aria-pressed="true">${current.name}（本人）</button><button type="button" aria-label="添加家庭成员" data-toast="添加家庭成员为演示入口。">${icon("plus")}</button></div>
      ${table(rows)}
    </section>
  </div>
  <aside class="card archive-membership"><h2>${icon("idcard")}会员信息</h2>
    <dl class="archive-fields"><div><dt>会员名称</dt><dd><select aria-label="会员等级" id="levelSelect"><option>普通患者</option><option>银卡会员</option><option>金卡会员</option></select></dd></div><div><dt>会员卡号</dt><dd>—</dd></div><div><dt>账户金额</dt><dd>—</dd></div><div><dt>卡项</dt><dd>—</dd></div></dl>
    <div class="archive-membership-actions"><button type="button" id="newCard">办理新卡</button></div>
  </aside></div>`;
}

function table(rows) {
  if (!rows.length) return '<p class="empty archive-empty">暂无记录</p>';
  return `<div class="archive-table-wrap"><table class="archive-table"><thead><tr><th>类型</th><th>时间</th><th>内容</th></tr></thead><tbody>
    ${rows.map((row) => `<tr><td><button type="button" class="archive-text-button" data-toast="${row.note}">${row.title}</button></td><td>${row.date}</td><td>${row.note}</td></tr>`).join("")}
  </tbody></table></div>`;
}

function recordHtml(current) {
  const rows = current.records.filter((row) => row.type === state.detailTab);
  return `<div class="archive-record-pane"><h2>${state.detailTab}</h2>${table(rows)}</div>`;
}

function managementHtml() {
  const blocks = {
    会员等级: `<ul class="archive-levels"><li><span>普通患者</span><span>默认</span></li><li><span>银卡会员</span><span>演示</span></li><li><span>金卡会员</span><span>演示</span></li></ul>`,
    卡项管理: table([{ title: "演示会员卡", date: "2026-12-07", note: "已办理" }]),
    随访任务: table([{ title: "门诊随访", date: "2026-12-07", note: "演示患者01 · 复诊提醒" }]),
    病历管理: table(patients[0].records.filter((row) => row.type === "病历记录"))
  };
  return `<section class="card archive-management"><h1>${state.mainTab}</h1>${blocks[state.mainTab] || ""}</section>`;
}

function showPage(name) {
  state.page = name;
  $("archive").hidden = name !== "患者";
  $("visit").hidden = name !== "门诊";
  document.querySelectorAll("[data-nav]").forEach((btn) => {
    const on = btn.dataset.nav === name;
    btn.classList.toggle("active", on);
    if (on) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });
  if (name === "患者") {
    renderArchive();
    const level = $("levelSelect");
    if (level) level.value = patients[state.selected].level;
  }
}

function selectQueuePatient(index) {
  const item = queuePatients[index];
  if (!item) return;
  state.queueIndex = index;
  state.patientName = item.name;
  renderQueue();
  const name = $("visitName");
  if (!name) return;
  name.textContent = item.name;
  $("visitGender").value = item.gender;
  $("visitPhone").textContent = item.phone;
  $("ageY").textContent = item.age;
  renderHistory();
}
function setChannel(name) {
  state.channel = name;
  document.querySelectorAll("[data-channel]").forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.channel === name)));
  $("clinicWork").hidden = name !== "门诊";
  $("onlineWork").hidden = name !== "网诊";
  renderQueue();
  if (name === "网诊") renderOnline();
}

function openModal(title, body, okText, onOk) {
  $("modalTitle").textContent = title;
  $("modalBody").innerHTML = body;
  $("modalFoot").innerHTML = `<button type="button" id="modalCancel">取消</button><button type="button" class="primary" id="modalOk">${okText}</button>`;
  $("modal").showModal();
  $("modalOk").onclick = () => { if (onOk() !== false) $("modal").close(); };
}

function citeEmr(item) {
  $("complaint").value = item.chief;
  $("diagnosis").value = item.dx;
  toast("已引用历史病历");
}
function citeRx(item) {
  if (!item.herbs.length) { toast("该次就诊没有可引用的处方"); return; }
  state.rx = "中药";
  state.herbs = item.herbs.map((row) => row.slice());
  renderRx();
  toast("已引用历史处方");
}

function bind() {
  $("root").addEventListener("click", (event) => {
    const nav = event.target.closest("[data-nav]");
    if (nav) {
      const name = nav.dataset.nav;
      if (name === "门诊" || name === "患者") showPage(name);
      else toast(name + "入口");
      return;
    }
    const toastBtn = event.target.closest("[data-toast]");
    if (toastBtn) { closeMenus(); toast(toastBtn.dataset.toast); return; }
    const menuBtn = event.target.closest("[data-menu]");
    if (menuBtn) {
      const id = menuBtn.dataset.menu;
      const opening = $(id).hidden;
      closeMenus();
      $(id).hidden = !opening;
      menuBtn.setAttribute("aria-expanded", String(opening));
      return;
    }
    if (!event.target.closest(".more-popover, .settings-flyout, .top-menu")) closeMenus();
  });

  $("clinicBtn").onclick = () => toggleMenu("clinicMenu", "clinicBtn");
  $("userBtn").onclick = () => toggleMenu("userMenu", "userBtn");
  $("themeBtn").onclick = () => {
    const on = $("app").classList.toggle("strong-theme");
    $("themeBtn").setAttribute("aria-pressed", String(on));
  };
  $("fontBtn").onclick = () => {
    const large = !$("app").classList.contains("large-text");
    $("app").classList.toggle("large-text", large);
    $("app").classList.toggle("medium-text", !large);
    $("fontBtn").setAttribute("aria-pressed", String(large));
  };
  $("fullBtn").onclick = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => toast("当前窗口无法进入全屏"));
  };
  $("queueToggle").onclick = () => {
    state.queueOpen = !state.queueOpen;
    $("app").classList.toggle("queue-open", state.queueOpen);
    $("queueToggle").setAttribute("aria-label", state.queueOpen ? "收起患者列表" : "展开患者列表");
    $("queueToggle").innerHTML = icon(state.queueOpen ? "left" : "right");
  };
  $("queueSearch").addEventListener("input", (event) => {
    state.queueQuery = event.target.value;
    renderQueue();
  });
  $("callBtn").onclick = () => toast("暂无待叫号患者");
  $("visit").addEventListener("mousedown", (event) => {
    if (event.target.closest(".record-choices")) event.preventDefault();
  });
  $("visit").addEventListener("click", onVisitClick);
  $("visit").addEventListener("focusin", (event) => {
    if (event.target.id === "complaint") $("complaintChoices").hidden = false;
    if (event.target.id === "observations") showList("observationChoices", "observations");
    if (event.target.id === "diagnosis") showList("diagnosisChoices", "diagnosis");
  });
  $("visit").addEventListener("input", (event) => {
    if (event.target.id === "observations") showList("observationChoices", "observations");
    if (event.target.id === "diagnosis") showList("diagnosisChoices", "diagnosis");
    if (event.target.id === "tongueText") state.tongueDraft = event.target.value;
  });
  $("visit").addEventListener("focusout", (event) => {
    const entry = event.target.closest(".record-entry");
    if (!entry || entry.contains(event.relatedTarget)) return;
    const box = entry.querySelector(".record-choices");
    if (box) box.hidden = true;
  });
  $("recordFile").addEventListener("change", () => {
    const names = [...$("recordFile").files].map((file) => file.name);
    state.files.push(...names);
    toast(names.length ? "已添加 " + names.length + " 个病历附件。" : "请先选择病历附件。");
    $("recordFile").value = "";
  });
  $("tplMask").addEventListener("click", (event) => {
    if (event.target.id === "tplMask" || event.target.id === "tplClose") { closeTemplate(); return; }
    const tab = event.target.closest("[data-tpl-tab]");
    if (tab) {
      state.tplTab = tab.dataset.tplTab;
      state.tplGroup = Object.keys(formulaBook[state.tplTab])[0];
      state.tplQuery = "";
      const first = (formulaBook[state.tplTab][state.tplGroup] || [])[0];
      state.tplName = first ? first.name : "";
      state.tplChecked = first ? [first.name] : [];
      renderTemplate();
      return;
    }
    const group = event.target.closest("[data-tpl-group]");
    if (group) {
      state.tplGroup = group.dataset.tplGroup;
      const first = currentFormulas()[0];
      state.tplName = first ? first.name : "";
      renderTemplate();
      return;
    }
    const check = event.target.closest("[data-tpl-check]");
    if (check) {
      const name = check.dataset.tplCheck;
      state.tplChecked = state.tplChecked.includes(name) ? state.tplChecked.filter((item) => item !== name) : state.tplChecked.concat(name);
      state.tplName = name;
      renderTemplate();
      return;
    }
    const item = event.target.closest("[data-tpl-name]");
    if (item) { state.tplName = item.dataset.tplName; renderTemplate(); return; }
    if (event.target.id === "tplUse") { useTemplate(); return; }
    if (event.target.id === "tplPriceEdit") {
      const current = currentFormula();
      if (!current) return;
      const next = window.prompt("模版售价", current.price);
      if (next == null) return;
      current.price = next.trim() || current.price;
      renderTemplate();
    }
  });
  $("tplMask").addEventListener("input", (event) => {
    if (event.target.id !== "tplSearch") return;
    state.tplQuery = event.target.value;
    state.tplFocus = true;
    renderTemplate();
  });
  $("archive").addEventListener("click", onArchiveClick);
  $("archive").addEventListener("input", (event) => {
    if (event.target.id === "archiveSearch") {
      state.archiveQuery = event.target.value;
      const caret = event.target.selectionStart;
      renderArchive();
      const input = $("archiveSearch");
      input.focus();
      input.setSelectionRange(caret, caret);
    }
  });
  $("archive").addEventListener("change", (event) => {
    if (event.target.id === "genderFilter") {
      state.gender = event.target.value;
      renderArchive();
    }
    if (event.target.id === "levelSelect") {
      patients[state.selected].level = event.target.value;
      toast("会员等级已改为" + event.target.value);
    }
  });
  $("modalClose").onclick = () => $("modal").close();
  $("modal").addEventListener("click", (event) => { if (event.target.id === "modalCancel") $("modal").close(); });
}

function toggleMenu(id, btn) {
  const el = $(id);
  const open = el.hidden;
  closeMenus();
  el.hidden = !open;
  $(btn).setAttribute("aria-expanded", String(open));
}
function closeMenus() {
  document.querySelectorAll(".more-popover, .settings-flyout, .top-menu").forEach((el) => { el.hidden = true; });
  document.querySelectorAll("[data-menu], #clinicBtn, #userBtn").forEach((el) => el.setAttribute("aria-expanded", "false"));
}

function onVisitClick(event) {
  const queued = event.target.closest("[data-queue]");
  if (queued) { selectQueuePatient(Number(queued.dataset.queue)); return; }
  const channel = event.target.closest("[data-channel]");
  if (channel) { setChannel(channel.dataset.channel); return; }
  const statusTab = event.target.closest("[data-online-status]");
  if (statusTab) {
    state.onlineStatus = statusTab.dataset.onlineStatus;
    const first = onlinePatients.findIndex((item) => item.status === state.onlineStatus);
    if (first >= 0) state.onlineIndex = first;
    renderQueue();
    if (first >= 0) renderOnline();
    return;
  }
  const online = event.target.closest("[data-online]");
  if (online) { state.onlineIndex = Number(online.dataset.online); renderQueue(); renderOnline(); return; }
  if (event.target.id === "sendReply") {
    const box = $("replyBox");
    const text = box.value.trim();
    if (!text) return;
    onlinePatients[state.onlineIndex].messages.push(["医生", text]);
    renderOnline();
    toast("已发送");
    return;
  }
  if (event.target.id === "endInquiry") {
    openModal("确认结束本次问诊", "<p>结束后，本次病历与处方将保留在该患者的就诊历史中。</p>", "确认", () => {
      const current = onlinePatients[state.onlineIndex];
      if (current) current.status = "已结束";
      const next = onlinePatients.findIndex((item) => item.status === "问诊中");
      state.onlineStatus = "问诊中";
      if (next >= 0) state.onlineIndex = next;
      renderQueue();
      if (next >= 0) renderOnline();
      toast("本次问诊已结束");
      return true;
    });
    return;
  }
  const hist = event.target.closest("[data-hist]");
  if (hist && !event.target.closest("[data-cite]")) {
    const index = Number(hist.dataset.hist);
    state.histOpen = state.histOpen === index ? -1 : index;
    renderHistory();
    return;
  }
  const sideTab = event.target.closest("[data-side]");
  if (sideTab) {
    state.sideTab = sideTab.dataset.side;
    renderHistory();
    return;
  }
  if (event.target.id === "saveTongue") {
    const text = $("tongueText").value;
    state.tongueDraft = text;
    $("observations").value = text;
    toast("已写入病历");
    return;
  }
  const term = event.target.closest("[data-term]");
  if (term) { applyComplaint(term.dataset.term, term.dataset.group); return; }
  const choice = event.target.closest("[data-choice]");
  if (choice) { applyChoice(choice.dataset.choice, choice.dataset.value); return; }
  const closeChoice = event.target.closest("[data-close-choice]");
  if (closeChoice) { $(closeChoice.dataset.closeChoice).hidden = true; return; }
  const panel = event.target.closest("[data-panel]");
  if (panel) { openPanel(panel.dataset.panel); return; }
  const pick = event.target.closest("[data-pick]");
  if (pick) {
    if (pick.dataset.pick === "用药说明") openInstructions();
    else openPicker(pick.dataset.pick, false);
    return;
  }
  if (event.target.closest(".rx-scan")) { openPicker("中药", true); return; }
  const cite = event.target.closest("[data-cite]");
  if (cite) {
    const item = history[Number(cite.dataset.i)];
    if (cite.dataset.cite === "emr") citeEmr(item);
    if (cite.dataset.cite === "rx") citeRx(item);
    if (cite.dataset.cite === "all") { citeEmr(item); citeRx(item); toast("已引用病历和处方"); }
    if (cite.dataset.cite === "print") openPrint(item);
    return;
  }
  const rx = event.target.closest("[data-rx]");
  if (rx) { state.rx = state.rx === rx.dataset.rx ? "" : rx.dataset.rx; renderRx(); return; }
  if (event.target.id === "saveRx") { toast(state.rx + "处方已保存"); return; }
  if (event.target.id === "clearRx") {
    if (state.rx === "中药") state.herbs = [];
    else state.patents = [];
    renderRx();
    toast("已清空" + state.rx + "处方");
    return;
  }
  const delHerb = event.target.closest("[data-del-herb]");
  if (delHerb) { state.herbs.splice(Number(delHerb.dataset.delHerb), 1); renderRx(); return; }
  const delPatent = event.target.closest("[data-del-patent]");
  if (delPatent) { state.patents.splice(Number(delPatent.dataset.delPatent), 1); renderRx(); return; }
  if (event.target.id === "addFee") {
    openModal("添加附加费", `<div class="form-fields"><label>费用名称<input id="feeName" placeholder="例如：材料费"></label><label>金额<input id="feePrice" inputmode="decimal" placeholder="0"></label></div>`, "确认", () => {
      const name = $("feeName").value.trim();
      if (!name) { toast("请填写费用名称"); return false; }
      state.fees.push({ name, price: Number($("feePrice").value) || 0 });
      renderFees();
      toast("已添加附加费");
      return true;
    });
    return;
  }
  if (event.target.id === "process") toast(event.target.checked ? "已标记加工" : "已取消加工");
  if (event.target.closest("#assistBtn")) {
    revealSide("brain");
    return;
  }
  if (event.target.id === "tplBtn") { openTemplate(); return; }
  if (event.target.id === "newVisitPatient") { openNewPatient(true); return; }
  if (event.target.id === "backBtn" || event.target.id === "switchBtn") { toast("请从左侧患者列表选择患者"); return; }
  if (event.target.id === "finishBtn") {
    if (!$("complaint").value.trim() || !$("diagnosis").value.trim()) { toast("请填写主诉和诊断后再完成接诊"); return; }
    openModal("确认完成接诊", "<p>确认后，本次接诊将出现在右侧就诊历史中。</p>", "确认", () => {
      state.finished = true;
      $("visitState").textContent = "已完成";
      history.unshift({ name: $("diagnosis").value.trim(), doctor: "演示医生", date: "12-10", onset: "2026-12-10", chief: $("complaint").value.trim(), dx: $("diagnosis").value.trim(), time: "2026-12-10 15:30:00", fee: $("visitFee").textContent, herbs: state.herbs.map((row) => row.slice()) });
      state.histOpen = 0;
      renderHistory();
      renderQueue();
      toast("本次接诊已完成");
      return true;
    });
    return;
  }
  if (event.target.id === "deleteBtn") {
    openModal("清空本次接诊", "<p>当前录入的内容将被清空，已完成的就诊记录仍可在就诊历史查看。</p>", "删除", () => {
      $("complaint").value = "";
      $("diagnosis").value = "";
      $("observations").value = "";
      state.herbs = [];
      state.patents = [];
      state.fees = [];
      state.rx = "";
      state.finished = false;
      renderRx();
      renderFees();
      $("visitState").textContent = "第" + state.visitNo + "次就诊";
      toast("已清空本次接诊");
      return true;
    });
    return;
  }
}

function onArchiveClick(event) {
  const main = event.target.closest("[data-main]");
  if (main) { state.mainTab = main.dataset.main; renderArchive(); return; }
  const detail = event.target.closest("[data-detail]");
  if (detail) { state.detailTab = detail.dataset.detail; renderArchive(); const level = $("levelSelect"); if (level) level.value = patients[state.selected].level; return; }
  const row = event.target.closest("[data-patient]");
  if (row) { state.selected = Number(row.dataset.patient); state.detailTab = "患者详情"; renderArchive(); const level = $("levelSelect"); if (level) level.value = patients[state.selected].level; return; }
  if (event.target.id === "filterBtn") { state.archiveFilter = !state.archiveFilter; renderArchive(); return; }
  if (event.target.id === "newArchivePatient") { openNewPatient(false); return; }
  if (event.target.id === "editArchive") { toast("修改患者档案"); return; }
  if (event.target.id === "newCard") { toast("已为" + patients[state.selected].name + "办理演示会员卡。"); return; }
}

function addHerb() {
  const name = $("herbName").value.trim();
  if (!name) return;
  state.herbs.push([name, ($("herbDose").value.trim() || "6")]);
  renderRx();
}
function addPatent() {
  const name = $("patentName").value.trim();
  if (!name) return;
  state.patents.push([name, $("patentQty").value.trim() || "1", $("patentPrice").value.trim() || "0"]);
  renderRx();
}

function demoItems(category) {
  const names = category === "模板" ? ["常用处方演示模板", "复诊演示模板"] : [category + "示例 A", category + "示例 B", category + "示例 C"];
  return names.map((name, index) => ({ name, price: [12, 20, 28][index] }));
}
function splitTerms(value) {
  return value.split(/[、，,；;]/).map((item) => item.trim()).filter(Boolean);
}
function applyComplaint(word, group) {
  const input = $("complaint");
  const value = input.value.trim();
  if (group === "时间") {
    const times = complaintGroups.at(-1).terms;
    const hit = times.find((item) => value.endsWith(item));
    input.value = (hit ? value.slice(0, -hit.length) : value) + word;
    return;
  }
  const parts = splitTerms(value);
  if (!parts.includes(word)) parts.push(word);
  input.value = parts.join("、");
}
function applyChoice(key, word) {
  const input = key === "observations" ? $("observations") : $("diagnosis");
  const parts = splitTerms(input.value);
  const last = parts.at(-1);
  if (last && last !== word && recordChoices[key].some((name) => name.includes(last))) parts.pop();
  if (!parts.includes(word)) parts.push(word);
  input.value = parts.join("、");
  input.closest(".record-entry").querySelector(".record-choices").hidden = true;
}
function showList(boxId, key) {
  const input = key === "observations" ? $("observations") : $("diagnosis");
  const query = input.value.trim();
  const items = recordChoices[key].filter((name) => !query || name.includes(query));
  const box = $(boxId);
  box.hidden = false;
  input.setAttribute("aria-expanded", "true");
  box.innerHTML = items.length ? items.map((name) => `<button type="button" data-choice="${key}" data-value="${name}">${name}</button>`).join("") : '<p class="empty">暂无匹配项</p>';
}
function openObservation(title) {
  openModal(title, `<label class="stack">望闻问切<textarea id="obsText" rows="4">${$("observations").value}</textarea></label>`, "写入病历", () => {
    $("observations").value = $("obsText").value;
    toast("已写入病历");
    return true;
  });
}
function openPrint(item) {
  openModal("打印预览", `<div class="print-content"><p>${item.name} · ${item.onset}</p><p>主诉：${item.chief || "—"}</p><p>诊断：${item.dx || "—"}</p></div>`, "打印", () => {
    window.print();
    return true;
  });
}
function openInstructions() {
  openModal("用药说明", `<label class="stack">说明内容<textarea id="instructionText" rows="4" placeholder="填写随处方展示的说明">${$("note").value}</textarea></label>`, "确认", () => {
    $("note").value = $("instructionText").value.trim();
    return true;
  });
}
function openPanel(kind) {
  if (kind === "voice") toast("可在病历中直接填写文字。");
  if (kind === "tongue") { revealSide("tongue"); return; }
  if (kind === "survey") openObservation("问诊单");
  if (kind === "tongue-pulse") openObservation("舌脉选择");
  if (kind === "upload") $("recordFile").click();
  if (kind === "parse") toast(state.files.length ? "已添加 " + state.files.length + " 个病历附件。" : "请先选择病历附件。");
}
function openPicker(category, recognize) {
  const items = demoItems(category);
  openModal(recognize ? "智能识方" : "选择" + category, `
    ${recognize ? "<p>选择演示药品，预览识方结果写入当前处方的效果。</p>" : ""}
    <label class="search-line">搜索<input id="pickSearch" placeholder="搜索项目名称"></label>
    <div class="options" id="pickOptions">${items.map((item) => `<label class="option"><input type="checkbox" value="${item.name}" data-price="${item.price}"><span>${item.name}</span><b>¥${item.price.toFixed(2)}</b></label>`).join("")}</div>
    <p class="empty" id="pickEmpty" hidden>没有匹配的项目</p>
    <p id="pickCount">已选 0 项</p>`, "添加到处方", () => {
    const selected = [...document.querySelectorAll("#pickOptions input:checked")];
    if (!selected.length) { toast("请选择项目"); return false; }
    selected.forEach((el) => {
      if (category === "成药") state.patents.push([el.value, "1", el.dataset.price]);
      else state.herbs.push([el.value, "10"]);
    });
    state.rx = category === "成药" ? "成药" : "中药";
    renderRx();
    toast("已添加处方项目");
    return true;
  });
  $("pickSearch").oninput = () => {
    const query = $("pickSearch").value.trim();
    let count = 0;
    document.querySelectorAll("#pickOptions .option").forEach((el) => {
      const visible = el.textContent.includes(query);
      el.hidden = !visible;
      if (visible) count += 1;
    });
    $("pickEmpty").hidden = count > 0;
  };
  $("pickOptions").onchange = () => {
    $("pickCount").textContent = "已选 " + document.querySelectorAll("#pickOptions input:checked").length + " 项";
  };
}
function openNewPatient(forVisit) {
  openModal("新建患者", `<div class="form-fields"><label>患者姓名<input id="npName" placeholder="请输入姓名"></label><label>联系电话<input id="npPhone" placeholder="联系电话"></label><label>性别<select id="npGender"><option>男</option><option>女</option><option>未填写</option></select></label><label>年龄<input id="npAge" placeholder="年龄"></label></div>`, "确认", () => {
    const name = $("npName").value.trim();
    if (!name) { toast("请填写姓名"); return false; }
    if (forVisit) {
      state.patientName = name;
      state.finished = false;
      state.visitNo = 1;
      $("visitName").textContent = name;
      $("visitPhone").textContent = $("npPhone").value.trim() || "未填写";
      $("visitGender").value = $("npGender").value;
      $("visitType").value = "初诊";
      $("visitState").textContent = "第1次就诊";
      $("ageY").textContent = $("npAge").value.trim() || "0";
      $("ageM").textContent = "0";
      $("ageD").textContent = "0";
      renderQueue();
      toast("已为新患者打开接诊");
    } else {
      patients.unshift({ name, age: Number($("npAge").value) || 0, gender: $("npGender").value, phone: $("npPhone").value.trim() || "未填写", date: "2026-12-10", created: "2026-12-10 15:30", level: "普通患者", online: false, records: [] });
      state.selected = 0;
      renderArchive();
      toast("已新建患者");
    }
    return true;
  });
}

document.addEventListener("keydown", (event) => {
  const dose = event.target.id === "herbDose" || event.target.id === "patentPrice";
  if (!dose || event.key !== "Enter") return;
  event.preventDefault();
  if (event.target.id === "herbDose") addHerb();
  else addPatent();
});

render();
