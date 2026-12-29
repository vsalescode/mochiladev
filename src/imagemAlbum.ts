import { ehBrilhante, monograma, type Figurinha } from "./figurinhas";

const AMARELO = "#ffc91f";
const TINTA = "#1b1450";
const METAL = ["#c9f5e9", "#ffffff", "#f7c4e6", "#c8d4ff", "#fff6c0", "#b8f0ff", "#e6c8ff"];
const GIROS = [-1.6, 0.8, 1.7, -0.6, 0];

const fonte = (px: number) => `900 expanded ${px}px Archivo, sans-serif`;

/** Desenha a imagem do post (1200 x 1200): a página do álbum com todas as figurinhas da trilha. */
export async function desenharAlbum(tela: HTMLCanvasElement, nome: string, figurinhas: Figurinha[]) {
  const c = tela.getContext("2d");
  if (!c) return;
  try {
    await document.fonts.load(fonte(40));
  } catch {
    // segue com a fonte reserva
  }

  c.fillStyle = AMARELO;
  c.fillRect(0, 0, 1200, 1200);
  c.fillStyle = TINTA;
  let corpo = 104;
  c.font = fonte(corpo);
  while (c.measureText(nome).width > 1060) c.font = fonte((corpo -= 4));
  c.fillText(nome, 70, 178);
  c.font = fonte(44);
  c.fillText("Roteiro de estudos concluído", 70, 244);
  c.font = fonte(34);
  c.fillText("Benefícios reunidos no MochilaDev", 70, 1140);

  const area = { x: 70, y: 296, w: 1060, h: 770 };
  const vao = 22;
  const { colunas, linhas, w } = melhorGrade(figurinhas.length, area.w, area.h, vao);
  const h = w / 0.75;
  const topo = area.y + (area.h - (h * linhas + vao * (linhas - 1))) / 2;

  figurinhas.forEach((f, i) => {
    const x = area.x + (i % colunas) * (w + vao);
    const y = topo + Math.floor(i / colunas) * (h + vao);
    c.save();
    c.translate(x + w / 2, y + h / 2);
    c.rotate((GIROS[i % GIROS.length] * Math.PI) / 180);
    c.translate(-w / 2, -h / 2);
    desenharFigurinha(c, f, w, h);
    c.restore();
  });
}

/** Número de colunas que deixa as figurinhas (3:4) no maior tamanho possível. */
function melhorGrade(total: number, largura: number, altura: number, vao: number) {
  let melhor = { colunas: 1, linhas: total, w: 0 };
  for (let colunas = 1; colunas <= total; colunas++) {
    const linhas = Math.ceil(total / colunas);
    const w = Math.min((largura - vao * (colunas - 1)) / colunas, ((altura - vao * (linhas - 1)) / linhas) * 0.75);
    if (w > melhor.w) melhor = { colunas, linhas, w };
  }
  return melhor;
}

function desenharFigurinha(c: CanvasRenderingContext2D, f: Figurinha, w: number, h: number) {
  c.shadowColor = "rgba(84,56,0,.35)";
  c.shadowBlur = 16;
  c.shadowOffsetY = 7;
  c.fillStyle = "#fff";
  c.fillRect(0, 0, w, h);
  c.shadowColor = "transparent";

  const margem = w * 0.05;
  c.beginPath();
  c.rect(margem, margem, w - 2 * margem, h - 2 * margem);
  c.clip();
  if (ehBrilhante(f)) {
    const metal = c.createLinearGradient(0, 0, w, h);
    METAL.forEach((cor, i) => metal.addColorStop(i / (METAL.length - 1), cor));
    c.fillStyle = metal;
  } else {
    c.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(`--c-${f.categoria}`).trim();
  }
  c.fillRect(0, 0, w, h);

  c.fillStyle = ehBrilhante(f) ? TINTA : "#fff";
  c.globalAlpha = 0.24;
  c.font = fonte(w * 0.62);
  c.fillText(monograma(f.nome), w * 0.08, h * 0.7);
  c.globalAlpha = 1;
  c.font = fonte(w * 0.2);
  c.fillText(f.numero, w * 0.11, h * 0.22);

  const { linhas, corpo } = quebrarTexto(c, f.nome, w * 0.8, w * 0.12);
  linhas.forEach((linha, i) => c.fillText(linha, w * 0.11, h * 0.91 - (linhas.length - 1 - i) * corpo * 1.05));
}

/** Quebra o texto em linhas, diminuindo a letra até a maior palavra caber. */
function quebrarTexto(c: CanvasRenderingContext2D, texto: string, largura: number, corpo: number) {
  const palavras = texto.split(" ");
  c.font = fonte(corpo);
  while (palavras.some((p) => c.measureText(p).width > largura)) c.font = fonte((corpo *= 0.92));
  const linhas: string[] = [];
  for (const palavra of palavras) {
    const junto = `${linhas.at(-1)} ${palavra}`;
    if (linhas.length && c.measureText(junto).width <= largura) linhas[linhas.length - 1] = junto;
    else linhas.push(palavra);
  }
  return { linhas, corpo };
}
