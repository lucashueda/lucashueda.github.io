---
layout: post
title: Brazilian Portuguese Speech Datasets
date: 2026-05-17 12:00:00 -0300
image: aitmp.png
image_bg: speech_bg.jpeg
type: speech
tags: [speech, dataset]
demo: https://www.youtube.com/watch?v=W_EPr3_cpdc&list=RDW_EPr3_cpdc&start_radio=1
---

> **📅 Modified at: December 11, 2026**  
> *Added Ynoguti, GlobalPhone, CETUC, FalaBrasil sub-corpora (LapsBM, MF, Constituição, CodDef), FLEURS, NILC Certas Palavras, and YODAS v3 to ASR; added FLEURS-R and FalAR-TTS (PT-PT) to TTS; added Basis Global Emotions to SER; created Accent Recognition & Conversion (BrAccent, Sotaque Brasileiro, TTBAcc) and SSL & LID (VoxLingua107, VoxPopuli, SpeechMatrix, MMS-ulab v2) sections. Updated durations, sample rates, download links, and descriptions for existing corpora (CoLingPB, MLS, mTEDx, TAGARELA, CML-TTS, CommonVoice, NURC TTS, VERBO, emoUERJ, CORAA SER, CEFALA-1, BRG-Unicamp).*
>
> **📅 Modified at: October 26, 2026**  
> *Added WorldSpeech (1,763.5h pt-BR) to ASR and Corpus CEFALA-1 (104 speakers) to ASV resources. Adjusted chronological ordering for consistency.*
>
> **📅 Modified at: September 16, 2026**  
> *Added YODAS-Granary (13.4k hours) and the CoLingPB sociolinguistic corpus to the ASR resources.*

Here is a comprehensive compilation of speech datasets available for Portuguese (primarily Brazilian Portuguese, pt-BR, alongside key multilingual and European Portuguese resources) categorized by task and ordered chronologically.

---

{::nomarkdown}
<style>
  .ds-viz-box {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    background: #ffffff;
    color: #0f172a;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 20px;
    margin: 24px 0;
  }
  .ds-viz-header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
    margin-bottom: 16px;
  }
  .ds-viz-header h3 {
    margin: 0;
    font-size: 1.15rem;
  }
  .ds-viz-meta {
    font-size: 0.9rem;
    color: #475569;
    margin: 4px 0 0 0;
  }
  .ds-viz-toggle {
    font-size: 0.85rem;
    color: #334155;
    display: flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    user-select: none;
  }
  .ds-viz-table-wrap {
    overflow-x: auto;
    margin-bottom: 22px;
  }
  .ds-viz-table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 4px;
    font-size: 0.82rem;
    text-align: center;
  }
  .ds-viz-table th {
    padding: 6px 8px;
    font-weight: 700;
    color: #0f172a;
    border: none;
    background: transparent;
  }
  .ds-viz-table td {
    padding: 8px 6px;
    border-radius: 6px;
    border: none;
    white-space: nowrap;
  }
  .ds-viz-table td.task-col {
    text-align: left;
    font-weight: 700;
    background: transparent !important;
    color: #0f172a !important;
    padding-right: 12px;
  }
  .ds-viz-table td.total-col {
    font-weight: 700;
    background: #e2e8f0 !important;
    color: #0f172a !important;
  }
  .ds-viz-charts {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 20px;
  }
  .ds-viz-card {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 14px;
  }
  .ds-viz-card h4 {
    margin: 0 0 10px 0;
    font-size: 0.95rem;
    color: #0f172a;
  }
  .ds-viz-canvas-wrap {
    position: relative;
    height: 250px;
  }
  .ds-viz-note {
    margin-top: 14px;
    font-size: 0.78rem;
    color: #64748b;
  }
</style>

<div class="ds-viz-box">
  <div class="ds-viz-header">
    <div>
      <h3>Portuguese Speech Inventory — Hours by Task &amp; Sample Rate</h3>
      <p class="ds-viz-meta" id="ds-viz-summary"></p>
    </div>
    <label class="ds-viz-toggle">
      <input type="checkbox" id="ds-toggle-voxpopuli" checked>
      Include VoxPopuli (~24,000 h est.)
    </label>
  </div>

  <div class="ds-viz-table-wrap">
    <table class="ds-viz-table" id="ds-viz-heatmap"></table>
  </div>

  <div class="ds-viz-charts">
    <div class="ds-viz-card">
      <h4>Cumulative Hours by Minimum Sample Rate</h4>
      <div class="ds-viz-canvas-wrap"><canvas id="ds-cum-chart"></canvas></div>
    </div>
    <div class="ds-viz-card">
      <h4>Total Hours by Native Sample Rate (Log Scale)</h4>
      <div class="ds-viz-canvas-wrap"><canvas id="ds-exact-chart"></canvas></div>
    </div>
  </div>

  <p class="ds-viz-note">
    Deduplicated inventory: each corpus is counted once under its primary task. Excludes paid/unacquired (GlobalPhone), pending duration (BADEM), and derived subsets (CML-TTS, FLEURS-R, SpeechMatrix, CORAA-SER, NURC-SP/EntoaTTS).
  </p>
</div>

<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.4/dist/chart.umd.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/chartjs-plugin-datalabels@2.2.0/dist/chartjs-plugin-datalabels.min.js"></script>

<script>
(function () {
  Chart.register(ChartDataLabels);

  // ==========================================================
  // ÚNICA FONTE DE DADOS — adicione ou edite datasets aqui!
  // ==========================================================
  const DATASETS = [
    // ASR
    { name: "YODAS-V3",            task: "ASR",       hours: 36661.30, sr: 48000 },
    { name: "YODAS-Granary",       task: "ASR",       hours: 13423.41, sr: 16000 },
    { name: "TAGARELA",            task: "ASR",       hours: 8972.00,  sr: 16000 },
    { name: "WorldSpeech",         task: "ASR",       hours: 1763.48,  sr: 24000 },
    { name: "CORAA-MUPE",          task: "ASR",       hours: 365.00,   sr: 16000 },
    { name: "CORAA v1.1",          task: "ASR",       hours: 290.77,   sr: 16000 },
    { name: "mTEDx-PT",            task: "ASR",       hours: 178.00,   sr: 44100 },
    { name: "MLS-Portuguese",      task: "ASR",       hours: 160.96,   sr: 24000 },
    { name: "CETUC",               task: "ASR",       hours: 144.39,   sr: 16000 },
    { name: "CoLingPB",            task: "ASR",       hours: 144.26,   sr: 22050 },
    { name: "Certas Palavras",     task: "ASR",       hours: 70.00,    sr: 16000 },
    { name: "FLEURS",              task: "ASR",       hours: 14.70,    sr: 16000 },
    { name: "FalaBrasil-const.",   task: "ASR",       hours: 8.97,     sr: 22050 },
    { name: "Sidney Speech",       task: "ASR",       hours: 8.22,     sr: 22050 },
    { name: "VoxForge",            task: "ASR",       hours: 4.20,     sr: 16000 },
    { name: "FalaBrasil-coddef",   task: "ASR",       hours: 1.41,     sr: 16000 },
    { name: "Ynoguti",             task: "ASR",       hours: 1.20,     sr: 11025 },
    { name: "FalaBrasil-lapsbm",   task: "ASR",       hours: 0.90,     sr: 22050 },
    { name: "FalaBrasil-mf",       task: "ASR",       hours: 0.25,     sr: 16000 },
    // SSL & LID
    { name: "VoxPopuli",           task: "SSL & LID", hours: 24000.00, sr: 16000, estimated: true },
    { name: "VoxLingua107",        task: "SSL & LID", hours: 64.00,    sr: 16000 },
    { name: "MMSv2 uLab",          task: "SSL & LID", hours: 2.23,     sr: 16000 },
    // TTS
    { name: "NURC-TTS",            task: "TTS",       hours: 473.44,   sr: 24000 },
    { name: "FalAR-TTS",           task: "TTS",       hours: 221.00,   sr: 24000 },
    { name: "CommonVoice-pt-char", task: "TTS",       hours: 50.30,    sr: 24000 },
    { name: "Globo F/M",           task: "TTS",       hours: 40.00,    sr: 44100 },
    { name: "TTS-PT-Corpus",       task: "TTS",       hours: 10.50,    sr: 48000 },
    // Accent
    { name: "TTBAcc",              task: "Accent",    hours: 109.80,   sr: 16000 },
    { name: "BrAccent",            task: "Accent",    hours: 6.12,     sr: 16000 },
    { name: "Sotaque-BR",          task: "Accent",    hours: 2.62,     sr: 44100 },
    // SER
    { name: "Basis Emotion",       task: "SER",       hours: 9.97,     sr: 48000 },
    { name: "VERBO",               task: "SER",       hours: 0.78,     sr: 16000 },
    { name: "EmoUERJ",             task: "SER",       hours: 0.19,     sr: 44100 },
    // ASV & Gesture
    { name: "CEFALA-1",            task: "ASV",       hours: 7.90,     sr: 44100 },
    { name: "BRG-Unicamp",         task: "Gesture",   hours: 5.03,     sr: 48000 }
  ];

  const TASKS = ["ASR", "SSL & LID", "TTS", "Accent", "SER", "ASV", "Gesture"];
  const SRS = [11025, 16000, 22050, 24000, 44100, 48000];
  const SR_LABELS = ["11.025 kHz", "16 kHz", "22.05 kHz", "24 kHz", "44.1 kHz", "48 kHz"];
  const CUM_THRESHOLDS = [16000, 22050, 24000, 44100, 48000];
  const CUM_LABELS = ["≥ 16 kHz", "≥ 22.05 kHz", "≥ 24 kHz", "≥ 44.1 kHz", "≥ 48 kHz"];

  let cumChart = null;
  let exactChart = null;

  function fmtCell(v) {
    if (v <= 0) return "—";
    if (v >= 10000) return (v / 1000).toFixed(1) + "k h";
    if (v >= 1000) return Math.round(v).toLocaleString("en-US") + " h";
    if (v >= 10) return v.toFixed(1) + " h";
    return v.toFixed(2) + " h";
  }

  function heatColor(val, maxVal) {
    if (val <= 0) return { bg: "#f1f5f9", fg: "#94a3b8" };
    const t = Math.min(1, Math.max(0, (Math.log10(val) - Math.log10(0.1)) / (Math.log10(maxVal) - Math.log10(0.1))));
    // Interpolação suave azul-esverdeada (estilo YlGnBu)
    const hue = 195 + t * 30;
    const sat = 45 + t * 40;
    const light = 92 - t * 68;
    return {
      bg: `hsl(${hue}, ${sat}%, ${light}%)`,
      fg: light < 52 ? "#ffffff" : "#0f172a"
    };
  }

  function render() {
    const includeEst = document.getElementById("ds-toggle-voxpopuli").checked;
    const active = DATASETS.filter(d => includeEst || !d.estimated);
    const totalHours = active.reduce((s, d) => s + d.hours, 0);

    document.getElementById("ds-viz-summary").textContent =
      `Total deduplicated: ${totalHours.toLocaleString("en-US", { maximumFractionDigits: 1 })} h across ${active.length} corpora`;

    // 1. Monta matriz Task x SR
    const matrix = {};
    let maxCell = 1;
    TASKS.forEach(t => {
      matrix[t] = {};
      SRS.forEach(sr => { matrix[t][sr] = 0; });
    });
    active.forEach(d => {
      if (matrix[d.task] && matrix[d.task][d.sr] !== undefined) {
        matrix[d.task][d.sr] += d.hours;
        if (matrix[d.task][d.sr] > maxCell) maxCell = matrix[d.task][d.sr];
      }
    });

    // 2. Renderiza tabela heatmap
    const table = document.getElementById("ds-viz-heatmap");
    let html = "<thead><tr><th></th>" + SR_LABELS.map(l => `<th>${l}</th>`).join("") + "<th>Task Total</th></tr></thead><tbody>";
    TASKS.forEach(t => {
      const rowTotal = SRS.reduce((s, sr) => s + matrix[t][sr], 0);
      html += `<tr><td class="task-col">${t}</td>`;
      SRS.forEach(sr => {
        const v = matrix[t][sr];
        const c = heatColor(v, maxCell);
        html += `<td style="background:${c.bg};color:${c.fg};font-weight:${v > 0 ? 700 : 400}">${fmtCell(v)}</td>`;
      });
      html += `<td class="total-col">${rowTotal.toLocaleString("en-US", { maximumFractionDigits: 1 })} h</td></tr>`;
    });
    html += "</tbody>";
    table.innerHTML = html;

    // 3. Dados dos gráficos
    const cumValues = CUM_THRESHOLDS.map(th =>
      active.filter(d => d.sr >= th).reduce((s, d) => s + d.hours, 0)
    );
    const exactSRsRev = [...SRS].reverse();
    const exactLabelsRev = [...SR_LABELS].reverse();
    const exactValuesRev = exactSRsRev.map(sr =>
      active.filter(d => d.sr === sr).reduce((s, d) => s + d.hours, 0)
    );

    if (cumChart) cumChart.destroy();
    if (exactChart) exactChart.destroy();

    // Gráfico 1: Acumulado (linear)
    cumChart = new Chart(document.getElementById("ds-cum-chart"), {
      type: "bar",
      data: {
        labels: CUM_LABELS,
        datasets: [{
          data: cumValues,
          backgroundColor: ["#2563eb", "#0284c7", "#0d9488", "#d97706", "#db2777"],
          borderRadius: 5
        }]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { right: 95 } },
        plugins: {
          legend: { display: false },
          datalabels: {
            anchor: "end",
            align: "right",
            color: "#0f172a",
            font: { weight: "bold", size: 11 },
            formatter: v => `${v.toLocaleString("en-US", { maximumFractionDigits: 1 })} h (${((v / totalHours) * 100).toFixed(1)}%)`
          }
        },
        scales: {
          x: {
            beginAtZero: true,
            grid: { color: "#e2e8f0" },
            ticks: { callback: v => v >= 1000 ? (v / 1000) + "k" : v }
          },
          y: { grid: { display: false } }
        }
      }
    });

    // Gráfico 2: Exato por faixa nativa (log)
    exactChart = new Chart(document.getElementById("ds-exact-chart"), {
      type: "bar",
      data: {
        labels: exactLabelsRev,
        datasets: [{
          data: exactValuesRev.map(v => v > 0 ? v : null),
          backgroundColor: ["#db2777", "#d97706", "#0d9488", "#0284c7", "#2563eb", "#64748b"],
          borderRadius: 5
        }]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { right: 75 } },
        plugins: {
          legend: { display: false },
          datalabels: {
            anchor: "end",
            align: "right",
            color: "#0f172a",
            font: { weight: "bold", size: 11 },
            formatter: v => v ? `${v.toLocaleString("en-US", { maximumFractionDigits: 1 })} h` : ""
          }
        },
        scales: {
          x: {
            type: "logarithmic",
            min: 0.5,
            max: Math.max(100000, totalHours * 4),
            grid: { color: "#e2e8f0" },
            ticks: {
              callback: v => [1, 10, 100, 1000, 10000, 100000].includes(v)
                ? (v >= 1000 ? (v / 1000) + "k" : v)
                : ""
            }
          },
          y: { grid: { display: false } }
        }
      }
    });
  }

  document.getElementById("ds-toggle-voxpopuli").addEventListener("change", render);
  render();
})();
</script>
{:/nomarkdown}

---

## Automatic Speech Recognition (ASR)

---
---

### Ynoguti — Brazilian Portuguese Speech Database (1999)
**~40–42 speakers · 1.2 h · 11.025 kHz · Read speech · Regional diversity**

A classic Brazilian Portuguese read speech corpus developed at UNICAMP. Recorded in a quiet environment by 40–42 gender-balanced speakers across different Brazilian regional accents, it contains roughly 1,500–2,000 short sentences (averaging 3 seconds each). Its main limitation for modern pipelines is the low original sampling rate (11.025 kHz, 16-bit).

- **Authors:** Carlos Alberto Ynoguti, Fábio Violaro
- **Paper:** [SBrT Library](https://biblioteca.sbrt.org.br/articles/2592)

---

### GlobalPhone — Brazilian Portuguese (2002)
> ⚠️ Paid license required (ELRA: €600 academic / €3,000 commercial)

**102 speakers · Read newspaper speech · 16 kHz · Close-talking mic**

Part of the 22-language GlobalPhone corpus developed at Karlsruhe Institute of Technology (KIT). The Brazilian Portuguese partition contains ~100 read newspaper sentences from *Folha de S.Paulo* per speaker across 102 native adults (54 male, 48 female) recorded in Porto Velho and São Paulo at 16 kHz (16-bit mono), with validated transcriptions and metadata on age, gender, and occupation.

- **Authors:** Tanja Schultz
- **Download:** [ELRA Catalogue (ELRA-S0201)](https://catalogue.elra.info/en-us/repository/browse/ELRA-S0201/)
- **Paper:** [ISCA Archive (ICSLP 2002)](https://www.isca-archive.org/icslp_2002/schultz02_icslp.html)

---

### CETUC (2008)
**100 speakers · 144.39 h · 16 kHz · Phonetically balanced · Read speech**

Developed by the Centro de Estudos em Telecomunicações at PUC-Rio, CETUC consists of 100,000 studio-recorded utterances from 100 native speakers (50 male, 50 female). Every speaker reads the exact same set of 1,000 phonetically balanced sentences extracted from the CETENFolha newspaper corpus. While clean and widely used for ASR, ASV, and multi-speaker TTS, it has very low lexical diversity and a strong concentration of Rio de Janeiro accents.

- **Authors:** V. F. S. Alencar, Abraham Alcaim
- **Download:** [UFRJ Mirror (alcaim.tar.gz)](http://www02.smt.ufrj.br/~igor.quintanilha/alcaim.tar.gz)
- **Paper:** Alencar & Alcaim, *Asilomar Conference on Signals, Systems and Computers* (2008), pp. 1237–1241

---

### FalaBrasil LapsBenchmark / LapsBM (2010)
**35 speakers · 0.9 h · 16–22.05 kHz · Noisy desktop mic · LVCSR evaluation**

Reference benchmark corpus created by Grupo FalaBrasil (UFPA) to evaluate LVCSR systems in realistic, uncontrolled noisy environments using standard desktop microphones. It contains 700 utterances (35 speakers × 20 sentences: 25 male, 10 female). Originally recorded at 16 kHz (16-bit), the Hugging Face distribution provides 22.05 kHz files.

- **Authors:** Nelson Neto, Carlos Patrick, Aldebaro Klautau, Isabel Trancoso
- **Download:** [Hugging Face](https://huggingface.co/datasets/falabrasil/lapsbm)
- **Thesis:** [UFPA Repository (Nelson Neto, 2010)](https://repositorio.ufpa.br/bitstreams/5d094c15-37c0-444b-a302-5104c7ee50da/download)

---

### CoLingPB — Corpus Linguístico da Paraíba (2015)
**144.26 h · 22.05 kHz · Raw conversational audio · Multi-turn `.trs` annotations · Paraíba dialect**

A sociolinguistic documentary corpus aimed at preserving the dialectal varieties of the Brazilian state of Paraíba. Recorded between 2011 and 2014, the dataset provides long-form raw audio interviews (~20 minutes each) accompanied by `.trs` files containing text transcriptions and multi-turn speaker diarization markers. Because files are distributed across individual project pages rather than a centralized archive, consolidating the full corpus requires web scraping and segmentation.

- **Authors:** Cirineu Cecote Stein (coordinator), Anna Elizabeth de C. C. da Silveira, Elioenai Macena de Araújo, Felipe de Castro Cruz, Lucas Hudson Pequeno da Silva, Maria Cristina da Silva Lima, Solange Soares Costa
- **Download:** [CoLingPB Portal (UFPB)](https://www.cchla.ufpb.br/colingpb/) *(requires scraping)*
- **Source:** Funded by MEC/SESu (PROEXT) and executed at UFPB (2011–2015)

---

### FalaBrasil MF — Forced Phonetic Alignment (2016)
**2 speakers · 0.25 h · 16 kHz · Phoneme-level Praat TextGrids**

A compact two-speaker corpus (1 male, 1 female; 200 utterances each) manually aligned at the phoneme level with Praat TextGrid files, converted to the FalaBrasil phoneset. Used primarily as ground truth for forced phonetic alignment research.

- **Authors:** Grupo FalaBrasil (UFPA)
- **Download:** [Hugging Face](https://huggingface.co/datasets/falabrasil/mf)
- **Source:** [GitHub — falabrasil/speech-datasets](https://github.com/falabrasil/speech-datasets)

---

### FalaBrasil Constituição & CodDef
**1.41 h / 8.97 h · 16 kHz & 22.05 kHz · Read legal texts · ASR + TTS**

Two legal-domain read speech corpora from Grupo FalaBrasil:

**Constituição:** ~8.97 hours (22.05 kHz) of a single male speaker reading the Brazilian Federal Constitution in a controlled environment, segmented into ~30-second transcribed clips.

**CodDef:** ~1.41 hours (16 kHz) of read excerpts from the Brazilian Consumer Protection Code (*Código de Defesa do Consumidor*).

- **Authors:** Grupo FalaBrasil (UFPA)
- **Download (Constituição):** [Hugging Face](https://huggingface.co/datasets/falabrasil/constituicao)
- **Download (CodDef):** [Hugging Face](https://huggingface.co/datasets/falabrasil/coddef)

---

### Multilingual LibriSpeech (MLS) — Portuguese (2020)
**Multi-speaker · 160.96 h · 24 kHz (FLAC) · Read audiobook · 8 languages**

Large multilingual corpus derived from LibriVox audiobooks across 8 languages. The Portuguese partition offers 160.96 hours of read audiobook speech (overlapping with CML-TTS, which filters MLS for TTS).

- **Authors:** Vineel Pratap, Qiantong Xu, Anuroop Sriram, Gabriel Synnaeve, Ronan Collobert
- **Download:** [Direct Archive (mls_portuguese.tar.gz)](https://dl.fbaipublicfiles.com/mls/mls_portuguese.tar.gz) · [OpenSLR Repository](https://www.openslr.org/94/)
- **Paper:** [ISCA Archive](https://www.isca-archive.org/interspeech_2020/pratap20_interspeech.pdf)

---

### Sidney & VoxForge (2020)
**72 / 111+ speakers · 8.22 h / 4.2 h · 16–44.1 kHz · Non-controlled · Word-level transcription**

Two corpora available from a unified UFRJ page.

**Sidney:** 72 speakers (20 women, ages 17–59), 8.22 hours (5,777 utterances) covering digits, words, phonetic sentences, and unpredictable sentences, recorded at 22.05 kHz in non-controlled environments with background noise. Includes place of birth, age, gender, education, and occupation.

**VoxForge:** Crowd-sourced GPL corpus with 111+ speakers and 4.2 hours (4,130 pt-BR utterances) at mixed sample rates (16 kHz and 44.1 kHz); highly heterogeneous quality with low SNR on many recordings.

- **Authors:** No paper related
- **Download:** [Sidney (sid.tar.gz)](http://www02.smt.ufrj.br/~igor.quintanilha/sid.tar.gz) · [VoxForge (voxforge-ptbr.tar.gz)](http://www02.smt.ufrj.br/~igor.quintanilha/voxforge-ptbr.tar.gz) · [Datasets Page](https://igormq.github.io/datasets/)

---

### mTEDx — Portuguese (2021)
**Multi-speaker · ~178 h · 44.1 kHz (FLAC) · Semi-spontaneous · Sentence-aligned**

Sentence-level aligned TEDx Talk recordings and manual transcripts in 8 languages including Portuguese (~178 hours), with translations into up to 5 languages. Distributed as unsegmented full-talk audio files alongside alignment timestamps that require preprocessing.

- **Authors:** Elizabeth Salesky, Matthew Wiesner, Jacob Bremerman, Roldano Cattoni, Matteo Negri, Marco Turchi, Douglas W. Oard, Matt Post
- **Download:** [Direct Archive (mtedx_pt.tgz)](https://openslr.trmal.net/resources/100/mtedx_pt.tgz) · [OpenSLR Repository](https://www.openslr.org/100)
- **Paper:** [ISCA Archive](https://www.isca-archive.org/interspeech_2021/salesky21_interspeech.pdf)

---

### CORAA v1.1 (2021)
**Multi-speaker · 290.77 h · 16 kHz · 400k+ clips · Varied sources**

Large publicly available pt-BR ASR dataset developed by NILC/ICMC-USP under the TaRSila project, unifying five sources: ALIP, C-ORAL-BRASIL I, NURC-Recife, SP2010, and Portuguese TEDx Talks (including 4.69 h of European Portuguese). Audio quality varies substantially across sub-corpora.

- **Authors:** Arnaldo Candido Junior, Edresson Casanova, Anderson Soares, Frederico Santos de Oliveira, Lucas Oliveira, Ricardo Corso Fernandes Junior, Daniel Peixoto Pinto da Silva, Fernando Gorgulho Fayet, Bruno Baldissera Carlotto, Lucas Rafael Stefanel Gris, Sandra Maria Aluísio
- **Download:** [GitHub](https://github.com/nilc-nlp/CORAA) · [Hugging Face](https://huggingface.co/datasets/gabrielrstan/CORAA-v1.1)
- **Paper:** [Springer](https://link.springer.com/article/10.1007/s10579-022-09621-4)

---

### FLEURS — pt-BR (2022)
**Multi-speaker · 14.70 h · 16 kHz · Read Wikipedia · ASR, LID & Speech Translation**

An n-way parallel speech benchmark across 102 languages built on top of the FLoRes-101 machine translation dataset. The pt-BR partition contains 14.70 hours of read Wikipedia sentences recorded in varied amateur/noisy environments; well-suited for multilingual evaluation rather than large-scale training.

- **Authors:** Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, Ankur Bapna
- **Download:** [Hugging Face (google/fleurs — pt_br)](https://huggingface.co/datasets/google/fleurs/tree/main/data/pt_br)
- **Paper:** [arXiv:2205.12446](https://arxiv.org/abs/2205.12446)

---

### CORAA NURC-SP (2024)
**Multi-speaker · ~239 h · 16 kHz · 170k+ clips · Naturalistic · São Paulo dialect**

Pt-BR ASR corpus with ~239 hours of dialogues, interviews, and formal elocutions derived from the NURC-SP sociolinguistic archive. Captures naturalistic São Paulo speech with diverse sociolinguistic profiles, though archival recording quality is low.

- **Authors:** Rodrigo Lima, Sidney E. Leal, Arnaldo Candido Junior, Sandra M. Aluísio
- **Download:** [Hugging Face](https://huggingface.co/datasets/nilc-nlp/CORAA-NURC-SP-Audio-Corpus)
- **Paper:** [SBC Open Lib](https://sol.sbc.org.br/index.php/bracis/article/view/33550)

---

### CORAA MUPE ASR (2025)
**289 speakers · 365 h · 16 kHz · Spontaneous interviews · Regional diversity**

Life story interview corpus (*Museu da Pessoa*) with 289 interviews totalling 365 hours. Highly diverse in age, education, and regional accent — well-suited for sociolinguistic robustness and bias mitigation studies.

- **Authors:** Sidney Evaldo Leal, Arnaldo Candido Junior, Ricardo Marcacini, Edresson Casanova, Odilon Gonçalves, Anderson Silva Soares, Rodrigo Freitas Lima, Lucas Rafael Stefanel Gris, Sandra Aluísio
- **Download:** [Hugging Face](https://huggingface.co/datasets/nilc-nlp/CORAA-MUPE-ASR)
- **Paper:** [ACL Anthology](https://aclanthology.org/2025.coling-main.407/)

---

### YODAS-Granary (2025)
**Multi-speaker · 13,423.41 h (pt) · 16 kHz · Pseudo-labeled · ASR + AST**

A curated subset of the NVIDIA NeMo / CMU / FBK Granary corpus derived from YODAS2 YouTube Creative Commons videos. The Portuguese partition contains 13,423.41 hours of 16 kHz speech (mostly pt-BR in practice despite metadata tags), processed with VAD segmentation, two-pass Whisper-large-v3 pseudo-labeling, hallucination filtering, and punctuation/capitalization restoration via Qwen-2.5-7B.

- **Authors:** Nithin Rao Koluguri, Monica Sekoyan, George Zelenfroynd, Sasha Meister, Shuoyang Ding, Sofia Kostandian, He Huang, Nikolay Karpov, Jagadeesh Balam, Vitaly Lavrukhin, Yifan Peng, Sara Papi, Marco Gaido, Alessio Brutti, Boris Ginsburg
- **Download:** [Hugging Face](https://huggingface.co/datasets/espnet/yodas-granary)
- **Paper:** [arXiv:2505.13404](https://arxiv.org/abs/2505.13404)

---

### NILC Certas Palavras (2026)
**Multi-speaker · 70 h · 16 kHz · Archival radio · Noisy TTS/ASR robustness**

Spontaneous pt-BR speech corpus built by NILC from 1980s–1990s Brazilian radio broadcasts. Designed primarily as a robustness benchmark for TTS models in noisy multi-speaker dialogues, and also applicable to ASR and diarization. Exhibits heavy vintage archival noise.

- **Authors:** Gustavo Evangelista Araújo, Moacir Ponti, Arnaldo Candido Junior, Sidney Leal, Edresson Casanova, Renato Moraes Silva, Miguel Oliveira Jr., Adriana Barbosa Santos, Gustavo Wadas Lopes, Sandra Aluísio
- **Download:** [Hugging Face](https://huggingface.co/datasets/nilc-nlp/certas_palavras)
- **Paper:** [ACL Anthology (PROPOR 2026)](https://aclanthology.org/2026.propor-1.81/)

---

### TAGARELA (2026)
**Multi-speaker · 8,972 h total · 2,800 h TTS subset · 16 kHz · Podcast / spontaneous · ASR + TTS**

Massive podcast-derived Portuguese corpus (pt-BR and pt-PT) built from the *Cem Mil Podcasts* collection through standardization, segmentation, speaker diarization, overlap detection, transcription, and enhancement. Includes a 2,800-hour subset filtered for TTS, though some acoustic/enhancement artifacts remain.

- **Authors:** Frederico Santos De Oliveira, Lucas Rafael Stefanel Gris, Alef Iury Siqueira Ferreira, Augusto Seben Da Rosa, Alexandre Costa Ferro Filho, Edresson Casanova
- **Download:** [Hugging Face](https://huggingface.co/datasets/freds0/TAGARELA)
- **Paper:** [IEEE Xplore](https://ieeexplore.ieee.org/document/11462137)

---

### WorldSpeech (2026)
**Multilingual · >65k h total · 1,763.48 h pt-BR · 24 kHz (OPUS) · Human transcripts**

Multilingual ASR dataset developed by ETH Zurich (DISCO) pairing institutional recordings (parliaments, public broadcasters, public-domain audiobooks) with real human ground-truth transcripts via ASR-based forced alignment. The 1,763.48-hour pt-BR partition includes CER, WADA-SNR, and DNSMOS scores, though speaker IDs are absent and human transcripts sometimes span a wider window than the audio segment.

- **Authors:** Antonis Asonitis, Luca A. Lanzendörfer, Frédéric Berdoz, Roger Wattenhofer
- **Download:** [Hugging Face (pt_br)](https://huggingface.co/datasets/disco-eth/WorldSpeech/viewer/pt_br)
- **Paper:** [arXiv:2605.09167](https://arxiv.org/abs/2605.09167)

---

### YODAS v3 (2026)
**Multi-speaker · 36,661.30 h (pt) · 48 kHz (OPUS) · High-bandwidth · ASR & Neural Codecs**

Third generation of the open YODAS corpus (>1.1M hours across 147 languages, CC-BY-3.0) crawled from YouTube with language-balanced keyword search and preserved at 48 kHz (often stereo/multi-channel). The Portuguese partition totals 36,661.30 hours with weak subtitle supervision and STFT bandwidth metadata. Requires filtering, as some clips are mono, contain background music, or have minimal speech.

- **Authors:** William Chen, Shinnosuke Takamichi, Sayaka Shiota, Satoru Fukayama, Samuele Cornell, Shinji Watanabe
- **Download:** [Hugging Face](https://huggingface.co/datasets/espnet/yodas3.1)
- **Paper:** [arXiv:2609.29448](https://arxiv.org/abs/2609.29448)

---

## Text-to-Speech (TTS)

---
---

### Accent Dataset SP-RJ
**Dual-accent · Accent conversion · São Paulo & Rio de Janeiro dialects**

A specialized dataset designed specifically for accent conversion tasks, featuring speech data from two prominent Brazilian regional dialects: São Paulo and Rio de Janeiro.

- **Authors:** Fernanda Lustosa
- **Download:** [Kaggle](https://www.kaggle.com/datasets/fernandalustosa/accent-dataset-sp-rj)
- **Paper:** No paper related

---

### TTS Portuguese Corpus (2020)
**Single speaker · 10.5 h · 48 kHz · Read speech · Studio quality**

Single-speaker male corpus with 10.5 hours of clean studio-quality speech (48 kHz), comprising 3,632 WAV files ranging from 0.7 to 50 seconds. Comparable to LJSpeech for pt-BR; widely used for TTS, voice conversion, and ASR benchmarking.

- **Authors:** Edresson Casanova, Arnaldo Candido Junior, Christopher Shulby, Frederico Santos de Oliveira, João Paulo Teixeira, Moacir Antonelli Ponti, Sandra Maria Aluísio
- **Download:** [Direct Archive (Dropbox)](https://www.dropbox.com/s/ohpc7epowv9ct7o/TTS-Portuguese-Corpus.zip) · [GitHub Repository](https://github.com/Edresson/TTS-Portuguese-Corpus)
- **Paper:** [Springer](https://link.springer.com/article/10.1007/s10579-021-09570-4)

---

### Globo Speech Datasets (2023)
**Single speaker each · ~40 h total (~20 h each) · 44.1 kHz · Studio quality**

High-quality studio-grade speech corpora from Globo (male and female broadcast-style speakers, ~20 hours each). Comparable to LJSpeech in acoustic cleanliness for pt-BR TTS.

- **Authors:** Pedro H. L. Leite, Edmundo Hoyle, Álvaro Antelo, Luiz F. Kruszielski, Luiz W. P. Biscainho
- **Download:** [Project Datasets Page](https://pedrohlopes.github.io/datasets.html) · [Kaggle — Female](https://www.kaggle.com/datasets/mediatechlab/g-neutral-speech-female) · [Kaggle — Male](https://www.kaggle.com/datasets/mediatechlab/gneutralspeech)
- **Paper (Female):** [SBrT 2023](https://biblioteca.sbrt.org.br/articles/4464)
- **Paper (Male):** [PROPOR 2022](https://link.springer.com/chapter/10.1007/978-3-030-98305-5_32)

---

### CML-TTS (2023)
**Multi-speaker · 67.95 h (pt) · 24 kHz · Read audiobook · 7 languages · TTS-optimized**

Derived from Multilingual LibriSpeech (MLS) and filtered specifically for multi-speaker TTS training across 7 languages (3,233+ hours total; 67.95 hours in Portuguese at 24 kHz). Provides cleaner segmentation and metadata than the original MLS splits.

- **Authors:** Frederico S. de Oliveira, Edresson Casanova, Arnaldo Candido Junior, Anderson S. Soares, Arlindo R. Galvão Filho
- **Download:** [OpenSLR Archive](https://www.openslr.org/resources/146/cml_tts_dataset_portuguese_v0.1.tar.bz) · [GitHub Repository](https://github.com/freds0/CML-TTS-Dataset)
- **Paper:** [ACM DL](https://dl.acm.org/doi/10.1007/978-3-031-40498-6_17)

---

### FLEURS-R — pt-BR (2024)
**Multi-speaker · 14.40 h · 24 kHz · Neural speech restoration · TTS-oriented**

A speech-restored version of the FLEURS benchmark processed with Google's Miipher restoration model to remove background noise, reverberation, and recording artifacts, making the parallel multilingual speech viable for generative TTS tasks. May contain minor neural restoration artifacts.

- **Authors:** Min Ma, Yuma Koizumi, Shigeki Karita, Heiga Zen, Jason Riesa, Haruko Ishikawa, Michiel Bacchiani
- **Download:** [Hugging Face (google/fleurs-r — pt_br)](https://huggingface.co/datasets/google/fleurs-r/tree/main/data/pt_br)
- **Paper:** [arXiv:2408.06227](https://arxiv.org/abs/2408.06227)

---

### CommonVoice Consolidated (pt-BR) (2025)
**Multi-speaker · 50.30 h · 24 kHz (MP3) · Crowd-sourced · TTS & ASR**

Preprocessed and merged version of Mozilla Common Voice v20.0 for Brazilian Portuguese, with filtered and normalized audio clips optimized for ASR and TTS training pipelines.

- **Authors:** No paper related
- **Download:** [Hugging Face](https://huggingface.co/datasets/firstpixel/pt-br_char)

---

### FalaBrasil Consolidado (2025)
**Multi-speaker · Varied sources · TTS-optimized**

Consolidated multi-speaker pt-BR speech corpus assembled from the FalaBrasil `fb-audio-corpora` GitLab repository, covering a range of speaking conditions suitable for TTS training.

- **Authors:** No paper related
- **Download:** [Hugging Face](https://huggingface.co/datasets/Tharyck/multispeaker-tts-ptbr)
- **Source:** [GitLab Repository](https://gitlab.com/fb-audio-corpora)

---

### NURC ENTOA TTS (2025)
**Multi-speaker · 12–30 h · 16 kHz · 4 configurations · São Paulo dialect**

TTS-focused subset derived from 20 of the 21 inquiries in the CORAA NURC-SP Minimal Corpus (with manual prosodic annotation), combining manual transcripts with WhisperX automatic segmentation. Archival audio quality is low.

- **Authors:** No paper related
- **Download:** [Hugging Face](https://huggingface.co/datasets/nilc-nlp/NURC-SP_ENTOA_TTS)

---

### NURC TTS (2026)
**Multi-speaker · 473.44 h · 24 kHz & 44.1 kHz · Blizzard Challenge 2027 · São Paulo + Recife dialects**

Two-partition corpus covering São Paulo and Recife dialects, featured in the Blizzard Challenge 2027. Overlaps with NURC-SP and CORAA datasets. Offers substantial multi-dialect volume, though archival recording quality is notably low.

- **Authors:** No paper related
- **Download:** [Hugging Face (24 kHz)](https://huggingface.co/datasets/nilc-nlp/nurc_tts_24khz) · [Hugging Face (Original)](https://huggingface.co/datasets/nilc-nlp/nurc_tts)

---

### FalAR-TTS (2026)
**Multi-speaker · 221 h · 24 kHz · European Portuguese (PT-PT) · Blizzard Challenge 2027**

A TTS-curated subset of the 5,800-hour FalAR parliamentary corpus (INESC-ID) restricted to 2016–2017 European Portuguese recordings exceeding 5 seconds with alignment CER below 15%. Included as the European Portuguese training partition for the Blizzard Challenge 2027.

- **Authors:** Francisco Teixeira, Carlos Carvalho, Mariana Julião, Catarina Botelho, Rubén Solera-Ureña, Sérgio Paulo, Thomas Rolland, Ben Peters, Isabel Trancoso, Alberto Abad
- **Download:** [Hugging Face](https://huggingface.co/datasets/inesc-id/FalAR-TTS)
- **Paper:** [arXiv:2605.27062 (LREC 2026)](https://arxiv.org/abs/2605.27062) · [Blizzard Challenge 2027 Report](https://zenodo.org/records/22208787/files/Blizzard_Challenge_2027_Datasets_v2.pdf)

---

## Speech Emotion Recognition (SER)

---
---

### VERBO (2018)
**Acted · 0.78 h · Mixed 16 / 44.1 / 48 kHz · 6 emotions (Ekman) · 12 actors · 1,167 sentences**

Acted emotion database created at ICMC-USP with 1,167 sentences recorded by 12 actors covering Ekman's 6 basic emotions (happiness, sadness, anger, fear, disgust, surprise) plus neutral. Non-studio recording conditions with mixed sampling rates that require standardization.

- **Authors:** José Rodrigues Torres Neto, Geraldo Pereira Rocha Filho, Leandro Yukio Mano, Jó Ueyama
- **Download:** [GitHub Repository](https://github.com/jrtorresneto/VERBO-emotional-speech-dataset)
- **Paper:** [USP Repository](https://repositorio.usp.br/item/002928871)

---

### emoUERJ (2021)
**Acted · 0.19 h · 44.1 kHz · 4 emotions · 8 actors · 377 clips**

Small, class-balanced acted emotion corpus with 377 audio clips from 8 actors (gender-balanced) reading 10 fixed sentences across 4 categories: happiness (91), anger (94), sadness (100), and neutral (92). Limited volume and non-studio quality.

- **Authors:** No paper related
- **Download:** [Zenodo](https://zenodo.org/records/5427549)

---

### CORAA SER (2022)
**Natural speech · 0.39 h · 16 kHz · 3 classes · Gender-aware labels**

Subset derived from C-ORAL-BRASIL I under the TaRSila project containing real, unscripted conversational segments annotated with paralinguistic cues (e.g., laughter, crying) into 3 classes: neutral, non-neutral female, and non-neutral male. Quality varies widely.

- **Authors:** Workshop of PROPOR 2022
- **Download:** [GitHub Repository](https://github.com/rmarcacini/ser-coraa-pt-br/)
- **Workshop:** [SER 2022](https://sites.google.com/view/ser2022/home)

---

### BADEM (2022)
**Acted · Discrete emotions + neutral · 12 actors · 1,008 recordings · Audio-visual (`.mp4`)**

Audio-visual acted emotion dataset designed for talking heads and SER research, with 1,008 video recordings (84 per actor) from 12 actors (6M/6F) performing 12 sentences per discrete emotion plus neutral. Distributed in `.mp4` format and requires audio extraction/processing.

- **Authors:** Luisa Medina Fermino Carlos
- **Download:** [OSF Storage](https://osf.io/68q9m/files/osfstorage)
- **Thesis:** [PDF](https://mestrado.institutopar.org/wp-content/uploads/sites/2/2024/04/Luisa-Medina-2022.pdf)

---

### Basis Global Emotions (2026)
**Multi-speaker · 9.97 h (pt-BR) · 48 kHz · High-quality expressive speech · TTS + SER**

Multilingual expressive speech dataset released by Basis-AI totaling 525 hours across 108 languages, with 9.97 hours of high-quality studio-like pt-BR speech at 48 kHz. Uses fine-grained emotion steering labels (e.g., *relieved*, *calm*) rather than classic Ekman categories, without strict speaker-emotion balancing.

- **Authors:** Basis-AI
- **Download:** [Hugging Face](https://huggingface.co/datasets/basis-ai/basis-global-emotions)

---

## Accent Recognition & Conversion

---
---

### BrAccent (2019)
**Multi-speaker · 6.12 h · 16 kHz · Controlled regional accents · Accent classification**

Master's thesis corpus from UNICAMP focused on Brazilian regional accents in a controlled, low-volume setup. Requires retrieving the sentence mapping separately (no ready-made audio-to-transcript CSV). Note that the "Sulistas" folder aggregates both South and Southeast states, and some recordings exhibit start-of-recording clicks and heterogeneous conditions.

- **Authors:** Nathalia Alves Rocha Batista
- **Thesis / Repository:** [UNICAMP Acervo](https://repositorio.unicamp.br/acervo/detalhe/1088188)

---

### Sotaque Brasileiro (2021)
**Crowdsourced · 2.62 h · 44.1 & 48 kHz · Brazilian Portuguese accent detection**

Crowdsourced web-app audio database collected for Brazilian Portuguese regional accent detection. Contains 2.62 hours across 44.1 kHz and 48 kHz recordings, with noticeable background noise in several samples.

- **Authors:** Gabriel Milan
- **Download:** [Zenodo](https://zenodo.org/records/5516654) · [GitHub Release](https://github.com/sotaque-brasileiro/sotaque-brasileiro/releases/tag/2023-05-02)

---

### TTBAcc — TEDx Talks Brazilian Accents (2023)
**Multi-speaker · 109.8 h · 16 kHz (orig. 44.1 kHz) · Forced alignment · Accent & Voice Conversion**

Public pt-BR corpus extracted from YouTube TEDx Talks with regional accent metadata, human/automatic subtitles, and Montreal Forced Aligner phonetic alignments. Distributed as full-length talks (several minutes per file) requiring segmentation before training.

- **Authors:** Thales Aguiar, Márjory Da Costa-Abreu
- **Download:** [GitLab Repository](https://gitlab.com/thalesaguiar21/accent-dataset)
- **Paper:** [ICPRS 2023 (SHURA PDF)](https://shura.shu.ac.uk/32178/1/ttbacc_dataset_paper.pdf)

---

## Self-Supervised Learning (SSL) & Language Identification (LID)

---
---

### VoxLingua107 (2021)
**Multi-speaker · 64 h (pt) / 6,628 h total · 16 kHz · YouTube in-the-wild · LID & SSL**

Multilingual speech dataset across 107 languages extracted from YouTube via Wikipedia keyword search, segmented with VAD/diarization and outlier filtering. The Portuguese partition provides 64 hours of unlabeled audio without pt-BR/pt-PT distinction (~2% false-positive rate).

- **Authors:** Jörgen Valk, Tanel Alumäe
- **Download:** [Hugging Face (WebDataset)](https://huggingface.co/datasets/TalTechNLP/voxlingua107_wds)
- **Paper:** [arXiv:2011.12998 (IEEE SLT 2021)](https://arxiv.org/abs/2011.12998)

---

### VoxPopuli — Portuguese (2021)
**Multi-speaker · ~24,000 h (pt-PT, unlabeled) / 400k h total · 16 kHz · European Parliament · SSL**

Large-scale multilingual speech corpus sourced from 2009–2020 European Parliament sessions across 23 languages. For Portuguese, only unlabeled European Portuguese (pt-PT) parliamentary recordings are provided, making it geared toward self-supervised pre-training in a formal political domain.

- **Authors:** Changhan Wang, Morgane Rivière, Ann Lee, Anne Wu, Chaitanya Talnikar, Daniel Haziza, Mary Williamson, Juan Pino, Emmanuel Dupoux
- **Download:** [Hugging Face](https://huggingface.co/datasets/facebook/voxpopuli)
- **Paper:** [ACL Anthology (ACL 2021)](https://aclanthology.org/2021.acl-long.80/)

---

### SpeechMatrix (2022)
**Multilingual · 418k h mined S2ST pairs · 16 kHz · Derived from VoxPopuli**

Large-scale corpus of mined speech-to-speech translations across 136 language pairs extracted directly from VoxPopuli European Parliament audio. Adds cross-lingual speech alignments and transcriptions on top of VoxPopuli rather than new raw audio.

- **Authors:** Paul-Ambroise Duquenne, Hongyu Gong, Ning Dong, Jingfei Du, Ann Lee, Vedanuj Goswami, Changhan Wang, Juan Pino, Benoît Sagot, Holger Schwenk
- **Paper:** [arXiv:2211.04508 (ACL 2023)](https://arxiv.org/abs/2211.04508)

---

### MMS-ulab v2 (2023)
**Unlabeled · 2.23 h (pt) · 16 kHz (MP3) · 1,400+ languages · SSL**

Unlabeled speech corpus from Meta AI's Massively Multilingual Speech (MMS) project, drawing heavily from public-domain religious readings (e.g., Bible recordings) for self-supervised pre-training. The Portuguese split contains 2.23 hours stored as long-form MP3 files (3–5 minutes per file).

- **Authors:** Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, Michael Auli
- **Download:** [Hugging Face](https://huggingface.co/datasets/espnet/mms_ulab_v2)
- **Paper:** [arXiv:2305.13516](https://arxiv.org/abs/2305.13516)

---

## Automatic Speaker Verification (ASV)

---
---

### Corpus CEFALA-1 (2019)
**104 speakers · ~7.9 h/mic (~39.4 h across 5 mics) · 44.1 kHz · Audiovisual · Studio quality**

An audiovisual speaker database recorded in an acoustically treated studio at UFMG for biometric verification, phonetics, and phonology studies. It comprises 104 native speakers (49 female, 55 male) performing ~2 minutes of spontaneous speech, a 153-word text reading, and 20 sentences, captured simultaneously by five microphones and segmented via Praat TextGrid (`SEG22`). Distributed under a restrictive CC BY-NC-ND license requiring registration; spontaneous speech is unannotated lexically.

- **Authors:** Arlindo Follador Neto, Adelino Pinheiro Silva, Hani Camille Yehia
- **Download:** [UFMG Repository](https://repositorio.ufmg.br/items/b46e69dd-0a9e-4d0b-b4fe-28a319e58a9e) · [CEFALA](http://www.cefala.org)
- **Paper:** [Rev. Estud. Ling.](https://periodicos.ufmg.br/index.php/relin/article/view/27703)

---

### BRSpeech-DF-Dataset
**Real & synthetic speech · 459K samples · Brazilian & European Portuguese · Deepfake detection & speaker verification**

459,000 audio samples of real and synthetic speech in Portuguese, covering both Brazilian and European variants. Synthetic samples are generated using multiple zero-shot TTS models, making the dataset suitable for deepfake speech detection and speaker verification research.

- **GitHub:** [AKCIT-Speech/BRSpeech-DF-Dataset](https://github.com/AKCIT-Speech/BRSpeech-DF-Dataset)
- **Download:** [Hugging Face](https://huggingface.co/datasets/AKCIT-Deepfake/BRSpeech-DF)

---

## Gesture Synthesis

---
---

### BRG-Unicamp
> ⚠️ Not yet publicly available (p02 partition restricted)

**2 professional actors · 5.03 h · 48 kHz · Multimodal (Audio + 3D BVH @ 120 fps + HD Video)**

Multimodal expressive co-speech gesture dataset in Brazilian Portuguese recorded at UNICAMP's motion capture lab with two professional actors (1 female, 1 male) using 73 markers (including fingers) and clean mono WAV audio. Divided into two components: **Personality (`p01`, 182.5 min)** covering 45 scripted short narratives and improvised dialogues acted in *Extroverted*, *Introverted*, and *Neutral* styles; and **Communicative Style (`p02`, 120.1 min)** covering 73 scripted customer-service narratives acted in *Youthful*, *Welcoming*, and *Formal* styles. Raw audio files (~30 s) include clapperboard clicks and require transcript mapping.

- **Authors:** Rodolfo L. Tonoli, Paula Dornhofer Paro Costa (AI-Unicamp)
- **Project page:** [ai-unicamp.github.io/BRG-Unicamp](https://ai-unicamp.github.io/BRG-Unicamp/)

---

## Facial Synthesis

---
---

### Unicamp Facial Synthesis Dataset
> ⚠️ Not yet publicly available

Facial synthesis dataset from Unicamp repository.

- **Repository:** [Unicamp Acervo](https://repositorio.unicamp.br/acervo/detalhe/945977)