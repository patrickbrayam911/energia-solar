/**
 * Interface do simulador (TS puro, sem framework). Recalcula a cada mudança — sem botão "calcular".
 * A matemática fica em simulate.ts (testada); aqui só lê os campos e escreve os resultados.
 */
import { gsap } from '../motion/gsap';
import { site } from '../content/site';
import { BILL, DEFAULT_PROFILE, DEFAULT_REGION, type Profile, type Region } from '../content/simulator';
import { simulate } from './simulate';
import { integer, kwp, money, moneyHundreds, percent, yearsMonths } from './format';
import { billFromSlider, clampBill, sliderFromBill, SLIDER_STEPS } from './bill-scale';
import { whatsappLink } from './whatsapp';

const t = site.simulator;
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initSimulator(form: HTMLFormElement) {
  const billInput = form.querySelector<HTMLInputElement>('[data-sim-bill]')!;
  const range = form.querySelector<HTMLInputElement>('[data-sim-range]')!;
  const cta = form.querySelector<HTMLAnchorElement>('[data-sim-cta]')!;
  const live = form.querySelector<HTMLElement>('[data-sim-live]')!;
  const out = (key: string) => form.querySelector<HTMLElement>(`[data-out="${key}"]`)!;
  const checked = (name: string) => form.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`)!.value;

  // Lê o estado dos campos (o navegador pode restaurar valores ao voltar para a página).
  const state = {
    bill: clampBill(Number(billInput.value)),
    region: checked('region') as Region,
    profile: checked('profile') as Profile,
  };
  let shownMonthly = simulate(state).monthlySavings;
  let announceTimer: number | undefined;
  const counter = { value: shownMonthly };

  const syncRange = () => {
    const position = sliderFromBill(state.bill);
    range.value = String(position);
    range.setAttribute('aria-valuetext', money(state.bill));
    range.style.setProperty('--fill', `${(position / SLIDER_STEPS) * 100}%`);
  };

  const render = () => {
    const r = simulate(state);
    const monthly = out('monthly');

    // Contagem animada do valor em destaque.
    gsap.killTweensOf(counter);
    if (reduceMotion()) {
      monthly.textContent = money(r.monthlySavings);
    } else {
      counter.value = shownMonthly;
      gsap.to(counter, {
        value: r.monthlySavings,
        duration: 0.6,
        ease: 'power2.out',
        onUpdate: () => (monthly.textContent = money(counter.value)),
      });
    }
    shownMonthly = r.monthlySavings;

    const system = t.system(kwp(r.systemKwp), r.panels, integer(r.areaM2));
    out('ratio').textContent = t.ratio(percent(r.savingsRatio));
    out('savings25').textContent = money(r.savings25Years);
    out('payback').textContent = yearsMonths(r.paybackYears);
    out('system').textContent = system;
    out('investment').textContent = moneyHundreds(r.investment);
    out('co2').textContent = t.co2(integer(r.co2KgYear));

    cta.href = whatsappLink(
      t.whatsappMessage({
        bill: money(state.bill),
        region: state.region,
        profile: t.profiles[state.profile],
        system: `${kwp(r.systemKwp)} (${r.panels} ${r.panels === 1 ? 'painel' : 'painéis'})`,
      }),
    );

    // Leitor de tela: um resumo só depois que a pessoa para de mexer (evita falar a cada passo do slider).
    window.clearTimeout(announceTimer);
    announceTimer = window.setTimeout(() => {
      live.textContent = t.announce(money(r.monthlySavings), yearsMonths(r.paybackYears));
    }, 800);
  };

  // Digitando: recalcula se o número já está dentro dos limites; corrige ao sair do campo.
  billInput.addEventListener('input', () => {
    const value = Number(billInput.value);
    if (billInput.value === '' || value < BILL.min || value > BILL.max) return;
    state.bill = Math.round(value);
    syncRange();
    render();
  });
  billInput.addEventListener('change', () => {
    state.bill = clampBill(Number(billInput.value || BILL.default));
    billInput.value = String(state.bill);
    syncRange();
    render();
  });

  range.addEventListener('input', () => {
    state.bill = billFromSlider(Number(range.value));
    billInput.value = String(state.bill);
    syncRange();
    render();
  });

  form.addEventListener('change', (event) => {
    const input = event.target as HTMLInputElement;
    if (input.name === 'region') state.region = input.value as Region;
    if (input.name === 'profile') state.profile = input.value as Profile;
    if (input.type === 'radio') render();
  });

  // Enter no campo não recarrega a página.
  form.addEventListener('submit', (event) => event.preventDefault());

  billInput.value = String(state.bill);
  syncRange();
  // Valores restaurados pelo navegador ≠ padrão do HTML: atualiza os resultados.
  if (state.bill !== BILL.default || state.region !== DEFAULT_REGION || state.profile !== DEFAULT_PROFILE) render();
}
