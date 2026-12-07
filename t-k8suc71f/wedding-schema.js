/* 아나운서 김미령 예식링크 — 식순·인터뷰 항목 정의 (커플 페이지와 관리자 페이지가 함께 씀) */
window.WED_CONFIG = {
  FN_URL: "https://oeagocwijhldlitovqtg.supabase.co/functions/v1/wedding",
  ANON_KEY: "sb_publishable_Lw8IoTtPay2OUuipQ0fy3g_s9PtZTz9",
  SITE_URL: "https://miri987-hub.github.io/weddingkimmr/t-k8suc71f/",
  KEEP_WEEKS: 12,
};

window.WED = (function () {
  const yes = (d, k, v) => d[k] === v;

  const VOWS = [
    { id: "vow1", title: "혼인서약서 1", desc: "그대로 직접 낭독 (신랑·신부가 함께 읽어요)",
      text: "보통의 두 사람이 만나 조금 특별한 삶을 시작하는 이 자리에서 다음을 약속합니다.\n\n(신랑) 그대는 참 웃음이 많은 사람입니다. 항상 밝은 그 모습을 잃지 않도록 매일 웃음꽃을 선물하겠습니다.\n\n(신부) 그대는 참 따뜻한 사람입니다. 그 따뜻한 마음이 영원할 수 있도록 항상 곁에서 지지하고 응원하겠습니다.\n\n(함께) 때로는 친구처럼 재미있게, 때로는 가족처럼 편안하게, 때로는 연인 같은 설렘으로, 평생을 함께 하겠습니다." },
    { id: "vow2", title: "혼인서약서 2", desc: "참고용 — 두 분 이야기로 직접 고쳐 쓰기",
      text: "먼저, 소중한 주말에 발걸음해 주신 모든 분들께 진심으로 감사드립니다. 곁에 있을 때 가장 나 다운 모습이 되게 하는 한 사람과 삶의 여행을 떠나려고 합니다. 이 자리에 축복해 주시기 위해 발걸음 해 주신 여러분 앞에서 다음과 같이 서약합니다.\n\n(신부) 첫째, 수고한 남편에게 하루에 한 번은 꼭 안아주면서 최고라고 말하겠습니다.\n(신랑) 그럼 저는 눈을 바라보며 사랑한다고 말하겠습니다.\n\n(신랑) 둘째, 여행을 좋아하는 아내를 위해 매년 한 번은 해외여행을 가겠습니다. 제가 같이 못 가게 되면 친구들과 함께 다녀오라고 흔쾌히 보내주겠습니다.\n(신부) 그럼 저도 가끔 친구들과 여행을 가서 남편에게 자유시간을 주겠습니다.\n(신랑) 감사합니다.\n\n(신부) 셋째, 먹는게 사랑스러운 남편에게 일주일에 세 번은 8첩 반상을 차려주겠습니다. 남부럽지 않은 밥상 기대해도 좋습니다.\n(신랑) 맛있는 음식을 차려준 아내를 위해 뒷정리와 음식물 쓰레기 처리는 제가 하겠습니다. 그리고 살이 더 이상 찌지 않도록 운동으로 몸 관리를 하겠습니다.\n(신부) 감사합니다.\n\n(신랑) 넷째, 저와 시간을 보내는 걸 좋아하는 아내를 위해 게임하는 시간을 줄이겠습니다.\n(신부) 그 거짓말 확실합니까?\n(신랑) 확실합니다.\n\n(신부) 다섯째, 서로의 꿈을 함께 나누는 가장 좋은 친구가 되겠습니다.\n(신랑) 힘들고 지친 아내가 기댈 수 있는 편안한 쉼터가 되겠습니다.\n\n(같이) 함께한 날보다 앞으로 함께할 날들이 더 많기에, 아름다운 첫 만남을 기억하고, 오늘 이 행복이 당신 덕분이라는 것에\n(신랑) 늘 감사하는 마음으로\n(신부) 늘 서로를 위하고 존중하며\n(같이) 누구보다 행복한 부부가 될 것을 맹세합니다." },
    { id: "vow3", title: "혼인서약서 3", desc: "사회자가 질문하고 두 분이 대답해요",
      text: "(사회자) 먼저 신랑에게 묻겠습니다. 앞으로 어떠한 시련과 고난을 맞이하더라도 평생토록 신부를 한결같이 사랑하겠습니까?\n— 신랑 대답 —\n\n(사회자) 그럼 이제 신부에게 묻겠습니다. 앞으로 한평생 마음 변치 않고 신랑을 사랑하며 살겠습니까?\n— 신부 대답 —\n\n(사회자) 이로써 신랑과 신부는 일가 친척과 소중한 지인들을 모신 자리에서 평생 함께 할 부부가 되기를 굳게 서약하였습니다." },
  ];

  const DECLS = [
    { id: "p1", who: "parent", title: "부모님 낭독 1", desc: "혼주님이 읽어요 · 마지막에 자녀 이름을 불러요",
      text: "먼저 소중한 시간 내시어 저희 자녀들의 혼인을 축복해 주시기 위해 참석해주신 모든 분께 진심으로 감사드립니다. 이제 신랑 000 군과 신부 000 양은 그 일가친척과 친지를 모신 이 자리에서 한 평생 동반자의 길을 함께 할 것을 다짐하였습니다. 이에 (관계)이자, 여기 모여 주신 분들을 대표로 두 사람이 행복하고 따뜻한 가정이 되길 바라며 두 사람의 혼인이 원만하게 이루어진 것을 여러분 앞에서 공표합니다. 신뢰와 믿음이 풍만한 가정으로 가꾸어 행복하고 모범이 될 수 있는 부부가 되었으면 좋겠구나! 마지막으로, 우리 ooo아! 그리고, ooo아 사랑한다!", sign: "20xx년 x월 x일\n(관계) 성함" },
    { id: "p2", who: "parent", title: "부모님 낭독 2", desc: "혼주님이 읽어요 · 짧고 담백한 버전",
      text: "귀중한 시간 내시어 저희 자녀들의 혼인을 축복해 주시기 위해 참석해주신 모든 분께 진심으로 감사드립니다. 이제 신랑 000 군과 신부 000 양은 여러 증인이 지켜보는 가운데 서약하고 부부가 되기로 하였습니다. 지금 이 순간의 마음을 영원히 간직하고 행복한 가정이 되길 바라면서 두 사람의 결혼이 원만히 성립되었음을 선언합니다.", sign: "20xx년 x월 x일\n(관계) 성함" },
    { id: "m1", who: "mc", title: "사회자 낭독 1", desc: "사회자가 읽어요 · 짧은 버전",
      text: "사랑하는 일가 친척, 소중한 지인들이 모인 자리에서 평생 함께할 부부가 될 것을 굳게 맹세하였습니다. 이로써 이 결혼이 진실하게 이루어졌음을 엄숙히 선언합니다.", sign: "20xx년 x월 x일\n증인대표 김미령" },
    { id: "m2", who: "mc", title: "사회자 낭독 2", desc: "사회자가 읽어요",
      text: "신랑 군과 신부 양은 일가 친척과 친지를 모신 자리에서 일생을 함께 할 부부가 되기를 굳게 맹세하였습니다. 두 사람이 건강한 정신으로 행복하게 잘 살아가리라 믿으며 이에 이 혼인이 원만하게 이루어진 것을 여러분 앞에 엄숙하게 선언합니다.", sign: "20xx년 x월 x일\n증인대표 김미령" },
  ];

  const PARENT_ROLES = ["신랑 아버지", "신랑 어머니", "신부 아버지", "신부 어머니", "기타"];

  /* 식순 — kind: fixed(누를 수 없음) · choice(버튼 하나) · multi(버튼 여러 개) · 그 밖의 전용 창 */
  const ORDER = [
    { id: "pre", title: "식전안내", required: true, kind: "fixed" },
    { id: "open", title: "개식사", required: true, kind: "fixed" },
    { id: "hwachok", title: "화촉점화", kind: "choice", q: "화촉점화는 어떻게 진행하길 희망하시나요?", opts: ["양가 어머님 입장", "신랑부모님 입장 후 신부부모님 입장", "양가 아버님 입장"] },
    { id: "groom", title: "신랑입장", kind: "choice", q: "신랑입장은 어떻게 할까요?", opts: ["버진로드에서 바로 입장", "뒤에서 문 열고 입장", "앞에서 스크린(문) 열리고 입장"] },
    { id: "bride", title: "신부입장", kind: "bride" },
    { id: "together", title: "신랑신부 동시입장", optional: true, kind: "choice", q: "동시입장은 어떻게 할까요?", opts: ["버진로드에서 바로 입장", "문/커튼 열고 등장 후 입장"] },
    { id: "bow", title: "신랑신부 맞절", required: true, kind: "fixed" },
    { id: "vow", title: "혼인서약", kind: "vow" },
    { id: "ring", title: "예물교환", kind: "ring" },
    { id: "decl", title: "성혼선언문", required: true, kind: "decl" },
    { id: "blessing", title: "덕담", kind: "blessing" },
    { id: "parents", title: "부모님께 인사", kind: "parents", q: "부모님께 인사는 어떻게 할까요?", opts: ["기본으로 진행 (인사 후 포옹)", "눈물 방지용 손 모으고 파이팅 외치기", "인사만 진행 (포옹X)"] },
    { id: "guests", title: "내빈인사", kind: "choice", q: "내빈인사는 어떻게 할까요?", opts: ["신랑 신부만 인사", "신랑 신부 & 양가 혼주 다같이 인사"] },
    { id: "speech", title: "축사", kind: "speech", optional: true },
    { id: "song", title: "축가", kind: "song", optional: true },
    { id: "dance", title: "축무", kind: "dance", optional: true },
    { id: "video", title: "식중영상", kind: "video", optional: true },
    { id: "march", title: "행진", required: true, kind: "multi", q: "행진은 어떻게 하고 싶으세요? (여러 개 선택 가능)", opts: ["작은 댄스 있어요", "기립박수 받고 싶어요", "특별한 연출 없어요"] },
  ];
  const BRIDE_A = ["문/커튼 열고 등장 후 입장", "버진로드에서 바로 입장"];
  const BRIDE_B = ["아버지와 함께", "어머니와 함께", "단독 입장"];
  /* 기본으로 들어가 있지 않고 '추가'로 넣는 식순 */
  const DEFAULT_IDS = ORDER.filter((it) => !it.optional).map((it) => it.id);

  /* 음원 칸 — 보통 식장은 이 4개만 받아요 */
  const MUSIC = [
    { slot: "groom", label: "신랑 입장곡", timing: true, timingPh: "예) 20초에 입장 외치기" },
    { slot: "bride", label: "신부 입장곡", timing: true, timingPh: "예) 10초 등장, 50초 입장" },
    { slot: "march", label: "행진곡", timing: true, timingPh: "예) 10초에 행진 외치기" },
    { slot: "kid", label: "화동 음원", optional: true, note: "식장에 있는 음원으로 하신다면 안 올리셔도 돼요." },
  ];
  const INTERVIEW = [
    { k: "q1", q: "예식 진행시간은 얼마인가요? (다음 예식 전까지의 시간)", ph: "예) 45분, 1시간, 1시간 30분", short: true },
    { k: "q2", q: "두 분이 처음 만난 날짜 또는 연애 기간이 얼마나 되나요?", ph: "예) 2020년 5월 / 4년 연애" },
    { k: "q3", q: "두 분의 첫 만남은 어땠나요~?", ph: "편하게 이야기하듯 적어 주세요" },
    { k: "q4", q: "서로의 장점", pair: ["신랑이 생각하는 신부는?", "신부가 생각하는 신랑은?"] },
    { k: "q5", q: "서로 결혼을 결심한 계기", pair: ["신랑이 결혼을 결심한 계기는?", "신부가 결혼을 결심한 계기는?"] },
    { k: "q6", q: "부모님께 하고 싶은 이야기", sub: "부모님께 인사드릴 때 낭독해 드려요! 서로의 부모님이 아닌 각자의 부모님께 적어 주세요.", pair: ["신랑이 부모님께", "신부가 부모님께"] },
    { k: "q7", q: "양가 부모님 중 부재중이신 분이 계실까요?", sub: "있으시다면 누구이신지, 없으시면 X 라고 적어 주세요 😊", short: true },
    { k: "q7b", q: "혹시 부재중이신 분이 계시다면, 혼주석에는 어느 분께서 자리해 주실 예정인지 여쭤봐도 될까요?", sub: "조심스럽게 여쭙습니다. 다른 분께서 앉아 주신다면 어떤 분이신지(관계) 알려 주시면, 그에 맞게 정성껏 소개해 드리겠습니다. 해당 없으시면 비워 두셔도 괜찮아요.", optional: true, short: true, ph: "예) 신랑 큰아버님께서 앉아 주실 예정입니다" },
    { k: "q8", q: "저를 사회자로 선택하신 이유를 작성해 주세요!", sub: "보다 맞춰서 예식 진행을 하겠습니다." },
    { k: "q9", q: "그 외 사회자에게 당부하고 싶은 이야기", sub: "자유롭게 적어 주세요.", optional: true },
  ];

  const EVENTS = ["예물교환 화동", "축가", "축사", "축무", "식중영상"];
  /* 기본정보에서 고른 이벤트 → 식순에 들어갈 칸 */
  const EVENT_ITEM = { "축가": "song", "축사": "speech", "축무": "dance", "식중영상": "video" };

  const MUSIC_LABELS = { vowfile: "혼인서약서 파일", declfile: "성혼선언문 파일", together: "동시입장곡", groom: "신랑 입장곡", bride: "신부 입장곡", kid: "화동 음원", march: "행진곡", video: "식중영상", invite: "모바일 청첩장", extra: "기타 파일" };

  const PINNED = [];
  const KEEP = ["pre", "open", "bow", "decl", "march"];

  /* 커플이 정한 식순 순서 → [{...item, custom?}] */
  function orderList(d) {
    const custom = Array.isArray(d["order.custom"]) ? d["order.custom"] : [];
    const byId = {};
    ORDER.forEach((it) => (byId[it.id] = it));
    custom.forEach((c) => (byId[c.id] = { id: c.id, title: c.title || "새 식순", custom: true, kind: "custom" }));
    let ids = Array.isArray(d["order.list"]) ? d["order.list"].filter((id) => byId[id]) : DEFAULT_IDS.slice();
    KEEP.forEach((id) => { if (!ids.includes(id)) ids.push(id); });
    return ids.map((id) => byId[id]);
  }
  function removedItems(d) {
    const cur = orderList(d).map((x) => x.id);
    return ORDER.filter((it) => !cur.includes(it.id));
  }
  /* 음원 칸 전체 (기본 4개 + 커플이 추가한 것) */
  function musicSlots(d) {
    const extra = Array.isArray(d["music.extra"]) ? d["music.extra"] : [];
    const ids = orderList(d).map((x) => x.id);
    const kid = ids.includes("ring") && d["c.ring"] === "화동 있음";
    let base = MUSIC.filter((m) => (m.slot !== "groom" || ids.includes("groom")) && (m.slot !== "bride" || ids.includes("bride")) && (m.slot !== "kid" || kid));
    if (ids.includes("together")) base = [{ slot: "together", label: "동시입장곡", timing: true, timingPh: "예) 15초에 입장 외치기" }].concat(base);
    return base.concat(extra.map((x) => ({ slot: "mx_" + x.id, label: x.title || "추가 음원", extra: true, xid: x.id })));
  }
  /* 식순 한 칸에 적힌 내용 요약 */
  function itemSummary(it, d) {
    const g = (k) => String(d[k] || "").trim();
    switch (it.kind) {
      case "fixed": return "사회자가 진행해요";
      case "ring": return d["c.ring"] === "화동 있음" ? ["화동 있음", g("ring.name"), g("ring.age"), g("ring.rel"), g("ring.sex")].filter(Boolean).join(" · ") : g("c.ring");
      case "vow": return d["vow.mc"] ? "혼인서약서 3 (사회자 질문)" : "최종 파일은 '음원·파일'에";
      case "choice": { const base = g("c." + it.id); if (it.id === "hwachok" && (g("hw.g") || g("hw.b"))) return base + ` · 결혼기념일 신랑측 ${g("hw.g") || "-"} / 신부측 ${g("hw.b") || "-"}`; return base; }
      case "multi": return (Array.isArray(d["c." + it.id]) ? d["c." + it.id] : []).join(", ");
      case "bride": return [g("c.bride.how"), g("c.bride.with")].filter(Boolean).join(" · ");
      case "decl": { const v = DECLS.find((x) => x.id === d["decl.choice"]); if (!v) return ""; return v.title + (v.who === "parent" ? ` · ${g("decl.rel")} ${g("decl.name")}`.trimEnd() : ""); }
      case "blessing": return [g("b.rel"), g("b.name") && g("b.name") + "님"].filter(Boolean).join(" ");
      case "parents": return [g("c.parents"), g("n.parents")].filter(Boolean).join(" · ");
      case "speech": return [g("sp.name"), g("sp.rel") && `(${g("sp.rel")})`].filter(Boolean).join(" ");
      case "song": return [g("sg.name"), g("sg.rel") && `(${g("sg.rel")})`, g("sg.song")].filter(Boolean).join(" ");
      case "dance": return [g("dn.name"), g("dn.rel") && `(${g("dn.rel")})`].filter(Boolean).join(" ");
      case "video": return "영상은 '음원·파일'에서 올려 주세요";
      default: return "";
    }
  }
  /* 관리자용 — 식순 한 칸의 전체 내용 */
  function itemDetail(it, d) {
    const g = (k) => String(d[k] || "").trim();
    if (it.kind === "speech") return [g("sp.name") && "이름: " + g("sp.name"), g("sp.rel") && "관계: " + g("sp.rel"), g("sp.story") && "추억·소개: " + g("sp.story")].filter(Boolean).join("\n");
    if (it.kind === "song") return [g("sg.name") && "이름: " + g("sg.name"), g("sg.rel") && "관계: " + g("sg.rel"), g("sg.song") && "곡: " + g("sg.song"), g("sg.story") && "추억·소개: " + g("sg.story")].filter(Boolean).join("\n");
    if (it.kind === "dance") return [g("dn.name") && "이름·팀: " + g("dn.name"), g("dn.rel") && "관계: " + g("dn.rel"), g("dn.story") && "소개: " + g("dn.story")].filter(Boolean).join("\n");
    if (it.kind === "video") return [g("f.video_about") && "내용: " + g("f.video_about"), g("f.video_link") && "링크: " + g("f.video_link")].filter(Boolean).join("\n") || "파일·링크는 음원·파일 참고";
    return itemSummary(it, d);
  }

  /* 현재 화면에 보이는 필드인지 */
  function visible(f, d) { return !f.show || f.show(d); }

  /* 필수 누락 항목 계산 → [{section, item, label}] */
  function missing(d, files, couple) {
    const out = [];
    const has = (slot) => (files || []).some((f) => f.slot === slot);
    const blank = (k) => !String(d[k] || "").trim();
    [["info.groom_name", "신랑 이름"], ["info.groom_phone", "신랑 연락처"], ["info.bride_name", "신부 이름"], ["info.bride_phone", "신부 연락처"]]
      .forEach(([k, l]) => { if (blank(k)) out.push({ sec: "info", label: l }); });
    const list = orderList(d);
    const need = (it, k, l) => { if (blank(k)) out.push({ sec: "order", item: it.id, label: `${it.title} — ${l}` }); };
    list.forEach((it) => {
      switch (it.kind) {
        case "custom": { const c = (d["order.custom"] || []).find((x) => x.id === it.id); if (!c || !String(c.title || "").trim()) out.push({ sec: "order", item: it.id, label: "추가한 식순 — 이름" }); break; }
        case "choice": need(it, "c." + it.id, "선택"); break;
        case "multi": if (!(Array.isArray(d["c." + it.id]) && d["c." + it.id].length)) out.push({ sec: "order", item: it.id, label: `${it.title} — 선택` }); break;
        case "parents": need(it, "c.parents", "선택"); break;
        case "ring": need(it, "c.ring", "화동 여부"); if (d["c.ring"] === "화동 있음") { need(it, "ring.name", "화동 이름"); need(it, "ring.age", "화동 나이"); need(it, "ring.rel", "화동 관계"); need(it, "ring.sex", "화동 성별"); } break;
        case "bride": need(it, "c.bride.how", "등장 방식"); need(it, "c.bride.with", "함께 입장하는 분"); break;
        case "decl": need(it, "decl.choice", "문안 선택"); if (String(d["decl.choice"] || "").startsWith("p")) { need(it, "decl.rel", "낭독하실 분 관계"); need(it, "decl.name", "낭독하실 분 성함"); if (!has("declfile")) out.push({ sec: "files", item: "declfile", label: "성혼선언문 최종 파일" }); } break;
        case "blessing": need(it, "b.rel", "관계"); need(it, "b.name", "성함"); break;
        case "speech": need(it, "sp.name", "축사하시는 분 이름"); need(it, "sp.rel", "관계"); break;
        case "song": need(it, "sg.name", "축가하시는 분 이름"); need(it, "sg.song", "곡 제목"); break;
        case "dance": need(it, "dn.name", "축무하시는 분(팀) 이름"); break;
        case "video": if (!has("video") && blank("f.video_link")) out.push({ sec: "files", item: "video", label: "식중영상 파일 또는 링크" }); break;
        case "vow": if (!has("vowfile")) out.push({ sec: "files", item: "vowfile", label: "혼인서약서 최종 파일" }); break;
      }
    });
    musicSlots(d).forEach((m) => { if (!m.optional && !has(m.slot) && !d[`m.${m.slot}.none`]) out.push({ sec: "files", item: m.slot, label: `음원 — ${m.label}` }); });
    INTERVIEW.forEach((q) => {
      if (q.optional) return;
      if (q.pair) {
        if (blank(q.k + "_groom")) out.push({ sec: "interview", item: q.k, label: `인터뷰 — ${q.pair[0]}` });
        if (blank(q.k + "_bride")) out.push({ sec: "interview", item: q.k, label: `인터뷰 — ${q.pair[1]}` });
      } else if (blank(q.k)) out.push({ sec: "interview", item: q.k, label: `인터뷰 — ${q.q}` });
    });
    return out;
  }

  /* 링크에서 수정 가능한 마지막 날 = 예식일 3주 전 */
  function editDeadline(dateStr) {
    if (!dateStr) return null;
    const t = new Date(dateStr + "T00:00:00+09:00"); t.setDate(t.getDate() - 21); return t;
  }
  function pastDeadline(dateStr) { const t = editDeadline(dateStr); return !!t && Date.now() >= t.getTime() + 86400000; }
  function fmtDay(t) { return t ? `${t.getMonth() + 1}월 ${t.getDate()}일` : ""; }
  function fmtSize(n) { if (!n) return ""; if (n < 1024 * 1024) return Math.max(1, Math.round(n / 1024)) + "KB"; return (n / 1024 / 1024).toFixed(1) + "MB"; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function dday(dateStr) {
    if (!dateStr) return "";
    const t = new Date(dateStr + "T00:00:00+09:00"); const now = new Date();
    const today = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Seoul" })); today.setHours(0, 0, 0, 0);
    const diff = Math.round((t - today) / 86400000);
    return diff === 0 ? "D-DAY" : diff > 0 ? `D-${diff}` : `D+${-diff}`;
  }
  function fmtDate(dateStr) {
    if (!dateStr) return "";
    const d = new Date(dateStr + "T00:00:00+09:00");
    return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 (${"일월화수목금토"[d.getDay()]})`;
  }
  async function call(action, body) {
    const r = await fetch(WED_CONFIG.FN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: WED_CONFIG.ANON_KEY },
      body: JSON.stringify({ action, ...body }),
    });
    let j = {}; try { j = await r.json(); } catch (_) {}
    if (!r.ok) { const e = new Error(j.error || "연결이 원활하지 않아요. 잠시 후 다시 시도해 주세요."); e.status = r.status; throw e; }
    return j;
  }

  return { VOWS, DECLS, PARENT_ROLES, ORDER, MUSIC, KEEP, PINNED, EVENT_ITEM, orderList, removedItems, musicSlots, editDeadline, pastDeadline, fmtDay, itemSummary, itemDetail, BRIDE_A, BRIDE_B, INTERVIEW, EVENTS, MUSIC_LABELS, visible, missing, fmtSize, esc, dday, fmtDate, call };
})();
