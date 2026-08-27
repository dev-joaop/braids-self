// ============================================
// HEADER — encolhe ao rolar
// ============================================
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
});

// ============================================
// MENU MOBILE
// ============================================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
});

navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
});

// ============================================
// SCROLL REVEAL
// ============================================
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

// ============================================
// GALERIA
// ============================================
const galleryItems = [
    { cat: 'box-braids', label: 'Box Braids', tag: 'Médias · clássicas', img: 'braids-self-imagens/box-braids.jpg' },
    { cat: 'box-braids', label: 'Box Braids longas', tag: 'Volume extra', img: 'braids-self-imagens/box-braids-longo.png' },
    { cat: 'knotless', label: 'Knotless boho', tag: 'Com cachinhos', img: 'braids-self-imagens/knotless--boho.jpg' },
    { cat: 'knotless', label: 'Knotless clássica', tag: 'Raiz leve', img: 'braids-self-imagens/knotless-classica.jpg' },
    { cat: 'nago', label: 'Nagô rasteirinha', tag: 'Design geométrico', img: 'braids-self-imagens/nago-rast.jpg' },
    { cat: 'nago', label: 'Nagô com risco', tag: 'Estilo clássico', img: 'braids-self-imagens/nago-trança-com-risco.jpg' },
    { cat: 'twist', label: 'Twist senegalês', tag: 'Torção dupla', img: 'braids-self-imagens/twist-senegales.jpg' },
    { cat: 'twist', label: 'Twist curto', tag: 'Prático no dia a dia', img: 'braids-self-imagens/twist-curto.jpg' },
    { cat: 'fulani', label: 'Fulani com contas', tag: 'Estilo tribal', img: 'braids-self-imagens/fulani-com-contas.jpg' },
    { cat: 'fulani', label: 'Fulani clássica', tag: 'Trança central', img: 'braids-self-imagens/fulani-classica.jpg' },
    { cat: 'infantil', label: 'Trança infantil', tag: 'Delicada e confortável', img: 'braids-self-imagens/trança-infantil.jpg' },
    { cat: 'infantil', label: 'Coques com tranças', tag: 'Para o dia a dia escolar', img: 'braids-self-imagens/coques-com-tranças.jpg' },
];

const galleryGrid = document.getElementById('galleryGrid');

function renderGallery(filter) {
    galleryGrid.innerHTML = '';
    const items = filter === 'todas' ? galleryItems : galleryItems.filter(i => i.cat === filter);
    items.forEach((item, i) => {
        const card = document.createElement('div');
        card.className = 'gallery-card';
        card.style.animationDelay = `${i * 0.05}s`;
        card.innerHTML = `
            <div class="gallery-thumb">
                <img src="${item.img}" alt="${item.label}">
            </div>
            <div class="gallery-info">
                <h4>${item.label}</h4>
                <span>${item.tag}</span>
            </div>`;
        galleryGrid.appendChild(card);
        requestAnimationFrame(() => card.classList.add('show'));
    });
}

renderGallery('todas');

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderGallery(btn.dataset.filter);
    });
});

// ============================================
// CALENDÁRIO DE AGENDAMENTO
// ============================================
// Datas já ocupadas (exemplo — substitua pela integração real de agenda)
const BLOCKED_DATES = {
    // 'YYYY-M-D': ['lista de horários já ocupados nesse dia']
};

const HORARIOS_PADRAO = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

function seedExampleBookings() {
    const today = new Date();
    for (let i = 1; i <= 20; i++) {
        const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
        if (d.getDay() === 1) continue; // salão fechado às segundas
        const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
        if (i % 4 === 0) {
            BLOCKED_DATES[key] = [...HORARIOS_PADRAO]; // dia totalmente cheio
        } else if (i % 3 === 0) {
            BLOCKED_DATES[key] = ['09:00', '10:00', '14:00']; // parcialmente ocupado
        }
    }
}
seedExampleBookings();

let calDate = new Date();
let selectedDate = null; 
let selectedTime = null;

const calDaysEl = document.getElementById('calDays');
const calMonthLabel = document.getElementById('calMonthLabel');
const slotsGrid = document.getElementById('slotsGrid');
const slotsLabel = document.getElementById('slotsLabel');
const bookingSummary = document.getElementById('bookingSummary');

const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

function isPast(date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
}

function renderCalendar() {
    const year = calDate.getFullYear();
    const month = calDate.getMonth();
    calMonthLabel.textContent = `${MESES[month]} de ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    calDaysEl.innerHTML = '';

    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement('div');
        empty.className = 'cal-day empty';
        calDaysEl.appendChild(empty);
    }

    for (let d = 1; d <= daysInMonth; d++) {
        const date = new Date(year, month, d);
        const key = `${year}-${month}-${d}`;
        const dayEl = document.createElement('div');
        dayEl.className = 'cal-day';
        dayEl.textContent = d;

        const fullyBooked = BLOCKED_DATES[key] && BLOCKED_DATES[key].length >= HORARIOS_PADRAO.length;
        const isMonday = date.getDay() === 1;

        if (isPast(date)) {
            dayEl.classList.add('past');
        } else if (fullyBooked || isMonday) {
            dayEl.classList.add('blocked');
        } else {
            dayEl.addEventListener('click', () => selectDate(date, dayEl));
        }

        if (selectedDate && selectedDate.getTime() === date.getTime()) {
            dayEl.classList.add('selected');
        }

        calDaysEl.appendChild(dayEl);
    }
}

function selectDate(date, el) {
    document.querySelectorAll('.cal-day.selected').forEach(e => e.classList.remove('selected'));
    el.classList.add('selected');
    selectedDate = date;
    selectedTime = null;
    renderSlots();
    updateSummary();
}

function renderSlots() {
    slotsGrid.innerHTML = '';
    if (!selectedDate) {
        slotsLabel.textContent = 'Selecione uma data para ver os horários';
        return;
    }
    const key = `${selectedDate.getFullYear()}-${selectedDate.getMonth()}-${selectedDate.getDate()}`;
    const taken = BLOCKED_DATES[key] || [];
    slotsLabel.textContent = 'Horários disponíveis';

    HORARIOS_PADRAO.forEach(hora => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'slot-btn';
        btn.textContent = hora;
        if (taken.includes(hora)) {
            btn.classList.add('taken');
            btn.disabled = true;
        } else {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.slot-btn.selected').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                selectedTime = hora;
                updateSummary();
            });
        }
        slotsGrid.appendChild(btn);
    });
}

function updateSummary() {
    if (selectedDate && selectedTime) {
        const dataFmt = selectedDate.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
        bookingSummary.textContent = `Selecionado: ${dataFmt} às ${selectedTime}`;
    } else if (selectedDate) {
        const dataFmt = selectedDate.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
        bookingSummary.textContent = `Data: ${dataFmt} — escolha um horário`;
    } else {
        bookingSummary.textContent = 'Nenhuma data selecionada ainda.';
    }
}

document.getElementById('prevMonth').addEventListener('click', () => {
    calDate.setMonth(calDate.getMonth() - 1);
    renderCalendar();
});

document.getElementById('nextMonth').addEventListener('click', () => {
    calDate.setMonth(calDate.getMonth() + 1);
    renderCalendar();
});

renderCalendar();

// ============================================
// FORMULÁRIO — envia agendamento pelo WhatsApp
// ============================================
const bookingForm = document.getElementById('bookingForm');
const formMsg = document.getElementById('formMsg');
const NUMERO_WHATSAPP = '5511980942679'; // substitua pelo número real do salão

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!selectedDate || !selectedTime) {
        formMsg.textContent = 'Selecione uma data e um horário no calendário antes de continuar.';
        return;
    }

    const nome = document.getElementById('nome').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const servico = document.getElementById('servico').value;
    const obs = document.getElementById('obs').value.trim();

    const dataFmt = selectedDate.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });

    let mensagem = `Olá! Gostaria de agendar um horário no Braids Self.\n\n`;
    mensagem += `Nome: ${nome}\n`;
    mensagem += `Telefone: ${telefone}\n`;
    mensagem += `Estilo: ${servico}\n`;
    mensagem += `Data: ${dataFmt}\n`;
    mensagem += `Horário: ${selectedTime}\n`;
    if (obs) mensagem += `Observações: ${obs}\n`;

    const link = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

    formMsg.textContent = 'Abrindo o WhatsApp para confirmar seu agendamento...';
    window.open(link, '_blank');
});
