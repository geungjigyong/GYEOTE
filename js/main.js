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
// 보험 안내 및 보안 문구는 index.html의 최종 작성 내용을 유지합니다.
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
if ($('#poster-wall')) $('#poster-wall').innerHTML = Array.from({
    length: 6
}, (_, i) => posterHTML(COLLECTION[i % 2])).join('');
if ($('#collection') && !$('#collection').children.length) $('#collection').innerHTML = COLLECTION.map((c, i) => `<button type="button" data-poster="${i}" aria-label="${c.name} 디자인 확대">${posterHTML(c)}<span class="caption">${c.name} ↗</span></button>`).join('');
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
if ($('#options-grid') && !$('#options-grid').hidden) $('#options-grid').innerHTML = OPTIONS.map(o => `<article class="option"><div class="option-visual">${optionArt(o.art)}</div><div class="en">${o.en}</div><h3>${o.name}</h3><p>${o.desc}</p><div class="amount">${o.price === null ? '별도 견적' : money(o.price)}</div></article>`).join('');
$('#form-options').innerHTML = OPTIONS.map(o => `<label class="check-option"><input type="checkbox" name="options" value="${o.id}"><span>${o.name}</span><span>${o.price === null ? '별도 견적' : money(o.price)}</span></label>`).join('');
// 05. 갤러리 팝업 및 이용 안내
const dialog = $('#modal');
let activePoster = 0;
const showPoster = i => { activePoster = (i + COLLECTION.length) % COLLECTION.length; const c = COLLECTION[activePoster]; $('#modal-content').innerHTML = `<span class="eyebrow">Wedding poster collection / 0${activePoster + 1}</span><h3 id="modal-title">${c.name}</h3>${posterHTML(c)}<p>${c.sub}</p><p class="note">실제 고객 작업물이 아닌 디자인 예시입니다.</p><a class="btn small" href="#reservation" style="margin-top:15px" onclick="document.querySelector('#modal').close()">이 디자인 문의하기</a>`; $('#dialog-nav').hidden = false; if (!dialog.open)
    dialog.showModal(); };
$$('[data-poster]').forEach(b => b.addEventListener('click', () => showPoster(Number(b.dataset.poster))));
// 직접 등록한 갤러리 이미지는 그대로 유지하고 클릭/키보드로 확대합니다.
$$('#collection > img').forEach((img, i) => {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    if (!img.alt) img.alt = `웨딩 포스터 갤러리 ${i + 1}`;
    img.setAttribute('aria-label', img.alt + ' 확대');
    img.style.cursor = 'zoom-in';
    const openImage = () => {
        const content = $('#modal-content');
        content.replaceChildren();
        const heading = document.createElement('h3');
        heading.id = 'modal-title';
        heading.textContent = img.alt;
        const enlarged = document.createElement('img');
        enlarged.src = img.currentSrc || img.src;
        enlarged.alt = img.alt;
        enlarged.style.cssText = 'display:block;width:100%;max-height:72vh;object-fit:contain;';
        content.append(heading, enlarged);
        $('#dialog-nav').hidden = true;
        if (!dialog.open) dialog.showModal();
    };
    img.addEventListener('click', openImage);
    img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openImage(); } });
});
$('#prev-poster').addEventListener('click', () => showPoster(activePoster - 1));
$('#next-poster').addEventListener('click', () => showPoster(activePoster + 1));
$('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog)
    dialog.close(); });
const policies = {
    terms: ['이용 안내', '기본 상품은 한측 축의대, 대표 부부 2인, 180분 기준입니다. 일정과 최종 견적 및 계약은 별도 상담 후 확정됩니다. 운영 조건·결제 방식·책임 범위를 포함한 정식 이용약관은 공개 전 확정할 예정입니다.'], privacy: ['개인정보 안내', '예약 가능 일정 확인, 견적 및 상담을 위해 성함, 연락처, 예식 일시·지역·장소, 희망 축의대, 해당 측 예상 하객 수를 필수로 수집하며, 선택 옵션과 기타 문의는 선택 항목입니다. 문의는 Netlify Forms에 저장되고 운영자 이메일로 전달됩니다. 서비스 제공 과정에서 국외 처리가 발생할 수 있습니다. 미계약 문의는 상담 종료 후 90일 이내 삭제하는 것을 원칙으로 하며, 계약이 체결된 경우 계약 이행 및 관계 법령에 따라 필요한 기간 보관합니다. 필수 정보 수집·이용 동의를 거부할 수 있으나, 동의하지 않으면 이 양식으로 문의를 접수할 수 없습니다. 기타 문의란에는 주민등록번호, 계좌번호 등 불필요한 개인정보를 입력하지 마세요.'], refund: ['취소 및 환불 안내', '예약 취소 및 변경에 관한 정식 기준은 확정 전입니다. 계약 체결 전에 고객에게 취소·환불 조건을 명확히 안내하고 동의를 받은 후 진행합니다.']
};
$$('[data-policy]').forEach(b => b.addEventListener('click', () => { const p = policies[b.dataset.policy]; $('#modal-content').innerHTML = `<span class="eyebrow">GYEOTE / information</span><h3 id="modal-title">${p[0]}</h3><p>${p[1]}</p>`; $('#dialog-nav').hidden = true; dialog.showModal(); }));
// 06. 예약 문의 및 예상 견적 (Netlify Forms)
// 이메일 알림 수신자: Netlify > Forms > Submission notifications에서 설정합니다.
const form = $('#booking-form');
const submitButton = $('#submit-booking');
const status = $('#form-status');
const result = $('#form-result');
let sending = false;
let sent = false;
const phoneInput = form.elements.namedItem('phone');
const requiredNote = $('#booking-required-note');
const requiredTextFields = ['name', 'region', 'venue'].map(name => form.elements.namedItem(name));

// 연락처는 숫자만 유지합니다. 붙여넣은 공백·하이픈도 제거합니다.
function normalizePhone() {
    const raw = phoneInput.value;
    const clean = raw.replace(/[^0-9]/g, '').slice(0, 11);
    if (raw !== clean) {
        const cursor = phoneInput.selectionStart;
        phoneInput.value = clean;
        if (cursor !== null) {
            const next = raw.slice(0, cursor).replace(/[^0-9]/g, '').length;
            phoneInput.setSelectionRange(Math.min(next, clean.length), Math.min(next, clean.length));
        }
    }
}
function validateBooking() {
    normalizePhone();
    requiredTextFields.forEach(el => {
        el.setCustomValidity(el.value && !el.value.trim() ? '공백이 아닌 내용을 입력해 주세요.' : '');
    });
    // validity 상태만 검사하여 입력 중 브라우저 경고창이 뜨지 않도록 합니다.
    return [...form.elements].every(el => !el.willValidate || el.validity.valid);
}
function syncSubmitButton() {
    if (sending) { submitButton.disabled = true; return; }
    const valid = validateBooking();
    submitButton.disabled = sent || !valid;
    requiredNote.hidden = valid || sent;
}
const selected = () => OPTIONS.filter(o => form.querySelector(`input[name="options"][value="${o.id}"]`)?.checked);
const total = () => base() + selected().reduce((sum, o) => sum + (o.price || 0), 0);
const optionText = () => selected().map(o => `${o.name} (${o.price === null ? '별도 견적' : money(o.price)})`).join(', ') || '없음';
const estimateText = () => money(total()) + (selected().some(o => o.price === null) ? ' + 별도 견적' : '');
function updateEstimate() {
    $('#estimate').textContent = estimateText();
    form.elements.namedItem('estimated-price').value = estimateText();
}
function handleBookingInput() {
    if (sending) return;
    sent = false;
    updateEstimate();
    submitButton.textContent = '예약 문의 접수하기';
    result.classList.remove('show');
    status.textContent = '';
    syncSubmitButton();
}
form.addEventListener('input', handleBookingInput);
form.addEventListener('change', handleBookingInput);
window.addEventListener('pageshow', syncSubmitButton);
updateEstimate();
if (SITE.kakaoUrl) {
    $$('[data-kakao]').forEach(a => { a.href = SITE.kakaoUrl; a.target = '_blank'; a.rel = 'noopener'; a.textContent = '카카오톡 상담'; });
}
function bookingText() {
    const f = new FormData(form);
    return ['[곁에 GYEOTE 예약 문의]', '예약자: ' + f.get('name'), '연락처: ' + f.get('phone'), '예식 일시: ' + f.get('date') + ' ' + f.get('time'), '지역: ' + f.get('region'), '예식장 / 홀: ' + f.get('venue'), '축의대: ' + f.get('side'), '예상 하객 수: ' + (f.get('guests') || '미정'), '옵션: ' + optionText(), '한 측 기준 예상 견적: ' + estimateText(), '추가 문의: ' + (f.get('message') || '없음'), '※ 최종 견적 및 예약은 상담 후 확정'].join('\n');
}
// 이메일 본문용: 개별 영문 필드를 3개 한글 항목으로 묶어 전송합니다.
// 메일 제목은 Netlify Notifications에 설정된 제목을 사용합니다.
function compactBookingData(f) {
    const val = key => String(f.get(key) || '').trim();
    const single = key => val(key).replace(/\s+/g, ' ');
    const rawPhone = single('phone');
    const digits = rawPhone.replace(/[^0-9]/g, '');
    const phone = /^010[0-9]{8}$/.test(digits) && /^[0-9\s()-]+$/.test(rawPhone)
        ? digits.replace(/^(010)(\d{4})(\d{4})$/, '$1-$2-$3') : rawPhone;
    const date = single('date');
    const parts = date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    const dateLabel = parts ? `${parts[1]}. ${parts[2]}. ${parts[3]}. (${['일','월','화','수','목','금','토'][new Date(date + 'T00:00:00Z').getUTCDay()]})` : date;
    const options = selected();
    const optionsLabel = !options.length ? '없음' : options.every(o => o.price === null)
        ? options.map(o => o.name).join(', ') + ' (모두 별도 견적)' : optionText();
    const data = new URLSearchParams();
    data.set('form-name', 'gyeote-booking');
    data.set('bot-field', val('bot-field'));
    data.set('01. 예약자 정보', [
        '성함 : ' + single('name'),
        '연락처 : ' + phone
    ].join('\n'));
    data.set('02. 예식 정보', [
        '예식 일시 : ' + dateLabel + ' ' + single('time'),
        '예식 지역 : ' + single('region'),
        '예식장 : ' + single('venue'),
        '희망 축의대 : ' + single('side'),
        '예상 하객 수 : ' + (single('guests') ? single('guests') + '명' : '미정')
    ].join('\n'));
    data.set('03. 서비스 및 문의', [
        '예상 견적 : ' + estimateText(),
        '추가 옵션 : ' + optionsLabel,
        '기타 문의 : ' + (val('message') || '없음'),
        '개인정보 수집 및 이용 : ' + val('consent')
    ].join('\n'));
    return data;
}
form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending || sent) return;
    if (!validateBooking() || !form.reportValidity()) {
        syncSubmitButton();
        form.reportValidity();
        return;
    }
    if (location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]', '0.0.0.0'].includes(location.hostname)) {
        status.textContent = '현재는 로컬 미리보기입니다. 실제 접수와 이메일 알림은 Netlify 배포 주소에서 테스트해 주세요.';
        return;
    }
    updateEstimate();
    const data = compactBookingData(new FormData(form));
    const fields = [...form.querySelectorAll('input:not([type="hidden"]), select, textarea, button')].filter(el => !el.disabled);
    sending = true;
    fields.forEach(el => { el.disabled = true; });
    form.setAttribute('aria-busy', 'true');
    submitButton.textContent = '접수 중…';
    result.classList.remove('show');
    status.textContent = '예약 문의를 전송하고 있습니다.';
    try {
        const response = await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: data.toString()
        });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        sent = true;
        status.textContent = '예약 문의 전송이 완료되었습니다.';
        result.textContent = '곁에에 문의해 주셔서 감사합니다. 남겨주신 연락처로 상담을 안내드리겠습니다. 문의 접수는 예약 확정이 아닙니다.';
        result.classList.add('show');
        form.reset();
        updateEstimate();
    } catch (error) {
        status.textContent = '전송 결과를 확인하지 못했습니다. 잠시 후 다시 시도해 주세요. 이미 접수되었을 수도 있으니 중복 문의에 유의해 주세요.';
        result.textContent = '입력 내용은 그대로 유지됩니다. 문제가 계속되면 문의 내용을 복사해 주세요.';
        result.classList.add('show');
    } finally {
        sending = false;
        form.removeAttribute('aria-busy');
        fields.forEach(el => { el.disabled = false; });
        submitButton.textContent = sent ? '문의 접수 완료' : '예약 문의 접수하기';
        syncSubmitButton();
    }
});
$('#copy-booking').addEventListener('click', async () => {
    if (sending) return;
    validateBooking();
    if (!form.reportValidity()) return;
    const text = bookingText();
    result.textContent = text;
    result.classList.add('show');
    try {
        await navigator.clipboard.writeText(text);
        status.textContent = '문의 내용을 복사했습니다. 아직 접수되지 않았습니다.';
    } catch (error) {
        status.textContent = '자동 복사가 제한되었습니다. 아래 내용을 직접 선택해 복사해 주세요.';
    }
});

// 필수 항목 입력 및 개인정보 동의가 완료된 경우에만 활성화
syncSubmitButton();


