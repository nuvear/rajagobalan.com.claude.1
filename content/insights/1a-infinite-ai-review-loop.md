---
slug: ending-the-infinite-ai-review-loop
title_en: "Ending the Infinite AI Review Loop: Treat Your AI Reviewer Like ATC, Not a Colleague"
title_ja: "無限AIレビューループを終わらせる：AIレビュアーは同僚ではなくATCとして扱う"
summary_en: "When an AI is asked to review designs and code with nothing more than \"find problems\", every fix can trigger a fresh round of findings and the time AI saved disappears. A fixed checklist, clear severities, a hard cap on rounds and human sign-off turn the AI reviewer into a predictable quality gate."
summary_ja: "設計書やコードのAIレビューを「問題を見つけて」という指示だけで回すと、修正のたびに新しい指摘が生まれ、AIで節約した時間が消えてしまいます。固定チェックリスト、明確な重大度、ラウンド数の上限、人による承認によって、AIレビュアーを予測可能な品質ゲートに変えられます。"
section_en: "AI in delivery"
section_ja: "開発とAI"
tags: [AI code review, SAP ABAP, AI governance, quality gates, software delivery]
source_report: "1A. Infinite AI Review Loop"
---

# Ending the Infinite AI Review Loop: Treat Your AI Reviewer Like ATC, Not a Colleague

When an AI is asked to review designs and code with nothing more than "find problems", every fix can trigger a fresh round of findings and the time AI saved disappears. A fixed checklist, clear severities, a hard cap on rounds and human sign-off turn the AI reviewer into a predictable quality gate.

## A familiar loop

SAP delivery teams increasingly use AI models to review detailed designs, ABAP RESTful Application Programming Model (RAP) code and unit-test specifications. The first round is usually impressive: a tidy list of findings, which the developer fixes before running the review again.

Then the second round comes back with a new set of findings, many of them on text nobody touched. Fix those, and a third round finds more. Teams often lose the time they saved generating code with AI to rounds of revision that never seem to end.

Think of it like hiring an eager proofreader and giving them one instruction: "Find problems." They mark ten issues. You fix all ten. Instead of checking your fixes, they re-read the whole document and find eight new things to criticise. "Find problems" has no finish line.

## This is not a model defect

In my view, the real cause is not the model but an unbounded objective. When an AI review loops endlessly, three things are usually missing.

**No Definition of Done.** Asking a language model to "find problems" turns it into a generator of findings rather than a detector checking against a fixed list. Without a written finish line, every round starts fresh.

**No severity classes.** A minor naming preference and a missing authorisation check arrive looking identical. When everything blocks release, nothing ever closes.

**No convergence rule.** Fixing round n changes the document, so round n+1 evaluates a new context. A model has no memory of trade-offs already accepted, so it can raise new findings on unchanged text every run.

Human reviewers stop because they share agreed done criteria and feel pressure to sign off. An AI reviewer feels no such pressure. It stops only when a written Definition of Done is built into the prompt and the process, every time.

## Think ATC, not a colleague

The mindset shift I recommend is simple. Stop treating the AI reviewer as a senior colleague with unlimited time for style debates. Treat it like the ABAP Test Cockpit (ATC), SAP's automated static-check tool.

Developers trust ATC because it never loops. Its four properties map directly to an AI review:

1. **A fixed rule set.** ATC runs the same checks every time. For AI, every finding should cite a specific item from your RAP or clean-core standard checklist. A finding that cannot cite an item becomes an observation and cannot block release.
2. **A baseline.** ATC judges only new or modified code. For AI, after the first round the reviewer sees only the diff. New findings on unchanged text are rejected by rule.
3. **Exemptions with written reasons.** A justified exemption stays exempt in ATC. For AI, human decisions, including rejections with reasons, are fed back into later prompts so the model stops relitigating settled trade-offs.
4. **A pass or fail threshold.** ATC defines release criteria by priority. For AI, zero Blockers means Pass, backed by a hard cap on rounds.

## A bounded review process

A practical approach is to split the workflow into two phases: discover once, then verify. Cap the total number of rounds; for example, three rounds works well for many teams, but choose a limit that suits your landscape.

- **Discovery round (AI).** The AI evaluates the whole artifact against the standard checklist. Every finding cites a checklist item and a severity.
- **Disposition (human).** A lead or developer records each decision in a findings ledger: Accept, Reject with Reason, or Defer.
- **Fix (developer).** The developer fixes only accepted Blockers and in-scope Should-fix items.
- **Verification rounds (AI).** The AI receives only the ledger and the diff. It answers two questions: is each accepted finding closed, and did the diff introduce a regression?
- **Exit gate.** Zero Blockers means an immediate Pass. If the cap is reached, the human lead decides on sign-off and remaining items go to the backlog.

## Three severities, only one gates

I recommend giving every finding exactly one of three severities:

- **Blocker (gates release).** Violates development standards, contradicts the basic design, or touches security and authorisation, for example a missing authorisation check or a clean-core violation. It must be fixed before passing.
- **Should-fix (does not gate).** Maintainability concerns within standard compliance, such as duplicated logic or vague error messages. Fix it if in scope, otherwise backlog it with an owner.
- **Suggestion (does not gate).** Style or preference, such as naming taste or comment wording. Record it once in the discovery round, never raise it again, and never let it block.

A useful rule of thumb: if you cannot name the checklist item an issue breaks, it is not a Blocker. Record it as an observation and move on.

## Seven controls and two metrics

To make this stick, I recommend seven controls across prompts, process and tooling:

1. **Checklist-bound findings (prompt).** Uncited items become non-blocking observations.
2. **Three severities, one gate (prompt).** Require the tags and enforce that only Blockers gate release.
3. **Discover once, verify after (process).** The first round sees the whole artifact; later rounds see only the diff and ledger.
4. **Hard cap on rounds (process).** Set a small limit, then let the human lead decide.
5. **Human disposition with reasons (process).** Every finding gets a human decision, fed back as context.
6. **Noise filter (tooling).** Consider running discovery more than once with low randomness and a fixed model version, and dropping findings that do not reproduce.
7. **Two metrics to watch (tooling).** Track review health with numbers.

First, findings per round should fall steeply towards zero. A flat line suggests your prompt is still open-ended. Second, count how often later rounds raise findings on untouched text. If that number is high, fix the prompt, not the code.

## The standard is the law

The idea I keep coming back to is this: an AI finding is a hypothesis for a human to rule on, not an order. Unconstrained self-critique tends to plateau or oscillate. Human sign-off is the circuit breaker that protects the efficiency gains AI delivers in the first place.

## Key takeaways

- **Open-ended prompts cause loops.** "Find problems" with no stopping criteria invites endless cycles.
- **Adopt the ATC mindset.** Use a fixed rule set, diff-only baselines, written exemptions and a zero-Blocker threshold.
- **Cap the number of rounds.** Discover once on the whole artifact, then verify only the diff and the ledger.
- **Only Blockers gate.** Classify findings as Blocker, Should-fix or Suggestion, and let only checklist-backed Blockers stop a pass.
- **Keep humans in charge.** A human lead owns disposition and exit sign-off.

---

# 無限AIレビューループを終わらせる：AIレビュアーは同僚ではなくATCとして扱う

設計書やコードのAIレビューを「問題を見つけて」という指示だけで回すと、修正のたびに新しい指摘が生まれ、AIで節約した時間が消えてしまいます。固定チェックリスト、明確な重大度、ラウンド数の上限、人による承認によって、AIレビュアーを予測可能な品質ゲートに変えられます。

## よくあるループ

SAPの開発チームが、AIモデルを使って詳細設計、ABAP RESTful Application Programming Model（RAP）のコード、単体テスト仕様書をレビューする場面が増えています。最初のラウンドはたいてい見事です。AIが整理された指摘一覧を返し、開発者が修正し、もう一度レビューを回します。

ところが、2回目のレビューでは新しい指摘が返ってきます。その多くは、誰も手を加えていない箇所です。それを直すと、3回目でまた別の指摘が出てきます。AIでコードを生成して節約できたはずの時間が、終わりのない修正の繰り返しに飲み込まれてしまうことは珍しくありません。

熱心な校正者を雇い、「問題を見つけて」とだけ指示したと想像してください。校正者は10件の問題を指摘します。10件すべてを修正して戻すと、校正者は修正箇所を確認する代わりに文書全体を読み直し、新たな指摘を8件見つけてきます。「問題を見つけて」には終わりがないのです。

## モデルの欠陥ではない

私の見方では、本当の原因はモデルではなく、目的に際限がないことです。AIレビューが際限なくループするとき、たいてい次の3つが欠けています。

**完了の定義（DoD）がない。** LLMに「問題を見つけて」と頼むと、決まったリストに照らして検出する役割ではなく、指摘を生み出し続ける生成器になってしまいます。明文化されたゴールがなければ、どのラウンドも白紙から始まります。

**重大度の区分がない。** 軽微な命名の好みと、権限チェックの欠落という重大な問題が、同じ重みで届きます。すべてがリリースを止めるなら、何もクローズしません。

**収束ルールがない。** ラウンドnの指摘を修正すると文書が変わり、ラウンドn+1では新しい文脈を評価することになります。LLMには合意済みのトレードオフを覚えておく記憶がないため、変更していないテキストにも、実行のたびに新しい指摘を出すことがあります。

人間のレビュアーが止まるのは、合意したDoDの基準と、「そろそろ承認を」という周囲の圧力があるからです。AIレビュアーにはそうした圧力が働きません。AIが止まるのは、明文化された完了の定義がプロンプトとプロセスに組み込まれている場合だけです。それも毎回です。

## 同僚ではなくATCとして捉える

私がお勧めするマインドセットの転換はシンプルです。AIレビュアーを、時間がいくらでもあり、コードスタイル談義に付き合ってくれるベテランの同僚として扱うのをやめ、SAPの自動静的チェックツールであるABAP Test Cockpit（ATC）のように扱うのです。

開発者がATCを信頼するのは、ATCが決して堂々巡りにならないからです。ATCの4つの特性は、AIレビューにそのまま対応します。

1. **固定されたルールセット。** ATCは毎回同じチェックを実行します。AIでは、すべての指摘にRAPまたはクリーンコア標準チェックリストの該当項目を明示させます。項目を示せない指摘は参考意見に分類し、リリースを止めることはできません。
2. **ベースライン（差分のみのレビュー）。** ATCは新規または変更されたコードのみを判定します。AIでは、最初のラウンド以降は差分のみをレビューします。変更していないテキストへの新たな指摘は、ルールとして却下します。
3. **理由を明記した免除。** 正当な理由のある免除は、ATCでは免除のまま維持されます。AIでは、人の判断（理由付きの却下を含む）を後続のプロンプトにコンテキストとして渡し、決着済みのトレードオフをモデルが蒸し返さないようにします。
4. **合否の閾値。** ATCは優先度によってリリース基準を定義します。AIでは、ブロッカーゼロ＝合格とし、ラウンド数にも厳格な上限を設けます。

## 上限を設けたレビュープロセス

実践的な進め方として、ワークフローを「洗い出しは1回、その後は検証のみ」という2つのフェーズに分けることをお勧めします。総ラウンド数には上限を設けます。たとえば3ラウンドは多くのチームで扱いやすい目安ですが、自社の環境に合った上限を選んでください。

- **洗い出しラウンド（AI）。** AIが成果物全体を標準チェックリストに照らして評価します。すべての指摘に、該当するチェックリスト項目と重大度を明記させます。
- **対応判断（人）。** リーダーまたは開発者が一覧を確認し、判断を指摘台帳に記録します。判断は受け入れ、理由付きで却下、保留のいずれかです。
- **修正（開発者）。** 開発者は、受け入れたブロッカーと、対象範囲内の推奨修正のみを修正します。
- **検証ラウンド（AI）。** AIには台帳と差分だけを渡します。AIが答えるのは、受け入れた各指摘はクローズされたか、差分によるデグレは発生していないか、の2つの問いのみです。
- **終了ゲート。** ブロッカーがゼロなら、その時点で合格です。上限に達した場合はリーダーが承認の可否を判断し、残りの項目はバックログに回します。

## 重大度は3つ、ゲートは1つ

すべての指摘に、3つの重大度のいずれかを付与することをお勧めします。

- **ブロッカー（リリースを止める）。** 開発標準に違反する、基本設計と矛盾する、またはセキュリティ・権限に関わるもの（例：権限チェックの欠落、クリーンコア違反）。合格前に必ず修正します。
- **推奨修正（リリースを止めない）。** 標準には準拠しているものの、保守性に懸念があるもの（例：ロジックの重複、曖昧なエラーメッセージ）。対象範囲内なら修正し、そうでなければ担当者を決めてバックログに登録します。
- **提案（リリースを止めない）。** スタイルや好みの問題（例：命名の好み、コメントの言い回し）。洗い出しラウンドで一度だけ記録し、再提起せず、リリースも止めません。

目安として、その指摘が違反するチェックリスト項目を挙げられないなら、ブロッカーではありません。参考意見として記録し、先に進みます。

## 7つの運用統制と2つのメトリクス

定着させるために、プロンプト、プロセス、ツールにわたる7つの運用統制をお勧めします。

1. **チェックリストに紐づく指摘（プロンプト）。** 項目を示せないものは、リリースを止めない参考意見とします。
2. **重大度は3つ、ゲートは1つ（プロンプト）。** タグ付けを必須とし、リリースを止めるのはブロッカーのみとします。
3. **洗い出しは1回、その後は検証（プロセス）。** 最初のラウンドでは成果物全体を、以降は差分と台帳のみを対象とします。
4. **ラウンド数の厳格な上限（プロセス）。** 少数の上限を設け、上限到達後はリーダーが判断します。
5. **人による理由付きの対応判断（プロセス）。** すべての指摘に人の判断を必須とし、コンテキストとして戻します。
6. **ノイズフィルター（ツール）。** 洗い出しをランダム性を抑え、モデルバージョンを固定して複数回実行し、再現しない指摘を破棄することも検討します。
7. **注視すべき2つのメトリクス（ツール）。** 数字でレビューの健全性を確認します。

1つ目は、ラウンドごとの指摘数がゼロに向かって急激に下がっていることです。横ばいであれば、プロンプトがオープンエンドのままである可能性があります。2つ目は、後続のラウンドで手を加えていないテキストに対する指摘がどれだけ出たかです。多い場合は、コードではなくプロンプトを直しましょう。

## 標準こそがルール

私が繰り返し立ち返る考え方はこれです。AIの指摘は人が裁定するための仮説であり、命令ではありません。制約のない自己批評は、頭打ちになるか、行きつ戻りつを繰り返しがちです。人による承認こそがサーキットブレーカーであり、AIで得た効率化の成果を守ります。

## 重要ポイント

- **オープンエンドなプロンプトがループを生む。** 終了基準なしの「問題を見つけて」は、際限のない繰り返しを招きがちです。
- **ATCのマインドセットを採用する。** 固定ルールセット、差分のみのベースライン、明文化された免除、ブロッカーゼロの閾値を徹底します。
- **ラウンド数に上限を設ける。** 成果物全体の洗い出しは1回だけ行い、その後は差分と台帳の検証のみに絞ります。
- **ゲートするのはブロッカーだけ。** 指摘をブロッカー、推奨修正、提案に分類し、合格を止められるのはチェックリストに裏付けられたブロッカーだけとします。
- **人によるガバナンスを維持する。** 対応判断と終了の承認はリーダーが担います。

---
