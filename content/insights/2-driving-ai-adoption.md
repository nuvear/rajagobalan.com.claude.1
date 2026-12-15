---
slug: moving-the-cautious-middle-ai-adoption
title_en: "Moving the Cautious Middle: Why AI Adoption Is a Work Design Problem"
title_ja: "慎重な中間層を動かす：AI活用は業務設計の問題である"
summary_en: "Licences, training and champions reach the curious first 16% of a team, and then adoption stalls. To move the cautious middle, change the unit of work, not the person: make AI-assisted drafts the default for low- and medium-risk deliverables, and make it safe to say no."
summary_ja: "ライセンス、研修、推進役で届くのは、好奇心の強い最初の16%だけで、その後AI活用は停滞します。慎重な中間層を動かすには、人ではなく仕事の単位を変え、低・中リスクの成果物ではAIを活用した下書きを標準とし、「使わない」判断も安全にすることが必要です。"
section_en: "AI adoption"
section_ja: "AI活用の定着"
tags: [AI adoption, change management, enterprise AI, SAP delivery, leadership]
source_report: "2. Driving AI Adoption"
---

# Moving the Cautious Middle: Why AI Adoption Is a Work Design Problem

Licences, training and champions reach the curious first 16% of a team, and then adoption stalls. To move the cautious middle, change the unit of work, not the person: make AI-assisted drafts the default for low- and medium-risk deliverables, and make it safe to say no.

When an organisation rolls out AI tools, leadership expects a wave of enthusiasm. What typically follows is a few keen users and a large group waiting on the sidelines. It is tempting to call that resistance. I think the people holding back are usually being professionally rational.

## The 16% wall

Everett Rogers' Diffusion of Innovations model (1962) explains the pattern well. Innovators (2.5%) and early adopters (13.5%) try new tools because they are curious. Together that is roughly 16%, and licences, training sessions and internal champions reach them very effectively.

The next 68% is the cautious middle: the early majority and the late majority. They will never adopt a tool because of enthusiasm or a software licence. The early majority joins once use looks normal. The late majority joins once it is expected. The last 16% join only when the old manual route becomes noticeably slower.

Clear rules matter as much as the tools. When people know what AI may be used for and which data must stay out of it, using AI stops being a personal judgement call and becomes part of the job. When a rule says "use AI" but leaves open what is safe for a given customer, staying manual is a reasonable choice. Left to personal preference, adoption tends to stop at the curious minority.

## Non-use is information, not resistance

In SI and ERP work, such as an SAP S/4HANA migration or custom-code review, a hesitant colleague is usually waiting for answers to four questions:

1. **Is it expected of me?** If nothing is said outside project rules, it reads as optional.
2. **Will it be rewarded, or just noticed?** If saving two hours only earns two more hours of manual work, there is no personal upside.
3. **What does my manager think?** Silence from a direct manager is read as "better not risk it."
4. **Is it safe for the customer's system and data?** Without explicit data boundaries, touching a production system with AI feels like a career risk.

Encouragement answers none of these. Structure answers all of them.

## Change the unit of work, not the person

My core recommendation to leadership: stop persuading each consultant to "be innovative" and redesign how standard deliverables are produced.

Make an AI-assisted draft the default for bounded, low- and medium-risk work such as effort estimates, gap analyses, test plans and status reports. The flow is simple: AI-assisted draft, a named reviewer, sign-off. When the deliverable standard itself includes AI, nobody has to be brave to use it. They would have to be brave not to.

Risk-tiering matters. For customer production systems, highly confidential data or contractual prohibitions, a documented "no AI" route stays fully legitimate: one check-box that never affects anyone's appraisal. A blanket mandate creates resistance. A tiered default creates clarity.

## Five practices that move the middle

These need no new software budget. I recommend doing them in this order.

**1. Templates, not tool licences.** Build the AI step into your most common templates, with a one-page AI-use card on top of each: the purpose and risk tier, data classification and prohibited inputs, a named reviewer with a stop rule, and a documented "no AI" check-box. Reusable prompt workflows then become the normal way to produce a first draft.

**2. Managers first, not champions.** In hierarchical organisations people copy their direct manager, not a distant evangelist. Have line managers use AI visibly, on screen, for a defined period, for example a quarter, before any staff-wide programme. Each one demonstrates an approved use and a use they deliberately declined, and by the end they expect AI drafts by default wherever governance allows.

**3. Make AI use observable.** Private use spreads to no one. Add a short fixed slot to an existing weekly team meeting, for example 15 minutes: "What I did with AI this week." No slides. The most junior person speaks first. Catching an AI error is celebrated as a contribution.

**4. Measure team outcomes, not individual usage.** Prompt counts and logins are vanity metrics. Track team turnaround, quality (defect leakage, rework hours) and governance (reviewer sign-offs completed).

**5. Permission in writing.** A one-page note signed by a senior leader with five guarantees: AI-assisted drafts are acceptable work; time saved belongs to the person who saved it; an error in AI-assisted work is treated exactly like a manual error; freed capacity is reinvested in quality, customers, learning and growth; and choosing not to use AI for an unsuitable task never affects your appraisal.

I advise against two popular moves: badges and leaderboards, which signal that AI is a hobby for enthusiasts, and a central AI Centre of Excellence that "owns" adoption, which lets line managers off the hook. A small cross-functional group can maintain the guidelines while line managers own adoption.

## What the research says

Brynjolfsson, Li and Raymond (NBER working paper, 2023) found that access to an AI assistant raised customer-support productivity, measured as issues resolved per hour, by 14% on average and by 34% for novice and low-skilled workers. The biggest gains went to less experienced staff. Dell'Acqua and colleagues (Harvard Business School working paper with BCG, 2023) found that consultants using AI did much better on tasks inside its capability frontier, but on a task outside it they were 19 percentage points less likely to produce a correct solution, which is why task boundaries belong on the AI-use card. In a randomised trial by METR (2025), 16 experienced open-source developers working on real issues in large, mature repositories they knew well took 19% longer with early-2025 AI tools, while believing AI had sped them up by about 20%. That is why I never rely on self-reported speed.

## Using, or trusting?

When adoption lags, ask one question: is the problem using AI, or trusting its output enough to sign off?

If people are not opening the tool, expectations, examples and rewards are missing: lead with templates, manager example and the weekly slot. If people open it but redo the work by hand because they fear signing AI output, that caution is sound in high-stakes delivery: lead with review standards, outcome metrics and written permission on errors.

You can start on day one: identify your team's main friction point, rewrite the three deliverables you produce most often, and get your line managers to go first, in the open. AI adoption is a designed operational outcome, not a voluntary accident.

## Key takeaways

- Voluntary programmes reach about 16% of a team. The 68% cautious middle needs visible team norms and clear governance, not encouragement.
- Change the unit of work: risk-tiered default templates with an AI step and a one-page AI-use card, plus a legitimate, penalty-free "no AI" route.
- Line managers go first, on screen, showing both approved and declined uses before any staff programme starts.
- Measure team turnaround, defect leakage and governance compliance, never individual prompt counts or logins.
- Diagnose whether adoption is stuck at using the tool or trusting the output, and choose your interventions accordingly.

## Sources

- Brynjolfsson, E., Li, D. and Raymond, L. (2023). "Generative AI at Work." NBER Working Paper 31161. https://www.nber.org/papers/w31161
- Dell'Acqua, F. et al. (2023). "Navigating the Jagged Technological Frontier." Harvard Business School working paper. https://mitsloan.mit.edu/sites/default/files/2023-10/SSRN-id4573321.pdf
- METR (2025). "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity." https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/

---

# 慎重な中間層を動かす：AI活用は業務設計の問題である

ライセンス、研修、推進役で届くのは、好奇心の強い最初の16%だけで、その後AI活用は停滞します。慎重な中間層を動かすには、人ではなく仕事の単位を変え、低・中リスクの成果物ではAIを活用した下書きを標準とし、「使わない」判断も安全にすることが必要です。

企業がAIツールを展開すると、経営層は熱意の波が広がることを期待しがちです。しかし実際によく見られるのは、一部の熱心な利用者と、様子見を続ける大多数のメンバーです。これを抵抗と捉えたくなりますが、慎重なメンバーは多くの場合、プロフェッショナルとして合理的に判断しているのだと私は考えています。

## 16%の壁

エベレット・ロジャーズの「イノベーション普及理論」（1962年）が、このパターンをよく説明しています。イノベーター（2.5%）とアーリーアダプター（13.5%）は、好奇心や技術への関心から自らツールを試します。合わせて約16%で、ライセンス、研修、社内の推進役はこの層には確実に届きます。

その次の68%が慎重な中間層、つまりアーリーマジョリティとレイトマジョリティです。この層は、熱意やソフトウェアライセンスの付与だけでツールを使い始めることはありません。アーリーマジョリティは利用が当たり前に見えてから、レイトマジョリティは利用が期待されるようになってから加わります。最後の16%は、従来の手作業が明らかに遅くなって初めて採用します。

ツールと同じくらい重要なのが、ルールの明確さです。AIを何に使ってよいのか、どのデータを入力してはいけないのかがはっきりしていれば、AIを使うことは個人の判断ではなく、仕事の一部になります。「AIを使う」というルールがあっても、特定の顧客についてどこまでが安全かが示されていなければ、手作業を続けるのは合理的な判断です。個人の判断に任せれば、活用は好奇心の強い少数派で止まりがちです。

## 使わないのは抵抗ではなく、サインである

SAP S/4HANAへの移行やカスタムコードの見直しといったSIやERPの現場では、ためらう同僚は多くの場合、次の4つの問いへの答えを待っています。

1. **自分に期待されているのか？** プロジェクトのルールがない場面で何も示されなければ、任意だと受け止められます。
2. **報われるのか、それとも仕事が増えるだけか？** 作業を2時間短縮しても、さらに2時間分の手作業を任されるだけなら、個人的なメリットはありません。
3. **上司はどう考えているのか？** 直属の上司が何も言わなければ、「リスクは取らない方がよい」と受け止められます。
4. **顧客のシステムとデータにとって安全か？** データの取り扱い範囲が明確でなければ、本番システムにAIで触れることはキャリア上のリスクに感じられます。

励ましでは、これらの問いのどれにも答えられません。構造なら、すべてに答えられます。

## 人を変えるのではなく、仕事の単位を変える

私が経営層に提案する中核の方針は一つです。一人ひとりに「革新的であれ」と説得するのをやめ、標準成果物の作り方そのものを再設計することです。

工数見積り、乖離分析、テスト計画書、状況報告など、範囲が明確な低・中リスクの成果物では、AIを活用した作成を標準とします。流れはシンプルで、AI活用の下書き、指名レビュー担当者、承認です。成果物の標準そのものにAIが組み込まれていれば、AIを使うのに勇気は要りません。むしろ、使わないことに勇気が要るようになります。

リスク区分も欠かせません。顧客の本番システムや機密性の高いデータを扱う場合、または契約で禁止されている場合は、文書化された「AIを使わない」ルートが正当な選択肢として残ります。チェックボックス一つで選べるようにし、人事評価で不利にならないようにします。一律の義務化は不要なリスクと反発を生みますが、区分別のデフォルトは明確さを生みます。

## 中間層を動かす5つの施策

いずれも新たなソフトウェア予算を必要としません。次の順番で進めることをお勧めします。

**1. ツールのライセンスではなく、成果物テンプレートを。** よく使うテンプレートを書き換え、ワークフローにAIのステップを組み込みます。各テンプレートの冒頭には1ページのAI利用カードを付け、目的とリスク区分、データ分類と入力禁止情報、指名レビュー担当者と中止基準、文書化された「AIを使わない」チェックボックスを記します。再利用可能なプロンプトワークフローが、下書きを作る標準的な方法になります。

**2. 推進役より先に、管理職から。** 階層的な組織では、メンバーが手本にするのは遠くの推進役ではなく直属の上司です。全社員向けの施策を始める前に、一定の期間（たとえば四半期）、現場の管理職がチームの前で画面を見せながらAIを使います。承認済みの使い方と意図的に見送る使い方を実演し、期間の終わりまでには、ガバナンス上許される範囲でAIによる下書きを標準として求めるようにします。

**3. AIの利用を見える化する。** 一人で使っているだけでは周囲に広がりません。既存の週次チームミーティングに「今週AIでやったこと」という短い固定枠（たとえば15分）を設けます。スライドは不要で、最も若手のメンバーから話します。AIの誤りを見つけたことは、チームへの貢献として評価します。

**4. 個人の利用量ではなく、チームの成果を測る。** プロンプト数やログイン回数は見栄えだけの指標です。チームの所要期間、品質（不具合流出と手戻り工数）、ガバナンスの遵守（レビュー担当者の承認完了）を測ります。

**5. 書面による許可。** 経営幹部が署名した1ページの文書で、5つの保証を示します。AIを活用した下書きは正当な仕事として認められる。短縮した時間は短縮した本人のものとする。AIを活用した仕事の誤りは手作業の誤りとまったく同じように扱う。AIによって生まれた余力は品質、顧客、学習、成長に再投資する。適さないタスクでAIを使わないと判断しても人事評価に影響することはない。

避けるべき施策も2つあります。ゲーム化したバッジやランキングは、AIは技術好きの趣味だというメッセージになります。中央のAI CoEが活用を「所管」すると、現場の管理職の責任が薄れます。部門横断の小規模なグループでガイドラインを維持し、活用そのものは現場の管理職が担うべきです。

## 先行研究が示すこと

Brynjolfsson、Li、Raymond（NBERワーキングペーパー、2023年）によれば、AIアシスタントを利用できるようにしたことで、カスタマーサポート担当者の生産性（1時間あたりの問題解決件数）は平均で14%、経験の浅い担当者やスキルの低い担当者では34%向上しました。最も大きな効果が出たのは、経験の浅いメンバーでした。Dell'Acquaほか（ハーバード・ビジネス・スクールのワーキングペーパー、BCGとの共同研究、2023年）によれば、AIを使ったコンサルタントは、AIの能力の範囲内のタスクでは大幅に高い成果を上げた一方、範囲外のタスクでは正しい解答を出す確率が19ポイント低くなりました。だからこそ、タスクの境界をAI利用カードに明記します。METR（2025年）のランダム化比較試験では、経験豊富なオープンソース開発者16人が、よく知る大規模で成熟したリポジトリの実際の課題に2025年初頭のAIツールを使って取り組んだところ、作業時間が19%長くなりました。本人たちは、AIによって約20%速くなったと感じていました。自己申告の速度に頼らない理由がここにあります。

## 「使う」問題か、「信頼する」問題か

活用が遅れているときは、一つの問いを立ててください。遅れの原因は、AIを「使う」ことにあるのか、それとも承認できるほどその出力を「信頼する」ことにあるのか。

メンバーがツールを開いていないなら、明確な期待、上司の手本、報われる仕組みが欠けています。テンプレート、上司の手本、週次の枠から着手します。ツールは開いているのに、AIの出力を自分の名前で承認することに不安を感じて手作業でやり直しているなら、影響の大きいSI案件ではその慎重さは妥当です。テンプレート内のレビュー基準、成果ベースの指標、誤りに関する書面での許可から着手します。

初日から始められます。チームの主な摩擦が「使う」か「信頼する」かを見極め、最もよく作る3つの成果物のテンプレートを書き換え、現場の管理職が率先して見える形で使うよう足並みをそろえることです。AI活用は、自然に起こる偶然ではなく、設計された業務上の成果です。

## 重要なポイント

- 自発性に任せた施策が届くのは約16%です。68%の慎重な中間層には、励ましではなく、目に見えるチームの規範とガバナンスの明確さが必要です。
- 仕事の単位を変えます。AIのステップと1ページのAI利用カードを組み込んだリスク区分別の標準テンプレートと、不利にならない「AIを使わない」ルートを用意します。
- 全社員向けの施策の前に、現場の管理職が画面を見せながらAIを使い、承認済みの使い方と見送る使い方の両方を示します。
- 個人のプロンプト数やログイン回数ではなく、チームの所要期間、不具合流出、ガバナンスの遵守を測ります。
- 活用が「使う」段階で止まっているのか、「信頼する」段階で止まっているのかを見極め、施策を選びます。

## 出典

- Brynjolfsson, E., Li, D. and Raymond, L. (2023). "Generative AI at Work." NBER Working Paper 31161. https://www.nber.org/papers/w31161
- Dell'Acqua, F. et al. (2023). "Navigating the Jagged Technological Frontier." Harvard Business School working paper. https://mitsloan.mit.edu/sites/default/files/2023-10/SSRN-id4573321.pdf
- METR (2025). "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity." https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/

---
