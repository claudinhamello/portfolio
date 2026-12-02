import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';

/** Ângulo entre um card e o próximo. Com 28°, dois vizinhos de cada lado ainda mostram a frente
    e o terceiro já está de costas: é ali, invisível, que o loop emenda o 07 no 01. */
const PASSO_GRAUS = 28;
/** Raio do cilindro, em larguras de card */
const RAIO = 2.2;
const OPACIDADES = [1, 0.6, 0.3, 0];
const DURACAO_MS = 650;
/** Quanto o dedo precisa andar na horizontal para virar arrasto (antes disso, é toque ou rolagem) */
const LIMIAR_PX = 6;

const prefereMenosMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const suaviza = (t: number) => 1 - Math.pow(1 - t, 3);

/** Roda 3D: posição, arrasto, encaixe e loop. Escreve só transform e opacity (e o z-index) nos cards. */
export function useRoda(total: number, aoGirar: () => void) {
  const [frente, setFrente] = useState(0);
  // Último card que chegou à frente (o dono da faixa de ferramentas) e a fase da troca de pílulas
  const [naFaixa, setNaFaixa] = useState(0);
  const [fase, setFase] = useState<'parada' | 'espera' | 'entra'>('parada');
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  // Posição contínua e sem limite: 7 equivale a 0, -1 equivale a 6
  const pos = useRef(0);
  const destino = useRef(0);
  const ultimoNaFrente = useRef(0);
  const quadro = useRef(0);
  const largura = useRef(0);
  const arrasto = useRef<{ id: number; x: number; y: number; posInicial: number; ativo: boolean; ultimoX: number; ultimoT: number; vel: number } | null>(null);
  const arrastou = useRef(false);

  const indice = useCallback((p: number) => ((Math.round(p) % total) + total) % total, [total]);
  /** Distância até a frente pelo caminho mais curto, entre -total/2 e total/2 */
  const distancia = useCallback((i: number, p: number) => {
    const d = i - p;
    return d - Math.round(d / total) * total;
  }, [total]);

  const desenhar = useCallback(() => {
    const raio = largura.current * RAIO;
    cards.current.forEach((el, i) => {
      if (!el) return;
      const d = distancia(i, pos.current);
      const abs = Math.abs(d);
      const base = Math.min(Math.floor(abs), OPACIDADES.length - 2);
      const opacidade = Math.max(0, OPACIDADES[base] + (OPACIDADES[base + 1] - OPACIDADES[base]) * (abs - base));
      el.style.transform = `translateZ(${-raio}px) rotateY(${d * PASSO_GRAUS}deg) translateZ(${raio}px)`;
      el.style.opacity = String(opacidade);
      el.style.zIndex = String(10 - Math.round(abs * 2));
      // Faces: a da frente aparece conforme o card chega; a lateral só some quando está toda coberta
      const daFrente = Math.max(0, 1 - abs);
      const [lado, face] = el.children as unknown as HTMLElement[];
      face.style.opacity = String(daFrente);
      lado.style.opacity = daFrente === 1 ? '0' : '1';
      el.style.pointerEvents = opacidade < 0.05 ? 'none' : '';
    });
  }, [distancia]);

  useLayoutEffect(() => {
    const el = cards.current[0];
    if (!el) return;
    const medir = () => {
      largura.current = el.offsetWidth;
      desenhar();
    };
    medir();
    const obs = new ResizeObserver(medir);
    obs.observe(el);
    return () => obs.disconnect();
  }, [desenhar]);

  useEffect(() => () => cancelAnimationFrame(quadro.current), []);

  const girarPara = useCallback((alvo: number) => {
    cancelAnimationFrame(quadro.current);
    aoGirar();
    destino.current = alvo;
    const i = indice(alvo);
    const novo = i !== ultimoNaFrente.current;
    setFrente(i);

    if (prefereMenosMovimento()) {
      pos.current = alvo;
      ultimoNaFrente.current = i;
      setNaFaixa(i);
      setFase('parada');
      desenhar();
      return;
    }

    setFase((f) => (novo ? 'espera' : f === 'espera' ? 'entra' : f));
    const de = pos.current;
    let inicio = 0;
    const passo = (agora: number) => {
      inicio ||= agora;
      const t = Math.min(1, (agora - inicio) / DURACAO_MS);
      pos.current = de + (alvo - de) * suaviza(t);
      desenhar();
      if (t < 1) {
        quadro.current = requestAnimationFrame(passo);
        return;
      }
      ultimoNaFrente.current = i;
      if (!novo) return;
      setNaFaixa(i);
      setFase('entra');
    };
    quadro.current = requestAnimationFrame(passo);
  }, [aoGirar, desenhar, indice]);

  const mover = useCallback((delta: number) => girarPara(destino.current + delta), [girarPara]);

  const aoSoltar = (e: PointerEvent) => {
    const a = arrasto.current;
    if (!a || a.id !== e.pointerId) return;
    arrasto.current = null;
    if (!a.ativo) return;
    // Um empurrão rápido conta como se o dedo tivesse andado um pouco mais (no máximo meio card)
    const parado = e.type !== 'pointerup' || e.timeStamp - a.ultimoT > 80;
    const impulso = parado ? 0 : Math.max(-0.5, Math.min(0.5, (-a.vel * 140) / pxPorCard()));
    girarPara(Math.round(pos.current + impulso));
  };

  const pxPorCard = () => largura.current * RAIO * Math.sin((PASSO_GRAUS * Math.PI) / 180);

  const eventos = {
    onPointerDown: (e: PointerEvent) => {
      arrastou.current = false;
      if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
      arrasto.current = {
        id: e.pointerId, x: e.clientX, y: e.clientY, posInicial: 0, ativo: false,
        ultimoX: e.clientX, ultimoT: e.timeStamp, vel: 0,
      };
    },
    onPointerMove: (e: PointerEvent) => {
      const a = arrasto.current;
      if (!a || a.id !== e.pointerId) return;
      // Botão solto fora da roda antes de virar arrasto
      if (e.buttons === 0) {
        aoSoltar(e);
        return;
      }
      if (!a.ativo) {
        const dx = e.clientX - a.x;
        if (Math.abs(dx) < LIMIAR_PX || Math.abs(dx) <= Math.abs(e.clientY - a.y)) return;
        // Virou arrasto: só agora captura o ponteiro, para não roubar o toque nas pílulas
        a.ativo = true;
        a.x = a.ultimoX = e.clientX;
        a.ultimoT = e.timeStamp;
        a.posInicial = pos.current;
        arrastou.current = true;
        cancelAnimationFrame(quadro.current);
        aoGirar();
        e.currentTarget.setPointerCapture(e.pointerId);
        return;
      }
      const dt = e.timeStamp - a.ultimoT;
      if (dt > 0) {
        a.vel = 0.6 * ((e.clientX - a.ultimoX) / dt) + 0.4 * a.vel;
        a.ultimoX = e.clientX;
        a.ultimoT = e.timeStamp;
      }
      pos.current = a.posInicial - (e.clientX - a.x) / pxPorCard();
      destino.current = Math.round(pos.current);
      setFrente(indice(pos.current));
      desenhar();
    },
    onPointerUp: aoSoltar,
    onPointerCancel: aoSoltar,
    // No toque, o card tem a captura implícita e a perde para a roda quando o arrasto começa: esse aviso não é um "soltar"
    onLostPointerCapture: (e: PointerEvent) => {
      if (e.target === e.currentTarget) aoSoltar(e);
    },
    // O clique que o navegador dispara ao fim de um arrasto não conta
    onClickCapture: (e: MouseEvent) => {
      if (!arrastou.current) return;
      arrastou.current = false;
      e.stopPropagation();
      e.preventDefault();
    },
  };

  return {
    frente,
    naFaixa,
    fase,
    mover,
    trazerParaFrente: (i: number) => mover(distancia(i, destino.current)),
    refCard: (i: number) => (el: HTMLLIElement | null) => {
      cards.current[i] = el;
    },
    eventos,
  };
}
