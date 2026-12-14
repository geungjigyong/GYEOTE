/* 곁에 GYEOTE — 화면 동작 전용 JavaScript
   일반 문구: index.html / 디자인: css/style.css / 가격: js/config.js
   이 파일은 메뉴, 갤러리, 문의서, 견적 등의 기능을 담당합니다.
*/

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const money = n => Number(n).toLocaleString('ko-KR') + '원';
const base = () => SITE.promotionActive ? SITE.promotionPrice : SITE.regularPrice;
const escapeHTML = v => String(v).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
// 01. 가격 및 사업자 정보 표시
$$('[data-current-price]').forEach(e => e.textContent = base().toLocaleString('ko-KR'));
$$('[data-price-label]').forEach(e => e.textContent = SITE.promotionActive ? 'OPEN PROMOTION' : 'SIGNATURE RECEPTION');
$$('[data-regular-note]').forEach(e => e.textContent = SITE.promotionActive ? '출시 이후 예정 정상가 ' + money(SITE.regularPrice) : '한측 기본 대행 서비스');
$('[data-promo-text]').textContent = SITE.promotionActive ? '천안·아산 출장비 0원 · 오픈 프로모션 ' + money(base()) : '천안·아산 출장비 0원 · 시그니처 리셉션 ' + money(base());
$('#insurance-note').textContent = SITE.insuranceText;
if (!SITE.promotionActive) {
    $('.promo .eyebrow').textContent = 'SIGNATURE RECEPTION';
    $('.promo h2').textContent = '가장 소중한 날, 가장 든든한 곁에.';
    $('.promo p').textContent = '천안·아산 출장비 0원. 모든 고객에게 동일한 기본 서비스를 제공합니다.';
}
const biz = SITE.business;
$('#business-info').innerHTML = [['상호명', biz.name], ['대표자', biz.representative], ['사업자등록번호', biz.registration], ['주소', biz.address], ['전화', biz.phone], ['통신판매업 신고번호', biz.onlineSales], ['이메일', SITE.email], ['서비스 지역', SITE.region]].filter(v => v[1]).map(v => escapeHTML(v[0]) + ' : ' + escapeHTML(v[1])).join('<br>') + (!biz.registration ? '<br>사업자 상세 정보는 준비 중입니다.' : '');
// 02. 모바일 메뉴
const menu = $('.menu-toggle');
menu.addEventListener('click', () => { const open = $('#nav-links').classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기'); });
$$('#nav-links a').forEach(a => a.addEventListener('click', () => { $('#nav-links').classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', '메뉴 열기'); }));
// 03. 웨딩 포스터 갤러리
const posterHTML = (c) => `<div class="poster ${escapeHTML(c.className)}"><span class="ptop">THE WEDDING DAY</span><div class="poster-pic">${c.image ? `<img src="${escapeHTML(c.image)}" alt="${escapeHTML(c.name)} 포스터 사진" onerror="this.hidden=true;this.style.display='none'">` : ''}</div><div class="pname">${escapeHTML(c.title)}</div><span class="pdate">24 APRIL 2027 · EXAMPLE</span></div>`;
$('#poster-wall').innerHTML = Array.from({
    length: 6
}, (_, i) => posterHTML(COLLECTION[i % 2])).join('');
$('#collection').innerHTML = COLLECTION.map((c, i) => `<button type="button" data-poster="${i}" aria-label="${c.name} 디자인 확대">${posterHTML(c)}<span class="caption">${c.name} ↗</span></button>`).join('');
// 04. 유료 옵션 그래픽 및 목록
const optionArt = (type) => {
    let art = '';
    const card = (x, y, w, h, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect width="${w}" height="${h}" rx="1" fill="#fcf7ef" stroke="#ad9b8b"/><text x="${w / 2}" y="${h * .28}" text-anchor="middle" font-size="6" letter-spacing="1.5" fill="#987a72">GYEOTE</text><path d="M${w * .23} ${h * .75}H${w * .77}" stroke="#cbb9a8"/><text x="${w / 2}" y="${h * .54}" text-anchor="middle" font-family="Georgia" font-size="${Math.min(15, w * .15)}" fill="#76635b">${type === 'ticket' ? 'Meal Ticket' : type === 'card' ? 'Thank you' : type === 'invite' ? 'Our Wedding' : 'With love'}</text></g>`;
    switch (type) {
        case 'ticket':
            art = card(35, 51, 122, 65, -9) + card(125, 75, 122, 65, 8);
            break;
        case 'card':
            art = card(51, 20, 110, 145, -9) + card(146, 36, 91, 127, 9);
            break;
        case 'invite':
            art = '<path d="M31 70 135 15l117 57v83H31z" fill="#baa99b"/><path d="M31 70 143 132 252 72" fill="none" stroke="#8e796c"/>' + card(78, 22, 123, 131, 3);
            break;
        case 'web':
            art = '<rect x="99" y="10" width="83" height="162" rx="12" fill="#4f4945"/><rect x="104" y="16" width="73" height="150" rx="8" fill="#fcf7ef"/><rect x="114" y="36" width="53" height="59" fill="#c6b0a0"/><path d="M120 94q18-55 28 0m-9 0q14-63 23 0" fill="#e8d8c9"/><text x="140" y="116" font-family="Georgia" text-anchor="middle" font-size="11" fill="#8d7069">Thank you</text><path d="M119 130h43m-37 7h31" stroke="#b7a89a"/>';
            break;
        case 'mirror':
            art = '<path d="M90 163V63a50 50 0 0 1 100 0v100z" fill="#c2c4be" stroke="#aa9483" stroke-width="5"/><path d="M98 154V63a42 42 0 0 1 84 0v91z" fill="#e9e8df"/><path d="m105 140 60-95m-44 108 56-94" stroke="#fffdf9" stroke-width="7" opacity=".5"/><text x="140" y="91" font-size="16" font-family="Georgia" text-anchor="middle" fill="#8a7469">Welcome</text><text x="140" y="106" font-size="6" text-anchor="middle" fill="#8a7469">OUR WEDDING</text>';
            break;
        default: art = card(34, 21, 99, 139, -5) + card(149, 55, 93, 88, 9) + '<circle cx="220" cy="32" r="19" fill="#f9f3e8" stroke="#ad9b8b"/><text x="220" y="35" font-size="6" text-anchor="middle" fill="#987a72">GYEOTE</text>';
    }
    return `<svg viewBox="0 0 280 185" aria-hidden="true"><ellipse cx="140" cy="163" rx="110" ry="9" fill="#9a8474" opacity=".12"/>${art}</svg><span class="visual-tag">디자인 예시</span>`;
};
$('#options-grid').innerHTML = OPTIONS.map(o => `<article class="option"><div class="option-visual">${optionArt(o.art)}</div><div class="en">${o.en}</div><h3>${o.name}</h3><p>${o.desc}</p><div class="amount">${o.price === null ? '별도 견적' : money(o.price)}</div></article>`).join('');
$('#form-options').innerHTML = OPTIONS.map(o => `<label class="check-option"><input type="checkbox" name="options" value="${o.id}"><span>${o.name}</span><span>${o.price === null ? '별도 견적' : money(o.price)}</span></label>`).join('');
// 05. 갤러리 팝업 및 이용 안내
const dialog = $('#modal');
let activePoster = 0;
const showPoster = i => { activePoster = (i + COLLECTION.length) % COLLECTION.length; const c = COLLECTION[activePoster]; $('#modal-content').innerHTML = `<span class="eyebrow">Wedding poster collection / 0${activePoster + 1}</span><h3 id="modal-title">${c.name}</h3>${posterHTML(c)}<p>${c.sub}</p><p class="note">실제 고객 작업물이 아닌 디자인 예시입니다.</p><a class="btn small" href="#reservation" style="margin-top:15px" onclick="document.querySelector('#modal').close()">이 디자인 문의하기</a>`; $('#dialog-nav').hidden = false; if (!dialog.open)
    dialog.showModal(); };
$$('[data-poster]').forEach(b => b.addEventListener('click', () => showPoster(Number(b.dataset.poster))));
$('#prev-poster').addEventListener('click', () => showPoster(activePoster - 1));
$('#next-poster').addEventListener('click', () => showPoster(activePoster + 1));
$('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog)
    dialog.close(); });
const policies = {
    terms: ['이용 안내', '기본 상품은 한측 축의대, 대표 부부 2인, 180분 기준입니다. 일정과 최종 견적 및 계약은 별도 상담 후 확정됩니다. 운영 조건·결제 방식·책임 범위를 포함한 정식 이용약관은 공개 전 확정할 예정입니다.'], privacy: ['개인정보 안내', '이 페이지에서 작성한 문의 내용은 현재 브라우저 안에서만 처리하며 자체 서버에 저장하지 않습니다. 복사하거나 이메일·카카오톡으로 직접 전송할 경우 해당 서비스에 정보가 전달됩니다. 문의 목적으로 이름, 연락처, 예식 정보와 옵션을 사용합니다. 실제 상담 채널 연결 전에는 개인정보 보유 기간, 파기 방식, 처리 근거 등 정식 개인정보처리방침을 확정해야 합니다.'], refund: ['취소 및 환불 안내', '예약 취소 및 변경에 관한 정식 기준은 확정 전입니다. 계약 체결 전에 고객에게 취소·환불 조건을 명확히 안내하고 동의를 받은 후 진행합니다.']
};
$$('[data-policy]').forEach(b => b.addEventListener('click', () => { const p = policies[b.dataset.policy]; $('#modal-content').innerHTML = `<span class="eyebrow">GYEOTE / information</span><h3 id="modal-title">${p[0]}</h3><p>${p[1]}</p>`; $('#dialog-nav').hidden = true; dialog.showModal(); }));
// 06. 예약 문의 및 예상 견적
const form = $('#booking-form'), selected = () => OPTIONS.filter(o => form.querySelector(`input[name="options"][value="${o.id}"]`).checked), total = () => base() + selected().reduce((s, o) => s + (o.price || 0), 0);
function updateEstimate() { $('#estimate').textContent = money(total()); $('#form-result').classList.remove('show'); $('#send-actions').style.display = 'none'; $('#form-status').textContent = ''; }
form.addEventListener('input', updateEstimate);
updateEstimate();
if (SITE.kakaoUrl) {
    $$('[data-kakao]').forEach(a => { a.href = SITE.kakaoUrl; a.target = '_blank'; a.rel = 'noopener'; a.textContent = '카카오톡 상담'; });
    $('#send-kakao').href = SITE.kakaoUrl;
    $('#send-kakao').hidden = false;
}
if (SITE.email || SITE.kakaoUrl)
    $('#contact-notice').textContent = '문의 내용을 확인한 후 연결된 상담 채널을 통해 직접 전달해 주세요. 자동 접수나 예약 확정은 이루어지지 않습니다.';
function bookingText() { const f = new FormData(form); return ['[곁에 GYEOTE 예약 문의]', '예약자: ' + f.get('name'), '연락처: ' + f.get('phone'), '예식 일시: ' + f.get('date') + ' ' + f.get('time'), '지역: ' + f.get('region'), '예식장 / 홀: ' + f.get('venue'), '축의대: ' + f.get('side'), '예상 하객 수: ' + (f.get('guests') || '미정'), '옵션: ' + (selected().map(o => o.name + ' (' + (o.price === null ? '별도 견적' : money(o.price)) + ')').join(', ') || '없음'), '한측 기준 예상 견적: ' + money(total()), '추가 문의: ' + (f.get('message') || '없음'), '※ 천안·아산 출장비 0원 / 별도 견적, 양측, 타지역, 세금 등 최종 조건 상담 필요'].join('\n'); }
function prepare() { if (!form.reportValidity())
    return null; const str = bookingText(); $('#form-result').textContent = str; $('#form-result').classList.add('show'); $('#form-status').textContent = '문의 내용을 확인해 주세요. 아직 전송 또는 예약 확정되지 않았습니다.'; if (SITE.email) {
    const a = $('#send-email');
    a.hidden = false;
    a.href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent('곁에 예약 문의') + '&body=' + encodeURIComponent(str);
} if (SITE.email || SITE.kakaoUrl) {
    $('#send-actions').hidden = false;
    $('#send-actions').style.display = 'flex';
} return str; }
form.addEventListener('submit', e => { e.preventDefault(); prepare(); });
$('#copy-booking').addEventListener('click', async () => { const t = prepare(); if (!t)
    return; try {
    await navigator.clipboard.writeText(t);
    $('#form-status').textContent = '문의 내용을 복사했습니다. 상담 채널에 직접 붙여넣어 주세요.';
}
catch (e) {
    const ta = document.createElement('textarea');
    ta.value = t;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.append(ta);
    ta.select();
    let ok = false;
    try {
        ok = document.execCommand('copy');
    }
    catch (e) { }
    ta.remove();
    $('#form-status').textContent = ok ? '문의 내용을 복사했습니다.' : '자동 복사가 제한되었습니다. 아래 내용을 직접 선택하여 복사해 주세요.';
} });
