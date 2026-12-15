---
slug: where-ai-decides-and-runbooks-act
title_en: "Where AI Decides and Runbooks Act"
title_ja: "AIが判断し、ランブックが実行する"
summary_en: "In SAP operations, the safest place to draw the line on AI autonomy is not by technology but by output: let AI own detection and diagnosis, and let only gated, deterministic runbooks change production."
summary_ja: "SAP運用でAIの自律性に境界線を引くなら、使う技術ではなく各ステップの出力で線を引くのが最も安全です。検知と診断はAIに任せ、本番環境の変更はゲートを備えた決定論的なランブックだけが担います。"
section_en: "AI in operations"
section_ja: "運用とAI"
tags: [AIOps, SAP operations, SAP Cloud ALM, runbook automation, AI governance]
source_report: "4. Where AI Decides and Runbooks Act"
---

# Where AI Decides and Runbooks Act

In SAP operations, the safest place to draw the line on AI autonomy is not by technology but by output. Let AI own detection and diagnosis, and let only gated, deterministic runbooks change production.

## The problem: two bad options

Many SAP operations teams are stuck between two positions. Vendors present end-to-end autonomy, where one AI agent watches the landscape, finds the root cause and fixes it. Risk and compliance functions often say the opposite: no AI near production. Neither holds up once you look at what can actually go wrong.

## The asymmetry nobody should ignore

AI models are probabilistic. They learn patterns from data and make educated judgements, but they are never guaranteed to respond the same way twice. That makes them good at open-ended analysis, such as spotting that "this behaviour looks abnormal".

Core IT operations need the opposite property. A deterministic runbook is a reviewed, versioned and rehearsed procedure for a known failure. Given the same inputs, it runs the same steps every time, with no judgement at runtime.

Now compare the cost of mistakes. If an AI misdiagnoses an anomaly, you typically lose a few minutes of an engineer's time. The output was information, and it can be caught before anything runs. If an AI executes the wrong recovery action on a live S/4HANA system, the output is a state change. That can mean corrupted transactional data, broken interfaces, or, in regulated industries such as pharmaceuticals, a validated system falling out of its CSV or GxP compliance state.

Execution mistakes are heavy; diagnostic mistakes are light. So draw the line on what each step produces, not on which technology is used. Saying "no AIOps" throws away the cheap, high-value half of what AI can do.

## Five steps, one gate

I recommend breaking incident handling into five steps and assigning each one by its output:

1. **Detect.** AI owned. Dynamic thresholds, anomaly detection, grouping related alerts. Output: information.
2. **Diagnose.** AI owned. Root cause analysis across system logs, Knowledge Base Articles and SAP Notes, ranking probable causes. Output: a recommendation.
3. **Select.** AI proposes, a gate decides. The AI picks an approved runbook from the catalogue. Output: a selection.
4. **Execute.** Runbook only. A validated operation flow runs in a tool such as SAP Automation Pilot or SAP Build Process Automation. It must be idempotent and have a proven rollback. Output: a state change.
5. **Verify.** AI owned. Compare the post-run state with the expected baseline, summarise, or escalate. Output: information.

Only step 4 touches production, and only behind the gate.

The gate is a rule-based tollbooth. Its critical design rule: it never reads model-written free text, only hard metrics and structured status fields straight from monitoring tools. As an illustration, a gate for a "restart failed job chain" runbook could check four things: the job monitoring API reports the job as FAILED; the same job has not been restarted within a recent time window; no change freeze or maintenance window is active; and the runbook version has been formally reviewed within your review period. Set the window and period to suit your landscape, for example 30 minutes and 90 days. If every check passes, the flow runs. If any fails, the gate stays shut, raises a ticket with the AI's diagnostic package attached, and waits for a person.

## Three classes of action

Recovery actions differ in risk, so I suggest three classes based on reversibility and compliance impact.

**Class A: reversible, bounded and rehearsed.** Idempotent, no business data changed, proven rollback. These run fully automated through the gate. Examples: restarting a failed job chain, releasing a stuck qRFC queue, clearing temporary caches, scaling a BTP instance.

**Class B: reversible but business-visible.** These touch business records or interfaces, though a rollback exists. The AI gathers context and pre-fills the form, and an operator approves with one click. Examples: reprocessing AIF or IDoc error queues, re-running interface batches, restarting an application server. I expect this middle tier to deliver the biggest practical win. Full autonomy on interfaces creates regulatory friction; manual handling creates bottlenecks. A one-click approval flow should let a team clear stuck IDocs or AIF messages in minutes rather than hours.

**Class C: irreversible or validated-state.** Database changes, transports, environment restores, anything under CSV or GxP. Never auto-executed. The AI prepares the diagnostic package and an engineer does the work.

Four rules keep this honest over time. Keep the runbook catalogue under change control, like code. Give the AI's service identity execution rights for Class A only, with no way to grant itself more. Verify every run, cap retries at a small number you choose (two or three, for example), and keep a global kill switch that drops everything back to "recommendation only". Log AI inputs, gate decisions and runbook output, and track detection precision, the share of issues closed at Class A, and mean time to recovery.

## Autonomy is earned, not granted

No runbook should start with unattended rights. Every new procedure, including one an AI agent suggests, enters the catalogue at Class C. It moves to B once it is an operation flow, rehearsed in test, with a proven rollback and a gate definition. It moves to A after a number of consecutive supervised runs that you define, with no rollbacks, clean verification every time, and sign-off from the system owner. It drops back to B automatically after a single rollback, a single failed verification, or when its review period lapses.

## Where to start

I recommend proving one live Class A loop before scaling anything:

1. Pick a noisy, well-understood alert, such as a recurring stuck qRFC queue or job failure.
2. Build the operation flow in SAP Cloud ALM with gate criteria, post-run checks and attempt limits.
3. Run it supervised, logging every AI recommendation and gate decision.
4. After enough clean runs, promote it to Class A and measure precision, MTTR and Class A closure share.

One working loop builds more trust with risk and compliance teams than any architecture slide.

## Key takeaways

- Draw the line by output. AI owns information and recommendations; only deterministic runbooks behind rule-based gates change production.
- Gates read hard metrics and structured statuses, never AI free text.
- Classify actions by risk: unattended automation for reversible Class A, one-click approval for business-visible Class B, manual work for regulated Class C.
- Runbooks start at Class C and earn autonomy through documented clean runs, with automatic demotion when something goes wrong or reviews lapse.
- Prove one live Class A loop before scaling.

---

# AIが判断し、ランブックが実行する

SAP運用でAIの自律性に境界線を引くなら、使う技術ではなく各ステップの出力で線を引くのが最も安全です。検知と診断はAIに任せ、本番環境の変更はゲートを備えた決定論的なランブックだけが担います。

## 課題：2つの極端な選択肢

多くのSAP運用チームは、2つの立場の間で立ち止まっています。ベンダーは、単一のAIエージェントがランドスケープを監視し、根本原因を特定し、自律的に回復させるというエンドツーエンドの自律運用のビジョンを示します。一方、リスク・コンプライアンス部門は「本番環境にAIを近づけるな」と言うことが少なくありません。しかし、実際に何が起こり得るかを見ると、どちらの立場も成り立ちません。

## 見過ごせない非対称性

AIモデルは確率的です。データから複雑なパターンを学習して妥当な判断を下しますが、毎回まったく同じ応答を返す保証はありません。だからこそ「この挙動は異常に見える」といった非定型の分析を得意とします。

一方、中核となるIT運用には決定論的な手順が求められます。決定論的なランブックとは、特定の既知障害を復旧するための、レビュー・バージョン管理・リハーサルを経た手順です。入力が同じであれば、実行時に判断を挟むことなく、毎回同じ手順を実行します。

ミスの代償を比べてみましょう。AIが異常を誤って診断しても、失われるのは通常、エンジニアの数分間の作業時間にとどまります。出力は情報であり、実行前に食い止めることができます。しかし、稼働中のS/4HANA本番環境でAIが誤った復旧アクションを実行すれば、出力は状態変更です。トランザクションデータの破損やインターフェースの障害につながるおそれがあり、製薬業界などの規制産業では、バリデーション済みのシステムがCSVやGxPの規制適合状態を失うおそれもあります。

実行のミスは重く、診断のミスは軽いのです。ですから私の原則はシンプルです。使う技術ではなく、各ステップが何を生み出すかで境界線を引く。「AIOpsを使わない」という選択は、AIの能力のうち、低コストで効果の高い半分を捨てることになります。

## 5つのステップと1つのゲート

インシデント対応を5つのステップに分解し、出力に応じて担当を決めることをお勧めします。

1. **検知**：AIが担当。動的なしきい値の評価、異常検知、関連アラートのグループ化。出力：情報
2. **診断**：AIが担当。システムログ、ナレッジベース記事（KBA）、SAP Noteをもとに根本原因分析を行い、考えられる原因を順位付け。出力：推奨
3. **選択**：AIが提案し、ゲートが判断。AIがカタログから承認済みのランブックを選択。出力：選択結果
4. **実行**：ランブックのみ。検証済みのオペレーションフローを、SAP Automation PilotやSAP Build Process Automationなどのツールで実行します。冪等であり、実証済みのロールバック手段が必要です。出力：状態変更
5. **検証**：AIが担当。実行後の状態をベースラインと比較し、要約またはエスカレーション。出力：情報

本番システムを変更するのはステップ4のみで、必ずゲートを経由します。

ゲートはルールベースの厳格な関所です。最も重要な設計ルールは、AIモデルが生成した自由記述テキストを一切読まないことです。読むのは、監視ツールから直接取得した実測メトリクスと構造化されたステータス項目だけです。一例として、「失敗したジョブチェーンの再起動」ランブックのゲートでは、次の4点を確認できます。ジョブ監視APIでステータスがFAILEDであること、同じジョブが直近の一定時間内に再起動されていないこと、変更凍結期間やメンテナンスウィンドウが有効になっていないこと、ランブックのバージョンが所定のレビュー期間内に正式にレビューされていること。この時間枠やレビュー期間は、たとえば30分や90日のように、ランドスケープに合わせて各チームが設定します。すべての確認に合格すればフローが起動します。1つでも不合格ならゲートは閉じたままとなり、チケットを起票してAIの診断パッケージを添付し、人による対応を待ちます。

## 3つのアクションクラス

すべての復旧アクションが同じリスクを伴うわけではありません。可逆性と規制適合性への影響に基づいて、3つのクラスに分類することをお勧めします。

**クラスA：可逆的・範囲限定・リハーサル済み。** 冪等で、業務データの変更がなく、ロールバック手順が実証済みのものです。ゲートを通じて完全自動で実行します。例：失敗したバックグラウンドジョブチェーンの再起動、滞留したqRFCキューの解放、一時ディスクキャッシュのクリア、BTPインスタンスのスケーリング。

**クラスB：可逆だが業務影響あり。** 業務レコードやインターフェースに影響しますが、ロールバック手順は定義されています。AIが診断情報を収集してフォームに事前入力し、運用担当者がワンクリックで承認します。例：AIFやIDocのエラーキューの再処理、インターフェースバッチの再実行、アプリケーションサーバーの再起動。実務上、最も大きな効果が期待できるのはこの中間層だと考えています。インターフェース処理の完全な自律化は規制面での摩擦を生み、手作業はボトルネックを生みます。ワンクリック承認フローを使えば、滞留したIDocやAIFメッセージを数時間ではなく数分で解消できることが期待できます。

**クラスC：不可逆、またはバリデーション済み環境。** データベースの変更、設定の移送、環境のリストア、CSV／GxPの規制対象となるシステムです。自動実行は一切行いません。AIが診断パッケージを作成し、エンジニアが手作業で対応します。

この仕組みを長期的に機能させるために、4つのルールを適用します。ランブックのカタログをコードとして変更管理のもとで扱うこと。AIエージェントのサービスIDの実行権限をクラスAに限定し、自らに上位権限を付与できないようにすること。すべての実行を検証し、再試行回数に小さな上限（たとえば2回や3回）を各チームで設け、すべての自動実行を即座に「推奨のみ」へ縮退できるキルスイッチを用意すること。そして、AIへの入力、ゲートの評価結果、ランブックのログを記録し、検知精度、クラスAで解決した問題の割合、平均復旧時間（MTTR）を追跡することです。

## 自律性は与えるものではなく、獲得するもの

最初から無人実行の権限を持たせるべきランブックはありません。新しい手順はすべて、AIエージェントが提案したものであっても、クラスCとしてカタログに登録します。実行可能なオペレーションフローとして整備され、テスト環境でのリハーサルに成功し、実証済みのロールバック手段とゲート定義が揃えばクラスBへ。監督下での実行を、各チームが定めた回数だけロールバックなしで連続して完了し、毎回の検証が成功し、システムオーナーの正式な承認を得ればクラスAへ昇格します。ロールバックが1回でも発生した場合、検証が1回でも失敗した場合、または所定のレビュー期間を過ぎた場合は、自動的にクラスBへ降格させます。

## どこから始めるか

規模を拡大する前に、まずクラスAのループを1つ本番で稼働させることをお勧めします。

1. 発生頻度が高く、内容が十分に把握されているアラートを選ぶ（例：繰り返し発生するqRFCキューの滞留やジョブの失敗）。
2. ゲートの判定基準、実行後の検証チェック、試行回数の上限を含めて、SAP Cloud ALMでオペレーションフローを構築する。
3. 人の監督のもとで実行し、AIの推奨とゲートの評価結果をすべて記録する。
4. 問題のない実行を重ねたらクラスAへ昇格させ、精度、MTTR、クラスAでのクローズ比率を測定する。

このように実際に動くループを1つ作ることは、どんなアーキテクチャ図よりも、リスク・コンプライアンス部門との信頼関係を築くのに役立ちます。

## 重要なポイント

- 出力で境界線を引く。AIが担うのは情報と推奨であり、本番環境を変更するのはルールベースのゲートの背後にある決定論的なランブックだけです。
- ゲートは実測メトリクスと構造化されたステータスを評価し、AIの自由記述テキストは決して読みません。
- リスクでアクションを分類する。可逆的なクラスAは無人の自動化、業務に影響するクラスBはワンクリック承認、規制対象のクラスCは手作業で行います。
- ランブックはクラスCから始まり、記録に残る成功実績で自律性を獲得します。問題の発生やレビューの途絶があれば自動的に降格されます。
- 規模を拡大する前に、クラスAのループを1つ本番で証明します。

---
