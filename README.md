# Zhijian Chen’s personal website

[Visit the website](https://chen-zhijian.github.io/)

This bilingual academic homepage lists twenty-four mathematical works, including three monographs and a survey. GitHub Pages serves the HTML, CSS, JavaScript, SVGs, fonts and downloads directly. There is no build step.

| Page | Source |
| --- | --- |
| [Profile and searchable catalogue](https://chen-zhijian.github.io/) | [index.html](index.html) |
| [Section guide, downloads and working drafts](https://chen-zhijian.github.io/riemann-embeddings/) | [riemann-embeddings/index.html](riemann-embeddings/index.html) |
| [Chapter guide, downloads and research notes](https://chen-zhijian.github.io/dolbeault-steinness/) | [dolbeault-steinness/index.html](dolbeault-steinness/index.html) |
| [Guide to the eight volumes](https://chen-zhijian.github.io/bidisk-guide/) | [bidisk-guide/index.html](bidisk-guide/index.html) |

The [English edition of The bidisk corona problem](https://chen-zhijian.github.io/bidisk-corona/) is published separately from the [book repository](https://github.com/chen-zhijian/bidisk-corona). The volume guide in this repository links to its chapter anchors and PDF page numbers.

## Research repositories

- [Proper holomorphic embeddings of open Riemann surfaces in the affine plane](https://github.com/chen-zhijian/riemann-embeddings) · [Sections and research records](https://chen-zhijian.github.io/riemann-embeddings/)
- [Dolbeault vanishing and Steinness](https://github.com/chen-zhijian/dolbeault-steinness) · [Chapters and research materials](https://chen-zhijian.github.io/dolbeault-steinness/)
- [The bidisk corona problem](https://github.com/chen-zhijian/bidisk-corona) · [Monograph](https://chen-zhijian.github.io/bidisk-corona/)
- [Kobayashi chains](https://github.com/chen-zhijian/kobayashi-chains)
- [Plurisubharmonic exhaustions](https://github.com/chen-zhijian/psh-exhaustion) — with Bo Xiao · [arXiv](https://arxiv.org/abs/2612.09791) · [Lean 4 (partial)](https://github.com/chen-zhijian/psh-exhaustion/tree/main/verification/lean) · [Proof status](https://github.com/chen-zhijian/psh-exhaustion/blob/main/verification/lean/STATUS.md)
- [Direct-image descent](https://github.com/chen-zhijian/direct-image-descent) — with Zhuo Liu and Chenghao Qing
- [Le Potier isomorphisms](https://github.com/chen-zhijian/le-potier-isomorphisms) — with Zhuo Liu and Chenghao Qing
- [Nadel vanishing](https://github.com/chen-zhijian/nadel)
- [Some problems in complex variables](https://github.com/chen-zhijian/scv-problem-list) — survey by Zhijian Chen
- [Finite maps and the Carathéodory distance](https://github.com/chen-zhijian/finite-maps-caratheodory)
- [Grauert contractions](https://github.com/chen-zhijian/grauert-contractions)
- [Bergman distance at a Hartogs end](https://github.com/chen-zhijian/hartogs-bergman-distance)
- [Pluriharmonic functions and ends](https://github.com/chen-zhijian/pluriharmonic-ends)
- [Transverse growth of Siu-type metrics](https://github.com/chen-zhijian/siu-weights)
- [Sup norm estimates for the d-bar equation](https://github.com/chen-zhijian/dbar-dimension)
- [Submean inequalities on Kobayashi balls](https://github.com/chen-zhijian/kobayashi-ball-means)
- [Local convexification at finite-type points](https://github.com/chen-zhijian/local-convexification)
- [Analytic continuation at the complex locus](https://github.com/chen-zhijian/continuation-complex-locus)
- [Moving targets for complex Hénon maps](https://github.com/chen-zhijian/moving-targets)
- [Real trajectories of holomorphic Hamiltonians](https://github.com/chen-zhijian/polynomial-hamiltonians)
- [Intrinsic diameters of projective hypersurfaces](https://github.com/chen-zhijian/intrinsic-diameter)
- [Null directions of the Kobayashi metric](https://github.com/chen-zhijian/kobayashi-null-directions)
- [Local volumes of cones](https://github.com/chen-zhijian/cone-volumes)
- [Growth of Watanabe’s plurigenera](https://github.com/chen-zhijian/plurigenus-gap)

## Preview and edit locally

1. From the repository root run `python -m http.server 8000 --bind 127.0.0.1`. Open [the preview](http://127.0.0.1:8000/). Serving the site from the root resolves shared assets and clean directory URLs. Links under `/bidisk-corona/` require the separately hosted edition.
2. Edit the four HTML files directly. Each work has a permanent article ID. Keep the existing IDs for incoming links. The shared layout and language styles are in [site.css](assets/site.css). Language selection, search, disclosures, the torus detail and navigation are handled by [site.js](assets/site.js).
3. Run `python _checks/site.py`. Preview in a new browser profile, switch languages in the middle of a long entry, follow a guide, reload, then switch back. Test at phone, tablet and desktop widths. Check the linked PDFs, page numbers and source files whenever an edition changes.
4. Commit and push the website changes to `main`. Check the GitHub Pages deployment and repeat the browser checks on the [live site](https://chen-zhijian.github.io/).

### Languages and typography

English is the initial HTML language. Only an explicit selection changes it. The preference key is `zhijian-chen.language` and the supported values are `en` and `zh-Hans`. Session storage is a fallback when local storage is unavailable. Without JavaScript the English text, all summaries, chapter links and downloads are visible.

- Pair descriptive text in `<span class="en" lang="en">` and `<span class="zh" lang="zh-Hans">`. Include the corresponding accessible names, figure descriptions and search prompts in both languages.
- Keep titles, author strings, citation text, journal and book names, volume numbers and bibliographic punctuation in the original English. Use shared `lang="en" translate="no"` elements for formal entries. Preserve the English bookmark beside each Chinese chapter description.
- Use native MathML for expressions. Check quantifiers, hypotheses, limiting statements and the status of open questions against the cited manuscript when revising either language.
- The [fonts directory](assets/fonts/) contains the font files and their SIL Open Font Licenses. Newsreader and Source Sans 3 cover Latin text. The Chinese heading and body faces are subsets of Noto Serif SC and Noto Sans SC with system fallbacks for new characters. STIX Two Math supplies the mathematical glyphs.

For consistent terminology, see the Chinese mathematical literature on [several complex variables](https://www.sciengine.com/doi/pdf/F65749D9287C45B18548753C2E70B74F#page=4), [plurisubharmonic exhaustions](https://www.sciengine.com/doi/pdf/4C53C6D77B5D4870A99E34560F97B919#page=7), [multiplier ideals and vanishing](https://www.amss.ac.cn/kyjz1/201806/t20180627_5031604.html) and [positivity of bundles](https://www.sciengine.com/doi/pdf/96C14F18255146E2BC2F2653D54A8D82#page=1).

## Keep the manuscripts and website in sync

For single papers, **Read PDF** opens the PDF hosted on this website. **PDF on GitHub** opens the manuscript file in its GitHub repository, and **Repository** opens the repository homepage. The research repositories remain the source of the manuscripts. Website PDF copies are stored under `papers/`. The [manifest](papers/manifest.json) records their source files and hashes.

| Project | Website PDF |
| --- | --- |
| Proper holomorphic embeddings of open Riemann surfaces in the affine plane | [papers/riemann-embeddings.pdf](papers/riemann-embeddings.pdf) |
| Dolbeault vanishing and Steinness | [papers/dolbeault-steinness.pdf](papers/dolbeault-steinness.pdf) |
| Kobayashi chains | [papers/kobayashi-chains.pdf](papers/kobayashi-chains.pdf) |
| Plurisubharmonic exhaustions | [papers/psh-exhaustion.pdf](papers/psh-exhaustion.pdf) |
| Direct-image descent | [papers/direct-image-descent.pdf](papers/direct-image-descent.pdf) |
| Le Potier isomorphisms | [papers/le-potier-isomorphisms.pdf](papers/le-potier-isomorphisms.pdf) |
| Nadel vanishing | [papers/nadel.pdf](papers/nadel.pdf) |
| Complex variables problem collection | [papers/scv-problem-list.pdf](papers/scv-problem-list.pdf) |
| Finite maps and the Carathéodory distance | [papers/finite-maps-caratheodory.pdf](papers/finite-maps-caratheodory.pdf) |
| Grauert contractions | [papers/grauert-contractions.pdf](papers/grauert-contractions.pdf) |
| Bergman distance at a Hartogs end | [papers/hartogs-bergman-distance.pdf](papers/hartogs-bergman-distance.pdf) |
| Pluriharmonic functions and ends | [papers/pluriharmonic-ends.pdf](papers/pluriharmonic-ends.pdf) |
| Transverse growth of Siu-type metrics | [papers/siu-weights.pdf](papers/siu-weights.pdf) |
| Sup norm estimates for the d-bar equation | [papers/dbar-dimension.pdf](papers/dbar-dimension.pdf) |
| Submean inequalities on Kobayashi balls | [papers/kobayashi-ball-means.pdf](papers/kobayashi-ball-means.pdf) |
| Local convexification at finite-type points | [papers/local-convexification.pdf](papers/local-convexification.pdf) |
| Analytic continuation at the complex locus | [papers/continuation-complex-locus.pdf](papers/continuation-complex-locus.pdf) |
| Moving targets for complex Hénon maps | [papers/moving-targets.pdf](papers/moving-targets.pdf) |
| Real trajectories of holomorphic Hamiltonians | [papers/polynomial-hamiltonians.pdf](papers/polynomial-hamiltonians.pdf) |
| Intrinsic diameters of projective hypersurfaces | [papers/intrinsic-diameter.pdf](papers/intrinsic-diameter.pdf) |
| Null directions of the Kobayashi metric | [papers/kobayashi-null-directions.pdf](papers/kobayashi-null-directions.pdf) |
| Local volumes of cones | [papers/cone-volumes.pdf](papers/cone-volumes.pdf) |
| Growth of Watanabe’s plurigenera | [papers/plurigenus-gap.pdf](papers/plurigenus-gap.pdf) |

For *Proper holomorphic embeddings of open Riemann surfaces in the affine plane*, keep [the section guide](riemann-embeddings/index.html), both downloadable ZIPs, the bibliography and the [download checksums](riemann-embeddings/SHA256SUMS.txt) together. The PDF beside the guide and [the manuscript in papers](papers/riemann-embeddings.pdf) are identical. The individual drafts preserve the original files. The two additional reading copies are typeset from the original Markdown notes, with their TeX provided beside them.

For *Dolbeault vanishing and Steinness*, copy the two ZIPs in `downloads/` from the same research revision as the PDF. The research repository’s `tools/web_notes.py` prepares browser-friendly copies of the eight original notes. Update the [chapter guide](dolbeault-steinness/index.html) and [download checksums](dolbeault-steinness/SHA256SUMS.txt) with each edition.

When a manuscript PDF is updated in its research repository, replace the corresponding website copy with that published PDF and refresh its source/hash record in the manifest. Check that the copy matches the source, commit and push the website changes, and verify the direct PDF link after GitHub Pages deploys. Keep the website paths above stable. The website copies do not update merely because a research repository changes.

For Le Potier isomorphisms and Nadel vanishing, the owner maintains the manuscripts in their original local LaTeX files. Automatic syncing is configured to check for changes every 15 minutes while the owner's computer and synchronization service are available. Successful runs publish each packaged source, rebuilt `papers/paper_v1.pdf`, and build manifest together. Failed builds leave the last published manuscript in place. The stable research-repository links reach new revisions. The separate website PDF copies must also be refreshed using the procedure above; the existing manuscript synchronization does not establish automatic synchronization of these website copies.

The direct-image project was renamed from `harmonic-direct-images` to `direct-image-descent` on 30 October 2026. Its current manuscript is `papers/paper_v2.pdf`, built from `papers/src/direct_image_descent.tex`; the original `papers/paper_v1.pdf` and `papers/src/main.tex` remain historical v1 files. The homepage uses the new repository and the website copy at `papers/direct-image-descent.pdf`. Keep `papers/harmonic-direct-images.pdf` as an identical copy of the current PDF for existing links, and update both files and their manifest records together. The previously documented 15-minute workflow targeted v1; do not assume it has been retargeted to the new source, repository name, or PDF path. Follow the current repository build and verification instructions for subsequent v2 updates.

When one of these manuscripts changes, the maintenance agent reviews its title, author credits, summary, and scope notes in `index.html` against the revised source, and publishes website updates where needed. The website's update date is refreshed when its content changes. Compilation and consistency checks are not mathematical proof verification, and the sync process does not reconstruct or regenerate historical AI conversation or usage records.

Other contributors can follow the research repository's documented build procedure, inspect the PDF, run its verification script, and commit the source, PDF, and build manifest together. Coordinate manuscript revisions with the owner so the original source and repository remain consistent. Refresh and publish the website PDF copy when the manuscript PDF changes, and update the project entry if the corresponding title, author credit, summary, scope, or link path changes. Then check the live page, its research-repository link, and its direct PDF link. A local source edit is not published until the corresponding repository is pushed.

For the Kobayashi project, preserve the existing research-repository PDF path used by the title and **PDF on GitHub**. The title and **PDF on GitHub** links for **Regularity of plurisubharmonic exhaustions and related problems** point to `papers/paper_v7.pdf` in the research repository. Its current source is `papers/src/main.tex`. The website serves the same PDF at `papers/psh-exhaustion.pdf`. The research repository retains versions 1 through 6.

For the complex variables problem collection, keep the current survey at `papers/scv-problem-list.pdf` and its source at `papers/src/scv-problem-list.tex` in the [research repository](https://github.com/chen-zhijian/scv-problem-list). The website hosts the **Read PDF** copy at `papers/scv-problem-list.pdf`. **PDF on GitHub** and **Problem statistics** open their respective files in the research repository. When the survey changes, update its source, PDF, and statistics together, refresh the website PDF copy and manifest, then review the page count, total number of problems, and status counts on this homepage.

## Research descriptions

The Kobayashi description retains the scope recorded on 23 October 2026.

Version 7 of the plurisubharmonic exhaustion paper (36 pages, 4 December 2026) treats arbitrary connected normal complex surfaces. Chen and Xiao construct threefolds with a locally Lipschitz plurisubharmonic exhaustion and no $C^1$ plurisubharmonic exhaustion. For a connected normal complex surface, the existence of a plurisubharmonic exhaustion on the surface or on one proper resolution is equivalent to the existence of a smooth plurisubharmonic exhaustion on the surface that is locally the real part of a holomorphic function near each singular point. The initial exhaustion may be discontinuous and may take the value $-\infty$.

For a holomorphic vector bundle $E$ over a compact complex manifold, a $C^r$ or locally Hölder plurisubharmonic exhaustion of the total space of $E^*$ exists exactly when the line bundle $\mathcal O(1)$ on the projective bundle of lines in $E^*$ admits a semipositive Hermitian metric of the same regularity. For arbitrary plurisubharmonic exhaustions, the condition is the existence of a metric with locally bounded plurisubharmonic weights. The line-bundle theorem also treats real analytic regularity and establishes the seminegative converse discussed by Ohsawa.

Building on Vîjîitu’s work, version 7 proves holomorphic convexity for reduced complex spaces with a possibly discontinuous plurisubharmonic exhaustion and a holomorphic map to a Stein space such that each irreducible component of every reduced fiber is compact or Stein. The corollaries give a higher-dimensional analogue of Ohsawa’s criterion and extend Vîjîitu’s rank criterion to arbitrary plurisubharmonic exhaustions. For the original and modified Grauert examples, the authors answer Tosatti’s bounded-potential question, as reported by Zhang, and strengthen Koike’s obstruction to $C^1$ regularity. Keep the repository PDF, website PDF, page count, and checksum record synchronized.

The direct-image descent entry and its coauthor credits were checked against the v2 source dated 30 October 2026; its title, summary, scope, repository links, and website PDF copies were synchronized with that revision. The Le Potier and Nadel descriptions and their author credits were checked against the supplied manuscript sources on 24 October 2026. The October 2026 survey description was checked against the TeX and PDF dated 27 October 2026. The current survey is dated 10 December 2026. The Suita inequality attribution places Błocki (online 2012; print 2013) first for bounded planar domains, followed by Guan–Zhou (2012) for open Riemann surfaces. A cited remark explains Błocki's capacity-dependent extension estimate, its planar Suita application, and the sharpened estimates and auxiliary weights used in his proof. The same revision compares the survey with bibliography sources [1]–[4], selectively restores omitted subquestions and broader formulations, records historical prize attributions, and adds precise source citations and five references. The restored material remains within the existing numbered entries.

- The Kobayashi double-logarithmic estimate is specific to its obstruction family; the optimal approximation rate is left open. Its source leaves author metadata unset, so the website does not add a manuscript byline.
- The direct-image descent manuscript treats prescribed metrics and two extremal product bidegree ranges. Its singular product statements retain multiplier ideals and minimum weighted fiberwise norms. Non-product descent for arbitrary singular semipositive line metrics is restricted to top adjoint degree. The smooth adjoint metric is identified with the Mourougane–Takayama metric, and counterexamples exclude unrestricted degreewise descent. Smooth dual Nakano positivity under infinitesimal triviality remains a complementary result with its stated cohomology hypotheses.
- The Le Potier manuscript distinguishes weighted canonical results under semipositivity assumptions from unweighted differential-form results for locally free sheaves.
- The Nadel note derives vanishing from stated analytic inputs and retains the positivity requirements near the singular locus.
- The December 2026 revision of the complex variables survey has 74 pages and 340 references. Of the 139 numbered problems in seven subject areas, 44 are closed, 50 have partial results and 45 are wide open. A separate concordance covers the 152 numbered entries of the 1980 *Sugaku* collection. Counts follow the manuscript's current classifications and treat each numbered Problem as one entry, including entries that combine several source questions. The 25 October literature audit added Oka, logarithmic plurigenera, Griffiths-positivity, and Fano-curve material; the companion Iitaka paper supplies the abundance paper's assumption, and their combined claim is distinguished from independent verification. The October audit left the full formulation of Problem 6.8 open.

The site presents preprints, research drafts, notes, and surveys. Development and review records are linked where available. Some projects have incomplete records of AI interactions. The paper with Bo Xiao includes a [partial Lean 4 formalization](https://github.com/chen-zhijian/psh-exhaustion/tree/main/verification/lean).
