/* Personal website client-side router, theme controller, and interactive galleries. */
(() => {
  "use strict";
  const main = document.querySelector("main");
  const themeButton = document.querySelector(".theme-toggle");
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeButton.textContent = theme === "light" ? "Dark" : "Light";
    themeButton.setAttribute("aria-label", "Switch to " + (theme === "light" ? "dark" : "light") + " theme");
    document.querySelector('meta[name="theme-color"]').content = theme === "light" ? "#f6fbff" : "#0e1720";
    window.siteLanguage?.translate();
  }
  applyTheme(document.documentElement.dataset.theme || "dark");
  themeButton.addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(theme);
    try { localStorage.setItem("lingrui-theme", theme); } catch (_) {}
  });
  const researchToggle = document.querySelector(".research-toggle");
  const navGroup = document.querySelector(".nav-group");
  researchToggle.addEventListener("click", () => {
    const expanded = researchToggle.getAttribute("aria-expanded") !== "true";
    researchToggle.setAttribute("aria-expanded", String(expanded));
    navGroup.classList.toggle("expanded", expanded);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { navGroup.classList.remove("expanded"); researchToggle.setAttribute("aria-expanded","false"); }
  });
  document.addEventListener("click", e => {
    if (!navGroup.contains(e.target)) { navGroup.classList.remove("expanded"); researchToggle.setAttribute("aria-expanded","false"); }
  });
  const root = new URL("./", document.baseURI);
  const asset = path => new URL(path, root).href;
  const esc = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const out = (url, text, cls = "text-link") => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${text} <span aria-hidden="true">↗</span></a>`;
  const photo = (path, alt, cls = "", lazy = true) => `<img src="${asset(path)}" alt="${esc(alt)}" class="${cls}"${lazy ? ' loading="lazy"' : ""}>`;
  const zoomFigure = (path, alt, caption = "") => `<button class="zoom-figure" type="button" data-zoom-src="${esc(asset(path))}" data-zoom-caption="${esc(caption || alt)}" aria-label="Enlarge figure">${photo(path, alt)}</button>`;
  const tag = (text, gold = false) => `<span class="pill${gold ? " gold" : ""}">${text}</span>`;
  const paper = key => window.PUBLICATIONS.find(p => p.key === key);
  const paperLink = (key, text = "Read the paper") => out(paper(key).url, text);
  const sectionHead = (kicker, title, link = "", linkText = "") => `<div class="section-heading"><div>${kicker ? `<p class="eyebrow">${kicker}</p>` : ""}<h2>${title}</h2></div>${link ? `<a class="text-link" href="${link}">${linkText} <span aria-hidden="true">↗</span></a>` : ""}</div>`;
  const pageHead = (kicker, title, description, extra = "") => {
    const original = {
      Research: {title:"Research",excerpt:'<em><strong>The unknown</strong> is but a fog to be dispersed; <br> <strong>knowledge</strong> is the true pillar of the world.</em>'},
      Publications: {title:"Publications"},
      "Tools & visualizations": {title:"Code development"},
      Photography: {title:"Seen from the Earth"}
    }[kicker];
    return `<div class="page-head wrap">${original?.title || title ? `<h1>${original?.title || title}</h1>` : ""}${original?.excerpt?`<p class="original-excerpt">${original.excerpt}</p>`:""}<p class="lede">${description}</p>${extra}</div>`;
  };

  function home() {
    return `<section class="home-hero">
      ${photo("assets/site/hero-firenze.webp", "Florence photographed by Lingrui Lin", "hero-scene", false)}<div class="hero-shade"></div>
      <div class="wrap hero-copy"><div class="hello-row">${photo("assets/site/portrait-lingrui.webp", "Lingrui Lin", "", false)}<div>Hello, I’m Lingrui.<span>Astrophysicist · Nanjing University</span></div></div>
      <h1>Welcome to my corner<br>of the Universe</h1>
      <p class="original-excerpt"><em>To know me or to define me...</em></p>
      <p>I study how cold gas moves, from molecular clouds to galaxy disks. I am curious about what connects these scales — and how that connection shapes the conditions for stars to form.</p>
      <div class="hero-actions"><a class="button" href="#research">My research</a><a class="button outline" href="#about">About me</a><a class="button outline" href="${asset("CV/Lingrui_CV.pdf")}" target="_blank" rel="noopener">CV ↗</a><a class="button outline" href="#gallery">My gallery</a></div></div>
      <div class="photo-caption">September 20, 2025 @ Firenze, Italy</div>
    </section>
    <div class="hero-bottom"><div class="wrap"><span><strong>Currently:</strong> PhD student at Nanjing University</span><span>Cold gas · Star formation · Galaxy dynamics</span></div></div>
    <section class="section wrap home-core">
      <div class="home-main">
        ${sectionHead("", "Research", "#research", "All research")}
        <a class="home-ecosystem" href="#research">
          ${photo("assets/research/galactic-dynamical-ecosystem.webp?v=20261208", "Galactic dynamical ecosystem diagram")}
          <div><strong>From clouds to galaxies.</strong><span>Clouds assemble from the gas in a galaxy, while the stars born within them reshape their surroundings.</span></div>
        </a>
        <article class="research-feature"><a class="feature-image" href="#research/triceps" aria-label="Read about the TRICEPS project">${photo("assets/research/AzTEC-159-paperI-atlas.webp", "Multiwavelength observations of AzTEC-159 from TRICEPS")}</a><div class="feature-copy">${tag("Ongoing · ALMA / JWST / VLA")}
        <h3>Cold gas disks<br>in the early Universe</h3><p>I lead the kinematic analysis of TRICEPS, a survey of 16 massive star-forming galaxies at redshifts 4–5.</p><a class="text-link" href="#research/triceps">Inside TRICEPS <span aria-hidden="true">→</span></a></div></article>
        <div class="research-pair"><article class="research-teaser">${photo("assets/research/alpha_vir_Figure1.webp", "Molecular-cloud virial parameter measurements")}<div>${tag("Nature Astronomy · 2025", true)}<h3>What supports a molecular cloud?</h3><p>Examining the balance between turbulent motions and gravity.</p><a class="text-link" href="#research/clouds">Read the story <span aria-hidden="true">→</span></a></div></article>
        <article class="research-teaser">${photo("fig/research/PKS_0529-549/CImom1_ALMAposter.jpg", "Observed atomic-carbon velocity field of PKS 0529-549")}<div>${tag("Astronomy & Astrophysics · 2025", true)}<h3>A cold disk at cosmic noon</h3><p>Resolved gas dynamics in a starburst radio galaxy.</p><a class="text-link" href="#research/cosmic-noon">Read the story <span aria-hidden="true">→</span></a></div></article></div>
      </div>
      <aside class="home-aside">
        <div class="aside-block">
          <h2>Tools and visualizations</h2>
          <div class="home-tool"><a href="${asset("tutorials/fish-calibration/")}" aria-label="FISH pipeline tutorial"><img src="${asset("tutorials/fish-calibration/fish-logo.png")}" alt="FISH — FAST Interstellar HI" loading="lazy"></a><p>FAST Interstellar HI · <a href="${asset("tutorials/fish-calibration/")}">Pipeline tutorial</a> · <a href="https://github.com/Astronlin/NJU_FAST_ISM" target="_blank" rel="noopener">GitHub</a></p></div>
          <div class="home-tool">
            <a href="${asset("interactive/TRICEPS/disk-merger-cube.html")}" target="_blank" rel="noopener" aria-label="Open RotVis">${photo("interactive/TRICEPS/rotvis-logo.png", "RotVis: interactive disk and merger visualization", "aside-photo")}</a>
            <p>RotVis · <a href="${asset("interactive/TRICEPS/disk-merger-cube.html")}" target="_blank" rel="noopener">Try RotVis</a> · <a href="${asset("interactive/TRICEPS/rotvis-manual.html")}" target="_blank" rel="noopener">User guide</a></p>
          </div>
          <a class="text-link" href="#tools" style="margin-top:16px">Explore the tools <span aria-hidden="true">→</span></a>
        </div>
        <div class="aside-block">
          <h2>Recent updates</h2>
          <div class="news-item"><time class="mono">Dec 2026</time><p>Completed a FAST 21 cm + MWISP CO census of cold atomic hydrogen across 169 outer-Galaxy molecular clouds. <a href="#hinsa">Visual showcase →</a></p></div>
          <div class="news-item"><time class="mono">2026</time><p>The TRICEPS survey and kinematic papers are under review at <em>Astronomy & Astrophysics</em>. <a href="#publications/review">See the manuscripts →</a></p></div>
          <div class="news-item"><time class="mono">Oct 2026</time><p>Our coauthored study of the broad-line region in NGC 1068 has been published in <em>MNRAS</em>. <a href="#publications">Publication list →</a></p></div>
          <div class="news-item"><time class="mono">Jul 2026</time><p>I shared our TRICEPS work at EAS in Lausanne and at the galaxy-dynamics workshop in Sexten.</p></div>
        </div>
      </aside>
    </section>
    <section class="personal-strip"><div class="wrap home-footer-band">
      <div class="band-gallery">
        <div><h2>Seen from<br>the Earth.</h2><p>Photographs from home, fieldwork, and places along the way.</p><a class="text-link" href="#gallery">Through my lens <span aria-hidden="true">↗</span></a></div>
        <div class="personal-images"><div>${photo("fig/ganyu_seaside/A.jpeg", "The seaside in Ganyu, Lingrui's hometown")}<small>Ganyu · Home by the sea</small></div><div>${photo("fig/Aug29_2026_Rome/Rome_DSC2028 Large.jpeg", "Inside the Colosseum in Rome")}<small>Rome · August 2026</small></div></div>
      </div>
      <div class="contact-section"><h2>Get in touch</h2><p>Feel free to reach out by email.</p><div class="contact-emails"><a class="text-link" href="mailto:lingruiphd@smail.nju.edu.cn">lingruiphd@smail.nju.edu.cn <span aria-hidden="true">↗</span></a><a class="text-link" href="mailto:lingruiism@gmail.com">lingruiism@gmail.com <span aria-hidden="true">↗</span></a></div><p class="original-excerpt"><em>In the beginning, there was darkness; Until someone set themselves aflame; Only then did the Universe know light</em></p></div>
    </div></section>`;
  }

  function research() {
    return pageHead("Research", "Following the gas<br>across scales.", "My research connects the physics of interstellar gas with the dynamics of galaxies. I use radio and (sub-)millimeter observations to study molecular clouds, atomic gas, and resolved galaxy disks—from the Milky Way to the early Universe.", '<nav class="subnav" aria-label="Research projects"><a href="#research/triceps">Early galaxy disks</a><a href="#research/cosmic-noon">Cosmic noon</a><a href="#research/clouds">Molecular clouds</a><a href="#research/atomic">Atomic gas</a></nav>') + `<div class="wrap">
    <section class="research-question"><h2>How does a galaxy set the conditions<br>for its local star formation?</h2><figure class="research-banner"><a href="${asset("assets/research/galactic-dynamical-ecosystem.pdf?v=20261208")}" target="_blank" rel="noopener" aria-label="View the galactic dynamical ecosystem diagram at full resolution">${photo("assets/research/galactic-dynamical-ecosystem.webp?v=20261208","Galactic dynamical ecosystem: disk rotation, shear, and spiral or bar flows connect to gas assembly, relative cloud motions, turbulence, self-gravity, star formation, and stellar feedback.","",false)}</a></figure><p>These projects address a common question: how do gas motions on galactic scales relate to those of smaller structures, and how are they connected to star formation?</p></section>
    <article class="project" id="project-triceps"><div class="project-grid"><div><div class="project-meta">${tag("Ongoing")}${tag("Redshift 4–5")}</div><h2>How early do<br>galaxy disks settle?</h2><p class="project-takeaway">Rotation already dominates dynamical support in massive z = 4–5 galaxies, suggesting settled inner disks within the first 1.5 Gyr.</p><p>TRICEPS — Tracing Resolved Ionized Carbon Emission in Primeval Systems — combines ALMA, JWST, and VLA observations of 16 massive galaxies at redshifts 4–5. ALMA resolves the [C II] emission and dust continuum at about 0.8 kpc, while multi-band JWST images trace the stars and star formation. CO observations, including VLA measurements of CO(1–0), probe the molecular gas.</p><p>The survey reveals rotating gas disks throughout the sample, including galaxies with signs of tidal interaction. I lead the kinematic analysis, which finds that rotation provides most of the support against gravity despite the galaxies’ intense star formation. Their high rotation speeds and central mass concentrations suggest that the inner structures of massive galaxies were already established within the first 1.5 billion years of cosmic history.</p><p>We also find relationships between gas velocity dispersion and tracers of star formation. Comparisons with models are consistent with stellar feedback supplying the energy needed to maintain the gas motions. I am now developing mass models to study how gas, stars, and dark matter contribute to these galaxies’ gravitational potentials.</p><p class="role">First author of TRICEPS III; second author of the survey paper, TRICEPS I. Both manuscripts are under review at Astronomy & Astrophysics.</p><div class="paper-links">${paperLink("2026arXiv260930375L", "TRICEPS I on arXiv")}<a class="text-link" href="#publications/review">Manuscripts →</a></div></div><figure class="project-visual">${zoomFigure("assets/research/AzTEC-159-paperI-atlas.webp", "AzTEC-159 multiwavelength atlas", "AzTEC-159 (z ≈ 4.57): JWST stellar emission and 160-μm dust continuum (top); ALMA [C II] intensity, velocity field showing regular rotation, and velocity dispersion (bottom).")}<figcaption class="figure-caption">AzTEC-159 (z ≈ 4.57): JWST stellar emission and 160-μm dust continuum (top); ALMA [C II] intensity, velocity field showing regular rotation, and velocity dispersion (bottom).<span class="zoom-hint">Click to enlarge</span></figcaption></figure></div></article>
    <article class="project" id="project-cosmic-noon"><div class="project-grid reverse"><div><div class="project-meta">${tag("Published · 2025", true)}${tag("Redshift ≈ 2.6")}</div><h2>A dynamically cold disk<br>at cosmic noon.</h2><p class="project-takeaway">ALMA [C I] kinematics of PKS 0529–549 reveal a rotation-supported cold disk coexisting with an AGN, intense starburst, and gas tails.</p><p>PKS 0529–549 is a starburst radio galaxy with an active galactic nucleus. I used ALMA observations of atomic carbon, [C I], to study the motions of its molecular gas and the mass distribution of the galaxy.</p><p>We found a rotation-supported disk alongside gas tails and an anomalous kinematic structure near the center. Regular rotation can therefore coexist with noncircular motions, intense star formation, and an active nucleus. The tails may reflect a past interaction, although their origin remains uncertain.</p><p>The rotation curve also places limits on the gas and stellar masses that disagree with estimates based on standard methods. These discrepancies show how gas dynamics can independently test our interpretation of a galaxy’s gas and stars. They also illustrate why the dark-matter content is difficult to constrain without better knowledge of the baryonic mass.</p><p class="role">First-author study published in Astronomy & Astrophysics, developed through collaborations with Carlos De Breuck and Federico Lelli.</p>${paperLink("2025A&A...693A..91L")}</div><figure class="project-visual">${zoomFigure("assets/research/PKS-plots.webp", "Observed and modeled gas dynamics in PKS 0529-549", "PKS 0529–549 (z ≈ 2.57): ALMA [C I] velocity field, kinematic disk modeling, and noncircular gas motions.")}<figcaption class="figure-caption">PKS 0529–549 (z ≈ 2.57): ALMA [C I] velocity field, kinematic disk modeling, and noncircular gas motions.<span class="zoom-hint">Click to enlarge</span></figcaption></figure></div></article>
    <article class="project" id="project-clouds"><div class="project-grid"><div><div class="project-meta">${tag("Published · 2025", true)}${tag("Milky Way & nearby dwarfs")}</div><h2>What supports<br>a molecular cloud?</h2><p class="project-takeaway">In many outer-Galaxy and dwarf-galaxy clouds, turbulence alone is insufficient to balance self-gravity, pointing to additional magnetic support.</p><p>Stars form in molecular clouds, whose motions reflect the interplay of gravity, turbulence, external pressure, and magnetic fields. Understanding their dynamical state helps us understand the conditions in which stars form.</p><p>Our observations show that turbulence alone cannot balance self-gravity in many clouds in the outer Galaxy and nearby dwarf galaxies. This challenges the common picture of a balance between turbulent and gravitational energies. Magnetic fields may provide additional support.</p><p>We also considered how weaker turbulence injection from galactic rotation and stellar feedback could contribute to the low cloud velocity dispersions in the outer Galaxy. The study began during my undergraduate years and grew through follow-up observing proposals and analysis. It drew my attention to how the wider galactic environment relates to the conditions within star-forming clouds.</p><p class="role">First-author study published in Nature Astronomy.</p>${paperLink("2025NatAs...9..406L")}</div><figure class="project-visual">${zoomFigure("assets/research/alpha_vir_Figure1.webp", "Cloud virial parameters from the Nature Astronomy study", "Sample distribution across the Galactic disk (left) and cloud virial parameters vs. gas-phase metallicity across the Milky Way and nearby dwarf galaxies (right).")}<figcaption class="figure-caption">Sample distribution across the Galactic disk (left) and cloud virial parameters vs. gas-phase metallicity across the Milky Way and nearby dwarf galaxies (right).<span class="zoom-hint">Click to enlarge</span></figcaption></figure></div></article>
    <article class="project" id="project-atomic"><div class="project-grid reverse"><div><div class="project-meta">${tag("In preparation")}${tag("FAST + MWISP CO")}${tag("Outer Galaxy · 11.6–21.7 kpc")}</div><h2>Atomic gas within molecular clouds.</h2><p class="project-takeaway">Across 169 outer-Galaxy molecular clouds, strong HINSA detections reach 6.4%–17.6%, while stacking 85 bright-background non-detections bounds the typical cold H I fraction to &lt;0.58%.</p><p>Using FAST 21 cm observations paired with MWISP CO (J = 1–0) cubes, I reconstructed unabsorbed H I backgrounds with a 3D spatio-spectral Gaussian process across 169 outer-disk clouds out to R_gc = 21.7 kpc.</p><p>We identify three strong and seven moderate absorption candidates, alongside excess H I emission against faint backgrounds. Stacking bright-background sightlines reveals no clear evidence for a widespread enhancement of cold H I/H2 in the outer disk. I also built the FISH calibration pipeline and HINSA fitting tools for this work.</p><div class="paper-links"><a class="text-link" href="#hinsa">Explore the visual showcase →</a><a class="text-link" href="#tools">Explore the pipelines →</a><a class="text-link" href="#publications">Related coauthored work →</a></div></div><figure class="project-visual">${zoomFigure("assets/research/hinsa/fig1-representative.webp", "Representative outer-Galaxy clouds spanning strong H I self-absorption and excess H I emission", "Representative outer-Galaxy clouds: strongest absorption in G38.150+1.333 (+6.63σ), compact absorption in G37.800+1.142 (+5.25σ), and CO-aligned H I excess in G36.917+0.000 (−5.35σ).")}<figcaption class="figure-caption">Representative outer-Galaxy clouds: strongest absorption in G38.150+1.333 (+6.63σ), compact absorption in G37.800+1.142 (+5.25σ), and CO-aligned H I excess in G36.917+0.000 (−5.35σ).<span class="zoom-hint">Click to enlarge</span></figcaption></figure></div></article></div>`;
  }

  const HINSA_VIEWS = {
    sweep: {
      src: "assets/research/hinsa/fast-hi-channels.webp",
      alt: "Animated FAST 21 cm H I channel maps sweeping across the outer Galactic disk strip (l = 34°–45°)",
      caption: "Animated FAST 21 cm velocity sweep (0.5 km/s steps) across the contiguous Sun17 strip (l ≈ 34°–45°). Cyan circles mark outer-Galaxy CO clouds appearing at each velocity; the green star marks the strongest absorption detection, G38.150+1.333."
    },
    snapshot: {
      src: "assets/research/hinsa/channel-map-poster.webp",
      alt: "FAST 21 cm H I channel map snapshot at V_LSR = -52.0 km/s",
      caption: "Channel snapshot at V_LSR = −52.0 km/s (0.5 km/s bin) showing bright outer-arm H I emission, active CO clouds (cyan circles), and G38.150+1.333 (green star)."
    },
    footprint: {
      src: "assets/research/hinsa/footprint-map.webp",
      alt: "FAST H I survey footprint covering 158 Sun17 outer-Galaxy molecular clouds",
      caption: "FAST 21 cm peak brightness map (−70 to −40 km/s) showing all 158 Sun17 clouds classified into strong absorption (red stars), moderate candidates (amber squares), H I excess (blue circles), and non-detections (gray dots)."
    }
  };
  const HINSA_TABS = [
    {
      id: "method",
      label: "01 · 3D-GP Method",
      src: "assets/research/hinsa/method-3dgp.webp",
      title: "Reconstructing the unabsorbed H I background in 3D",
      lead: "Rather than fitting a 1D baseline to a single spectrum, we predict the cloud-free 21 cm emission using an anisotropic 3D spatio-spectral Gaussian process trained on unmasked voxels surrounding each cloud.",
      points: [
        "CO-based 3D mask: native 55″ 12CO and 13CO emission is dilated to the 3.01′ FAST beam and thermally broadened so zero cloud channels enter training.",
        "Correlated uncertainty: the Matérn-5/2 + WhiteKernel GP predicts both T_bg,3D(v) and its full channel-to-channel covariance.",
        "Control-calibrated significance: signed S_GP = W_abs / W_err yields SD ≈ 1 across 338 velocity-shifted (±9 km/s) controls."
      ],
      caption: "Three-step 3D-GP pipeline on G38.150+1.333: 3D CO mask (left), predicted background and H I deficit (middle), and signed significance against 338 shifted controls (right)."
    },
    {
      id: "clouds",
      label: "02 · Representative Clouds",
      src: "assets/research/hinsa/fig1-representative.webp",
      title: "Absorption against bright backgrounds, excess against faint ones",
      lead: "Across 169 clouds, the signed 3D-GP residual ΔT = T_bg,3D − T_obs captures both cold H I self-absorption (ΔT > 0) and CO-aligned excess H I emission (ΔT < 0) in a single homogeneous framework.",
      points: [
        "G38.150+1.333 (+6.63σ): strongest outer-Galaxy HINSA detection, aligned in velocity and 2D spatial morphology (r = +0.26) with CO.",
        "G37.800+1.142 (+5.25σ): compact absorption robust across all five mask variants tested.",
        "G36.917+0.000 (−5.35σ): CO-aligned H I excess emission emerging where the 21 cm background is fainter (~48 K)."
      ],
      caption: "Observed FAST H I and 3D-GP background (left), ΔT vs. 12CO/13CO spectra (middle), and 2D ΔT map overlaid with CO contours (right)."
    },
    {
      id: "population",
      label: "03 · Population (169 Clouds)",
      src: "assets/research/hinsa/fig2-population.webp",
      title: "What drives H I absorption across the outer disk?",
      lead: "Comparing all 169 clouds (158 Sun17 drift-scan + 11 far-outer Sun15 OTF clouds) against 338 shifted controls shows that two observational factors govern the signed residual.",
      points: [
        "Background contrast: S_GP rises strongly with background brightness T_bg (Spearman ρ = +0.47, p = 1.8×10⁻¹⁰); absorption concentrates above 70 K.",
        "Spatial match with CO: S_GP tracks the 2D Pearson correlation r between ΔT and beam-matched 12CO (ρ = +0.60, p = 5.8×10⁻¹⁸).",
        "No radial gradient: no statistically significant trend appears with Galactocentric radius R_gc (11.6–21.7 kpc) or height |z|."
      ],
      caption: "Population diagnostics across 169 outer-Galaxy clouds vs. 338 velocity-shifted controls, showing strong correlations with T_bg and 2D CO match."
    },
    {
      id: "stacks",
      label: "04 · Cold H I / H2 & Stacks",
      src: "assets/research/hinsa/fig3-hih2-summary.webp",
      title: "Individual detections vs. the broader cloud population",
      lead: "While the three strong detections exhibit elevated cold atomic fractions (6.4%–17.6%), stacking non-detections separates rare contrast-selected sightlines from the typical outer-disk cloud.",
      points: [
        "Bright-background stack (T_bg ≥ 70 K, n = 85): no significant mean absorption, placing a 95% upper bound of <0.58% at T_k = 15 K (<0.94% at 20 K).",
        "Comparable to inner Galaxy & LMC: the stacked bound matches Milky Way bones (0.05%–0.72%) and LMC GMCs (0.05%–0.34%).",
        "Faint-background stack (T_bg < 70 K, n = 70): stacks cleanly to CO-centered excess H I emission (−5.7σ)."
      ],
      caption: "Left: N_cold(H I)/N(H2) vs. R_gc comparing individual candidates, upper limits, the bright-background stack, Milky Way bones, and LMC clouds. Right: aligned stacked ΔT spectra split at T_bg = 70 K."
    }
  ];

  function renderHinsaTab(tabId) {
    const t = HINSA_TABS.find(x => x.id === tabId) || HINSA_TABS[0];
    const panel = document.getElementById("hinsa-panel");
    if (!panel) return;
    panel.innerHTML = `<figure class="project-visual">${zoomFigure(t.src, t.title, t.caption)}<figcaption class="figure-caption">${t.caption}<span class="zoom-hint">Click to enlarge</span></figcaption></figure><div class="story-panel-copy"><h3>${t.title}</h3><p>${t.lead}</p><ul>${t.points.map(pt => `<li>${pt}</li>`).join("")}</ul></div>`;
    document.querySelectorAll("[data-hinsa-tab]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.hinsaTab === t.id)));
    window.siteLanguage?.translate(panel);
  }

  function renderHinsaStage(viewId) {
    const v = HINSA_VIEWS[viewId] || HINSA_VIEWS.sweep;
    const holder = document.getElementById("hinsa-stage-media");
    if (!holder) return;
    holder.innerHTML = `${zoomFigure(v.src, v.alt, v.caption)}<figcaption class="figure-caption">${v.caption}<span class="zoom-hint">Click to enlarge</span></figcaption>`;
    document.querySelectorAll("[data-hinsa-view]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.hinsaView === viewId)));
    window.siteLanguage?.translate(holder);
  }

  function hinsa() {
    return `<div class="wrap"><section class="story-head">
      <a class="text-link story-back" href="#research">← Back to Research</a>
      <div class="project-meta">${tag("In preparation")}${tag("FAST 21 cm + MWISP CO")}${tag("Outer Galaxy · 11.6–21.7 kpc")}</div>
      <h1>A FAST Census of Cold Atomic Hydrogen toward Outer-Galaxy Molecular Clouds</h1>
      <p class="lede">Does lower metallicity in the outer Milky Way leave a larger reservoir of cold atomic hydrogen inside molecular clouds? Using FAST 21 cm mapping and MWISP CO cubes, we test this across 169 clouds from 11.6 to 21.7 kpc.</p>
      <div class="story-metrics">
        <div class="story-metric"><strong>169</strong><span>Outer-Galaxy CO clouds</span><small>158 Sun17 + 11 far-outer Sun15 OTF (11.6–21.7 kpc)</small></div>
        <div class="story-metric"><strong>3 + 7</strong><span>Strong &amp; moderate candidates</span><small>6.4%–17.6% cold H I/H2 in the 3 strong detections</small></div>
        <div class="story-metric"><strong>&lt; 0.58%</strong><span>Bright-background stack</span><small>95% upper bound across 85 sightlines (T_k = 15 K)</small></div>
        <div class="story-metric"><strong>338</strong><span>Velocity-shifted controls</span><small>±9 km/s null controls calibrating 3D-GP errors</small></div>
      </div>
    </section>
    <section class="story-concepts" aria-label="Physical picture and survey geometry">
      <figure class="story-concept">
        <h3>Why background brightness matters</h3>
        ${zoomFigure("assets/research/hinsa/sightline-schematic.webp", "Schematic contrasting H I self-absorption against bright 21 cm backgrounds and excess H I emission against faint backgrounds", "Against bright 21 cm backgrounds (≥70 K), cold atomic gas inside molecular clouds absorbs background emission (ΔT > 0); against faint backgrounds (<70 K), clouds and their atomic envelopes appear in net excess emission (ΔT < 0).")}
        <figcaption class="figure-caption">Against bright 21 cm backgrounds (≥70 K), cold H I absorbs background emission (ΔT &gt; 0); against faint backgrounds (&lt;70 K), clouds appear in net excess emission (ΔT &lt; 0).<span class="zoom-hint">Click to enlarge</span></figcaption>
      </figure>
      <figure class="story-concept">
        <h3>Galactic context &amp; metallicity gradient</h3>
        ${zoomFigure("assets/research/hinsa/milkyway-geometry.webp", "Top-down Milky Way schematic showing the 158 Sun17 strip clouds and 11 Sun15 far-outer OTF clouds along the radial metallicity gradient", "Top-down Milky Way view of all 169 clouds: the contiguous Sun17 strip (11.6–14.1 kpc, LMC-like metallicity) plus 11 far-outer Sun15 OTF clouds reaching 21.7 kpc (~0.3 Z_sun).")}
        <figcaption class="figure-caption">Top-down Milky Way view of all 169 clouds: the contiguous Sun17 strip (11.6–14.1 kpc) plus 11 far-outer Sun15 OTF clouds reaching 21.7 kpc along the Galactic metallicity gradient.<span class="zoom-hint">Click to enlarge</span></figcaption>
      </figure>
    </section>
    <section class="story-stage">
      <div class="story-stage-bar">
        <h2>FAST 21 cm velocity sweep &amp; survey footprint</h2>
        <div class="story-switch" role="group" aria-label="Survey map view">
          <button type="button" data-hinsa-view="sweep" aria-pressed="true">Animated sweep</button>
          <button type="button" data-hinsa-view="snapshot" aria-pressed="false">Snapshot (−52 km/s)</button>
          <button type="button" data-hinsa-view="footprint" aria-pressed="false">Survey footprint</button>
        </div>
      </div>
      <figure id="hinsa-stage-media" class="project-visual"></figure>
    </section>
    <section class="story-explorer">
      <h2>Inside the census</h2>
      <div class="story-tabs" role="tablist" aria-label="Study sections">
        ${HINSA_TABS.map((t, i) => `<button type="button" class="story-tab" role="tab" data-hinsa-tab="${t.id}" aria-selected="${i === 0}">${t.label}</button>`).join("")}
      </div>
      <div id="hinsa-panel" class="story-panel" role="tabpanel"></div>
    </section>
    <section class="section">
      <h2>Key takeaways</h2>
      <div class="story-takeaways">
        <article class="story-card"><h3>Contrast selects detections</h3><p>Individual HINSA detections occur preferentially against bright 21 cm backgrounds (median ~84–87 K), while faint backgrounds show net excess H I emission.</p></article>
        <article class="story-card"><h3>No widespread enhancement</h3><p>Stacking 85 bright-background non-detections bounds the typical cold H I/H2 ratio to &lt;0.58% (95% CL), consistent with inner-Galaxy bones and LMC clouds.</p></article>
        <article class="story-card"><h3>Open reduction tools</h3><p>All FAST 19-beam cubes were reduced with the open-source FISH pipeline, paired with a control-calibrated 3D-GP background estimator.</p></article>
      </div>
      <div class="story-footer-actions">
        <a class="button" href="${asset("tutorials/fish-calibration/")}">FISH calibration pipeline</a>
        <a class="button outline" href="https://github.com/Astronlin/HINSA-codes" target="_blank" rel="noopener">HINSA fitting code ↗</a>
        <a class="text-link" href="#research">All research projects →</a>
      </div>
    </section></div>`;
  }

  const groupNames = {first:"First-author papers",coauthor:"Coauthored papers",review:"Submitted / under review",other:"Other contributions"};
  const filterNames = {all:"All",first:"First-author",coauthor:"Coauthored",review:"Submitted / under review",other:"Other"};
  function publications(filter = "all") {
    if (!(filter in filterNames)) filter = "all";
    const refereedCount = window.PUBLICATIONS.filter(p => p.group === "first" || p.group === "coauthor").length;
    const reviewCount = window.PUBLICATIONS.filter(p => p.group === "review").length;
    return pageHead("Publications", "The written record.", "Research articles, current manuscripts, and other contributions.") + `<div class="wrap"><div class="publications-top"><p class="pub-count">${refereedCount} <span>refereed / accepted papers</span> · ${reviewCount} <span>submitted / under review</span></p><label><span class="sr-only">Search publications</span><input id="pub-search" class="pub-search" type="search" placeholder="Search title, author, or year…" aria-label="Search publications"></label></div><div class="filters" aria-label="Filter publications">${Object.keys(filterNames).map(k=>`<button class="filter${k===filter?" active":""}" data-pub-filter="${k}" aria-pressed="${k===filter}">${filterNames[k]}${k==="all"?"":` <span>(${window.PUBLICATIONS.filter(p=>p.group===k).length})</span>`}</button>`).join("")}</div><div id="pub-results" aria-live="polite"></div><p class="publication-note"><a class="text-link" href="${asset("CV/Lingrui_CV.pdf")}" target="_blank" rel="noopener">Download my CV ↗</a></p></div>`;
  }

  function renderPublications(filter = "all", query = "") {
    const result=document.querySelector("#pub-results"); if(!result)return;
    const filtered=window.PUBLICATIONS.filter(p=>(filter==="all"||p.group===filter)&&`${p.title} ${p.authors.join(" ")} ${p.journal} ${p.year}`.toLowerCase().includes(query.toLowerCase().trim()));
    const order=["first","coauthor","review","other"];
    result.innerHTML=filtered.length?order.map(group=>{
      const entries=filtered.filter(p=>p.group===group).sort((a,b)=>Number(b.year)-Number(a.year));if(!entries.length)return "";
      return `<section aria-label="${groupNames[group]}"><h2 class="pub-heading">${groupNames[group]}</h2>${entries.map(p=>{
        const names=p.authorDisplay ? esc(p.authorDisplay) : p.authors.slice(0,3).map(n=>n==="Lin"?"<strong>Lin</strong>":esc(n)).join(", ")+(p.authors.length>3?" et al.":"");
        const detail=[p.volume,p.pages&&p.pages!==p.volume?p.pages:""] .filter(Boolean).join(", ");
        return `<article class="pub-row"><div class="pub-year">${esc(p.year)}</div><div><h3 class="pub-title">${esc(p.title)}</h3><p class="pub-authors">${names}</p>${p.authorNote ? `<p class="pub-status">${esc(p.authorNote)}</p>` : ""}<p class="pub-journal"><em>${esc(p.journal)}</em>${detail?`, ${esc(detail)}`:""}</p>${p.status!=="Published"?`<p class="pub-status">${esc(p.status)}</p>`:""}</div>${p.url?out(p.url,p.url.includes("arxiv.org")?"arXiv":"Paper","pub-out"):""}</article>`;
      }).join("")}</section>`;
    }).join(""):'<p class="empty">No publications match that search.</p>';
    window.siteLanguage?.translate();
  }

  function tools() {
    const items=[
      {number:"01",type:"Interactive visualization",name:"RotVis",text:"An interactive comparison of rotating disks and mergers, with adjustable viewing geometry, beam, and velocity separation.",url:asset("interactive/TRICEPS/disk-merger-cube.html"),label:"Try RotVis",more:asset("interactive/TRICEPS/rotvis-manual.html")},
      {number:"02",type:"Interactive visualization",name:"Velocity harmonics",text:"Harmonic components of projected velocity fields, including circular rotation and radial motion.",url:asset("interactive/harmonics/index.html"),label:"Explore harmonics"},
      {number:"03",type:"Interactive visualization",name:"Power & spatial scales",text:"An interactive visualization of Fourier power, variance across spatial scales, and cumulative velocity statistics.",url:asset("interactive/power-spectrum/index.html"),label:"Explore the spectrum"},
      {number:"04",type:"Open-source spectral analysis",name:"HINSA fitting",text:"Tools for identifying and fitting H I narrow self-absorption with the second-derivative method and MCMC.",url:"https://github.com/Astronlin/HINSA-codes",label:"View on GitHub"}
    ];
    return pageHead("Tools & visualizations", "Ideas you can<br>interact with.", "Interactive visualizations and open-source pipelines for gas dynamics and radio astronomy.") + `<div class="wrap section"><div class="tool-spotlight">${photo("tutorials/fish-calibration/fish-logo.png", "FISH — FAST Interstellar HI")}<div><h3>FISH — FAST Interstellar HI</h3><p>A Python pipeline for FAST spectral-line observations: CAL extraction, temperature calibration, RFI identification, baseline subtraction, spectral resampling and cube gridding.</p><div class="tool-spotlight-actions"><a class="button" href="${asset("tutorials/fish-calibration/")}">Quick start</a><a class="button outline" href="${asset("tutorials/fish-calibration/detailed.html")}">Detailed guide</a><a class="button outline" href="https://github.com/Astronlin/NJU_FAST_ISM/blob/main/docs/user_guide_zh.md" target="_blank" rel="noopener">中文指南</a><a class="button outline" href="https://github.com/Astronlin/NJU_FAST_ISM" target="_blank" rel="noopener">GitHub</a></div></div></div>${items.map(t=>`<article class="tool-row"><div class="tool-number">${t.number}</div><div><p class="tool-type">${t.type}</p><h3>${t.name}</h3><p>${t.text}</p></div><div class="tool-action">${out(t.url,t.label)}${t.more?out(t.more,"User guide"):""}</div><a class="tool-arrow" href="${esc(t.url)}" target="_blank" rel="noopener" aria-label="Open ${t.name}">↗</a></article>`).join("")}</div>`;
  }

  function about() {
    return `<div class="wrap"><section class="about-intro"><div><h1>About me</h1><p class="original-excerpt"><em>About <strong>an ever-evolving self</strong>, <br> with much left to discover...</em></p><p>你好! Hello! Ciao! Glad you're here.</p><p>I am Lingrui Lin (林令瑞), a PhD student at Nanjing University, China.</p><p>My research has taken me from molecular clouds in the Milky Way to galaxy disks in the early Universe. Although these projects concern different systems, together they have made me increasingly curious about how motions within star-forming gas connect to the galaxy as a whole.</p><p>Outside research, I enjoy traveling with a camera and playing table tennis.</p><div class="hero-actions">${out(asset("CV/Lingrui_CV.pdf"),"Download my CV","button")}<a class="text-link" href="mailto:lingruiphd@smail.nju.edu.cn">Get in touch →</a></div></div>${photo("assets/site/portrait-lingrui.webp","Lingrui Lin","about-portrait",false)}</section>
    <section class="section two-col" style="padding-top:15px"><div><h2>Education and research</h2><div class="timeline"><div class="timeline-item"><time>2021–present</time><div><h3>PhD · Nanjing University</h3><p>Multiscale gas dynamics in galaxies.<br>Supervisor: Zhi-Yu Zhang.</p></div></div><div class="timeline-item"><time>2025–2026</time><div><h3>Research visit · INAF–Arcetri</h3><p>A CSC-supported visit with Federico Lelli, working on the cold-gas dynamics of TRICEPS galaxies.</p></div></div><div class="timeline-item"><time>2023 & 2026</time><div><h3>Scientific visits · ESO Garching</h3><p>A three-month Early-Career Scientific Visitor stay in 2023, hosted by Carlos De Breuck, and a return visit in May 2026.</p></div></div><div class="timeline-item"><time>2017–2021</time><div><h3>BSc · Nanjing University</h3><p>My molecular-cloud work began during my undergraduate studies. My bachelor's thesis examined atomic gas in IC 443.</p></div></div></div></div><div><h2>Beyond my own projects.</h2><ul class="service-list"><li>Organizing scientific discussions<span>Frontiers of high-redshift galaxies and the ISM · NJU, fall 2026</span></li><li>Teaching assistant<span>Interstellar Medium · spring 2024<br>Astronomical Literature—Reading and Writing · spring 2025</span></li><li>Building and sharing analysis tools<span>FAST calibration, HINSA fitting, and interactive scientific visualizations</span></li><li>Learning through collaboration<span>Research connections across Europe, East Asia, and North America</span></li></ul><a class="text-link" href="${asset("CV/Lingrui_CV.pdf")}" target="_blank" rel="noopener" style="margin-top:25px">The full academic record ↗</a></div></section>
    <section class="section two-col"><div><h2>As an astronomer</h2><p>My research is based mainly on radio and millimeter observations. I have led ten observing programs and worked with data from both single-dish telescopes and interferometers. I am experienced in taking a project from the observing proposal through data reduction and analysis to publication.</p><p>For TRICEPS, I reduced all ALMA data presented in the survey and kinematic papers, as well as all VLA data obtained for the project to date. I also develop and share software for analyzing radio observations and interactive visualizations of gas motions.</p><p class="role">PI observing programs: ALMA, NOEMA, SMA, IRAM 30-m, JCMT, SMT, FAST, GBT, and Effelsberg.</p><a class="text-link" href="#tools">Code and visualizations →</a></div><div><h2>Recent awards and training</h2><ul class="service-list"><li>Zhujian Program for Doctoral Students<span>Nanjing University · 2026–present</span></li><li>China Scholarship Council support<span>Research visit to INAF–Arcetri · September 2025–September 2026</span></li><li>National Scholarship<span>China · 2025</span></li><li>1st China Astrochemistry Summer School<span>Xiamen University · July 2025 · Poster prize</span></li><li>JWST Data and Science Summer School<span>Westlake University · July 2025 · Hands-on data-reduction training</span></li></ul></div></section>
    <section class="about-personal"><div><h2>Growing up<br>near the sea.</h2><p>I was born in Ganyu, Lianyungang, Jiangsu (江苏省连云港市赣榆区), China, and grew up near the sea.</p><p>I like to record the world with my camera, both close to home and when traveling.</p><a class="text-link" href="#gallery" style="margin-top:25px">A few things I have seen ↗</a></div><div>${photo("fig/ganyu_seaside/A.jpeg","Ganyu seaside")}<p class="about-caption">Ganyu, Jiangsu · A view from home</p></div></section><section class="about-pingpong" aria-labelledby="pingpong-title"><h2 id="pingpong-title">Ping-pong</h2><p>My favorite sport is table tennis (ping-pong, 乒乓球). During my time in Florence, I enjoyed playing at the <a class="text-link" href="https://www.ssdciattfirenze.it/wp/" target="_blank" rel="noopener">local table-tennis club ↗</a>.</p><div class="pingpong-photos"><figure>${photo("fig/pingpong.jpeg","Table tennis in Nanjing")}<figcaption>Nanjing</figcaption></figure><figure>${photo("fig/pingpong-florence-reduce.jpeg","Table tennis in Florence")}<figcaption>Florence</figcaption></figure></div></section></div>`;
  }

  const albums = window.GALLERY_COLLECTIONS;
  const photos = albums.flatMap(album => album.paths.map((path, index) => ({
    path, title: album.title + " · Photo " + (index + 1), place: album.title, group: album.group
  })));
  function gallery() {
    return `<section class="gallery-banner">${photo("assets/site/banner-rome.webp","Inside the Colosseum, Rome","",false)}<div class="gallery-banner-shade"></div><div class="wrap"><h1>Seen from the Earth</h1></div><span class="photo-caption">Inside the Colosseum (August 29, 2026, Rome)</span></section>` + pageHead("Gallery introduction", "", "Places I have lived, places I have visited, and a few moments I wanted to keep.") + `<div class="wrap"><div class="filters" aria-label="Filter photographs">${[ ["all","All"],["places","On the road"],["home","Close to home"],["sky","Looking up"],["pets","AI pets"] ].map(([k,t])=>`<button class="filter${k==="all"?" active":""}" data-gallery-filter="${k}" aria-pressed="${k==="all"}">${t}</button>`).join("")}</div><div class="gallery-albums" id="gallery-results"></div></div>`;
  }
  function petExhibition() {
    const pets = [
      {name:"Nahida", detail:"Animation showcase", file:"nahida-preview.mp4"},
      {name:"Mavuika", detail:"Motorcycle animation showcase", file:"mavuika-motorcycle-preview.mp4"}
    ];
    return `<section class="gallery-album ai-pets"><div class="album-heading"><h2>AI pets</h2></div><div class="pet-exhibitions">${pets.map(p => `<article class="pet-exhibition"><h3>${p.name}</h3><p>${p.detail}</p><video controls loop playsinline preload="metadata" aria-label="${p.name} — ${p.detail}"><source src="${asset("assets/gallery/ai-pets/" + p.file)}" type="video/mp4"></video></article>`).join("")}</div><p class="pet-credit">AI-generated fan animations · Genshin Impact character designs © HoYoverse.</p></section>`;
  }
  function renderGallery(filter="all") {
    let offset = 0;
    document.querySelector("#gallery-results").innerHTML = albums.map((album, index) => {
      const first = offset; offset += album.paths.length;
      if (filter !== "all" && album.group !== filter) return "";
      return `<section class="gallery-album"><div class="album-heading"><h2>${esc(album.title)}</h2><div class="album-controls"><button data-scroll-row="${index}" data-direction="-1" aria-label="Previous photos in ${esc(album.title)}">←</button><button data-scroll-row="${index}" data-direction="1" aria-label="Next photos in ${esc(album.title)}">→</button></div></div><div class="scroll-row" id="photo-row-${index}" tabindex="0" role="region" aria-label="${esc(album.title)} — scrollable photographs">${album.paths.map((path, i) => `<button class="scroll-photo" data-photo="${first + i}" aria-label="Enlarge ${esc(album.title)} photo ${i + 1}">${photo(path, album.title + " · Photo " + (i + 1))}</button>`).join("")}</div></section>`;
    }).join("") + (filter === "all" || filter === "pets" ? petExhibition() : "");
    window.siteLanguage?.translate();
  }

  let currentFilter="all";
  let initial=true;
  function render() {
    const [page="home",sub=""]=(location.hash.slice(1)||"home").split("/");
    const pages={home,research,hinsa,publications,tools,about,gallery};
    if(!pages[page]){main.innerHTML='<div class="wrap not-found"><h1>Page not found.</h1><p><a class="text-link" href="#home">Return home →</a></p></div>';return;}
    currentFilter=page==="publications"&&sub in filterNames?sub:"all";
    main.innerHTML=pages[page](currentFilter);
    const pageTitleMap={home:"My corner of the Universe",hinsa:"Outer-Galaxy HINSA Census"};
    document.title=`${pageTitleMap[page] || (page[0].toUpperCase()+page.slice(1))} — Lingrui Lin`;
    document.querySelectorAll("[data-page]").forEach(a=>{a.removeAttribute("aria-current");if(a.dataset.page===(page==="hinsa"?"research":page))a.setAttribute("aria-current","page");});
    navGroup.classList.toggle("research-active", ["research","hinsa","publications","tools"].includes(page));
    navGroup.classList.remove("expanded"); researchToggle.setAttribute("aria-expanded","false");
    document.querySelector("#main-nav").classList.remove("open");document.querySelector(".menu-toggle").setAttribute("aria-expanded","false");
    if(page==="publications")renderPublications(currentFilter);
    if(page==="gallery")renderGallery();
    if(page==="hinsa"){renderHinsaStage("sweep");renderHinsaTab("method");}
    if(!initial)main.focus({preventScroll:true});initial=false;
    window.scrollTo({top:0,behavior:"instant"});
    if(page==="research"&&sub)requestAnimationFrame(()=>document.getElementById(`project-${sub}`)?.scrollIntoView({behavior:"instant",block:"start"}));
    window.siteLanguage?.translate();
    if(window.siteLanguage?.current === "zh") {
      const titles={home:"我的宇宙一隅",research:"科研",hinsa:"外银盘冷原子氢巡天",publications:"论文",tools:"代码开发",about:"关于我",gallery:"从地球看世界"};
      document.title=`${titles[page]} — 林令瑞`;
    }
  }
  document.querySelector(".menu-toggle").addEventListener("click",e=>{const b=e.currentTarget;const opened=b.getAttribute("aria-expanded")==="true";b.setAttribute("aria-expanded",String(!opened));document.querySelector("#main-nav").classList.toggle("open",!opened);});
  main.addEventListener("input",e=>{if(e.target.id==="pub-search")renderPublications(currentFilter,e.target.value);});
  main.addEventListener("click",e=>{
    const filter=e.target.closest("[data-pub-filter]");
    if(filter){currentFilter=filter.dataset.pubFilter;document.querySelectorAll("[data-pub-filter]").forEach(b=>{b.classList.toggle("active",b===filter);b.setAttribute("aria-pressed",String(b===filter));});renderPublications(currentFilter,document.querySelector("#pub-search").value);}
    const galleryFilter=e.target.closest("[data-gallery-filter]");
    if(galleryFilter){document.querySelectorAll("[data-gallery-filter]").forEach(b=>{b.classList.toggle("active",b===galleryFilter);b.setAttribute("aria-pressed",String(b===galleryFilter));});renderGallery(galleryFilter.dataset.galleryFilter);}
    const hinsaView=e.target.closest("[data-hinsa-view]");
    if(hinsaView){renderHinsaStage(hinsaView.dataset.hinsaView);}
    const hinsaTab=e.target.closest("[data-hinsa-tab]");
    if(hinsaTab){renderHinsaTab(hinsaTab.dataset.hinsaTab);}
    const scrollButton = e.target.closest("[data-scroll-row]");
    if (scrollButton) {
      const row = document.getElementById("photo-row-" + scrollButton.dataset.scrollRow);
      row.scrollBy({left: Number(scrollButton.dataset.direction) * row.clientWidth * 0.8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
    }
    const photoButton=e.target.closest("[data-photo]");
    if(photoButton){openPhotoModal(Number(photoButton.dataset.photo));}
    const zoomButton=e.target.closest("[data-zoom-src]");
    if(zoomButton){openZoomModal(zoomButton.dataset.zoomSrc, zoomButton.dataset.zoomCaption);}
  });
  const dialog=document.querySelector("#photo-dialog");
  const dialogImg=dialog.querySelector("img");
  const dialogCaption=dialog.querySelector("p");
  const dialogCounter=dialog.querySelector(".photo-counter");
  const prevBtn=dialog.querySelector(".photo-nav.prev");
  const nextBtn=dialog.querySelector(".photo-nav.next");
  let activePhotoList=null, activePhotoPos=-1;
  function showActivePhoto() {
    const p=activePhotoList[activePhotoPos];
    dialogImg.src=asset(p.path);
    dialogImg.alt=p.title+" — "+p.place;
    dialogCaption.textContent=p.place;
    dialogCounter.textContent=`${activePhotoPos+1} / ${activePhotoList.length}`;
    prevBtn.hidden=activePhotoList.length<2;
    nextBtn.hidden=activePhotoList.length<2;
    window.siteLanguage?.translate(dialog);
  }
  function openPhotoModal(globalIdx) {
    const target=photos[globalIdx];
    activePhotoList=photos.filter(p=>p.place===target.place);
    activePhotoPos=activePhotoList.indexOf(target);
    showActivePhoto();
    if(!dialog.open) dialog.showModal();
  }
  function openZoomModal(src, caption) {
    activePhotoList=null; activePhotoPos=-1;
    dialogImg.src=src; dialogImg.alt=caption; dialogCaption.textContent=caption;
    dialogCounter.textContent="";
    prevBtn.hidden=true; nextBtn.hidden=true;
    if(!dialog.open) dialog.showModal();
    window.siteLanguage?.translate(dialog);
  }
  function stepPhoto(delta) {
    if(!activePhotoList||activePhotoList.length<2) return;
    activePhotoPos=(activePhotoPos+delta+activePhotoList.length)%activePhotoList.length;
    showActivePhoto();
  }
  prevBtn.addEventListener("click",()=>stepPhoto(-1));
  nextBtn.addEventListener("click",()=>stepPhoto(1));
  dialog.querySelector(".photo-close").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();}});
  document.addEventListener("keydown",e=>{if(!dialog.open||!activePhotoList)return;if(e.key==="ArrowLeft")stepPhoto(-1);if(e.key==="ArrowRight")stepPhoto(1);});
  window.addEventListener("site-language-change", () => {
    const y=window.scrollY;
    render();
    window.scrollTo({top:y,behavior:"instant"});
  });
  const backTop = document.querySelector(".back-top");
  if (backTop) {
    const syncBackTop = () => backTop.classList.toggle("visible", window.scrollY > 550);
    window.addEventListener("scroll", syncBackTop, { passive: true });
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }));
    syncBackTop();
  }
  window.addEventListener("hashchange",render);render();
})();
