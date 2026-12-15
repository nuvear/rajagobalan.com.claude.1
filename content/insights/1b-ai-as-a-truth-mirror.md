---
slug: ai-as-a-truth-mirror
title_en: "AI as a Truth Mirror: Using Code Generation to Expose Upstream Design Gaps"
title_ja: "「真実を映す鏡」としてのAI：コード生成で上流設計のギャップを可視化する"
summary_en: "The biggest value of generative AI in delivery may not be faster code, but its refusal to make unwritten assumptions. Here is how I recommend turning code generation into the fastest design review you have."
summary_ja: "ソフトウェア開発における生成AIの最大の価値は、コードを速く書くことではなく、書かれていない前提を勝手に置かないことにあるのかもしれません。コード生成を最も速い設計レビューの手段に変える方法をご紹介します。"
section_en: "AI in delivery"
section_ja: "開発とAI"
tags: [generative-ai, requirements-quality, basic-design, sap-delivery, software-engineering]
source_report: "1B. AI as a Truth Mirror"
---

# AI as a Truth Mirror: Using Code Generation to Expose Upstream Design Gaps

The biggest value of generative AI in delivery may not be faster code, but its refusal to make unwritten assumptions. Here is how I recommend turning code generation into the fastest design review you have.

Most design documents are less complete than they look. Rules are left vague, edge cases are missing, and expectations stay unwritten because the people involved "just know" them. These gaps usually stay hidden until testing, when they are expensive to fix.

Code generation changes that. When AI generates code from a basic design, it acts like a high-contrast spotlight on exactly these gaps. What looks like an AI error is very often an upstream defect surfacing in real time.

## The tempting answer, and why it backfires

The obvious response is to let AI handle the whole chain: requirements, basic design, detailed design and code, all from one model. In an SAP context, that might mean going all the way to RAP (ABAP RESTful Application Programming) objects.

On paper this looks ideal. Every document lines up with the next. There are no contradictions between requirements and code.

The problem is that internal consistency is not the same as being right. Requirements start in human context: complying with a new tax rule, speeding up a customer checkout, handling an exception the business has always dealt with by hand. Most of that context lives as tacit knowledge in people's heads. AI cannot invent it.

Give an AI author a vague goal like "comply with the new tax rule" and it will produce polished, professional-sounding requirements built on plausible assumptions. You end up with bug-free software for the wrong problem. The gaps have not gone away. They are buried upstream under confident technical prose, where they are harder to find.

So my position is simple. Humans stay the authors of business intent. AI's job is to be a candid mirror that forces vague thinking into clarity before any software is generated.

## Human developers guess quietly. AI cannot.

When an experienced developer hits a missing rule in the basic design, they tend to fill the gap from experience, often without telling anyone. Their instinct is frequently right. When it is wrong, the problem may not surface until system integration testing or user acceptance testing, weeks later. Fixing it then means expensive rework.

A code generator does not have that domain experience, so it cannot fill gaps silently. It either implements the ambiguity exactly as written, or it surfaces the confusion straight away.

That is the shift in perspective I recommend. Attempting to generate code is the fastest design review available. If the AI comes back with a pile of open questions and unverified assumptions, it is not failing. It is telling you the design is incomplete, long before code reaches formal testing. Discovery moves from late and expensive to early and cheap.

## A practical approach in three parts

AI working well across every phase may be the ideal end state. I do not recommend waiting for it. The approach below sits in the development phase, the part of the pipeline a delivery team actually controls, and any team can adopt it.

**1. A generation-readiness gate.** Before generating detailed design or code, run the basic design through a readiness check that asks one question: can code be generated from this without guessing? A practical checklist covers seven areas:

- Data model: entities, keys and cardinality fully defined
- Field-level rules: validations, defaults and derivations specified
- Error paths: explicit rules for incorrect inputs
- Authorization: roles and object permissions mapped
- Boundaries: limits, empty states and expected volumes noted
- Interface contracts: formats, fields and timing for external systems defined
- Non-functional requirements: performance, audit logging and similar specified

Adapt the list to your own landscape. The key rule is that the gate outputs a question list, never automatic edits. The design owner answers, and the answers are recorded as a formal clarification. Treat this as an extension of the reviews you already do, not a new bureaucratic step.

**2. No silent assumptions.** If the generator meets an unresolved ambiguity, it should not guess quietly. Every assumption becomes an explicit confirmation item, tagged in the code and the detailed design. Send these items to the design owner on a regular cadence that suits your team, for example in a daily batch. Write the answer back into the basic design, which stays the single source of truth, and regenerate the affected object. Regeneration is cheap. Rework found in UAT is not.

**3. Improve the template.** Every question raised by the first two parts is data about what your basic design template fails to ask. Group the recurring questions across objects and projects, then add mandatory sections to the template so future designs answer them upfront. Over time the template learns what generation needs. AI does not write the requirements, but it shapes the structure of a complete one.

Alongside these, one bounded practice is worth considering: use AI to draft behaviour-driven acceptance scenarios (Given / When / Then) from the requirements, and have business stakeholders validate them before design starts.

## Measure the gap, not the model

To know whether upstream quality is improving, measure the gap. This approach produces four useful signals with little extra effort:

- **Assumptions per object at generation** should fall as the template improves.
- **Share of questions resolved before code generation**, caught by the gate rather than during generation, should rise.
- **Objects regenerated because of design changes** should fall. Lower numbers suggest cleaner initial designs.
- **Basic design template version** should move. If the template never changes, the third part is not happening.

The reasoning behind all of this is the well-known cost-of-change principle associated with Barry Boehm's work on software engineering economics: a requirement error fixed during design costs far less than the same error fixed in testing or production. Using AI as an interrogator pushes discovery to the cheapest point in the lifecycle.

Generative AI does not create upstream defects. Code generation exposes defects that were always there. The value comes from treating those questions as useful input rather than a nuisance.

## Key takeaways

- Avoid the AI author trap. Letting AI write the whole document chain creates internal consistency but hides misalignment with real business needs.
- Treat AI as an interrogator. Code generation is an immediate, low-cost design review.
- Put three parts in place: a readiness gate that outputs questions only, explicit confirmation items instead of silent assumptions, and a template that improves from recurring questions.
- Measure upstream quality, not the AI: assumptions per object, pre-generation resolution rate, design-driven regeneration, and template versions.

---

# 「真実を映す鏡」としてのAI：コード生成で上流設計のギャップを可視化する

ソフトウェア開発における生成AIの最大の価値は、コードを速く書くことではなく、書かれていない前提を勝手に置かないことにあるのかもしれません。コード生成を最も速い設計レビューの手段に変える方法をご紹介します。

多くの設計書は、見た目ほど完全ではありません。ルールが曖昧なまま残り、エッジケースが抜け落ち、関係者が「わかっているつもり」の期待は書かれないままになります。こうしたギャップは、たいていテスト工程まで表に出ず、見つかった時点では修正のコストが高くなっています。

コード生成は、この状況を変えます。設計書からコードを生成するとき、AIは強いスポットライトのように、曖昧なルール、抜け落ちたエッジケース、そして普段は人が読み流している暗黙の期待を照らし出します。AIの誤りに見えるものは、実は上流の欠陥がその場で表面化したものであることが少なくありません。

## 魅力的な答えと、その落とし穴

すぐに思いつくのは、工程全体をAIに任せることです。1つのAIモデルが業務要件を書き、基本設計を起こし、詳細設計を固め、コードを生成する。SAPの文脈であれば、RAP（ABAP RESTful Application Programming）のオブジェクトまで一気に作ることになります。

一見すると理想的です。すべての文書が次の文書と整合し、要件とコードの直接的な矛盾もなくなります。

しかし、内部整合性があることと、正しいことは同じではありません。ソフトウェアの要件は、新しい税法への対応や、顧客の購入手続きの迅速化といった、現場の文脈から生まれます。こうした文脈の多くは、関係者の頭の中に暗黙知として存在しています。AIがその文脈を無から生み出すことはできません。

「新しい税制ルールに対応する」といった曖昧な目標を与えられると、AIは、もっともらしい前提を土台に、いかにも専門的で完成度の高い要件定義書を作り上げてしまいます。その結果生まれるのが、間違った課題に対する、バグのないソフトウェアです。ギャップや誤解は解消されたのではなく、上流工程で、自信に満ちた技術的な文章の下に埋もれただけなのです。

私の考えはシンプルです。業務の意図を書く主役はあくまで人間が担い、AIは、ソフトウェアを生成する前に曖昧な考えを明確にさせる、ありのままを映す鏡の役割を担うべきです。

## 人間は黙って推測し、AIは推測できない

不完全な設計を人間の開発者とAIがそれぞれどう扱うかを比べると、違いがよくわかります。

経験のある開発者は、基本設計にルールの抜けや曖昧な要件を見つけると、自身の経験を頼りに、黙ってそのギャップを埋めることがよくあります。その勘は当たることも多いのですが、外れた場合、その暗黙の推測は数週間後の結合テスト（SIT）やユーザー受入テスト（UAT）まで発覚しないことがあります。その段階での修正には、コストの高い手戻りが伴います。

コードを生成するAIには人間のような業務経験がないため、ギャップを黙って埋めることができません。曖昧な点は書かれたとおりに厳密に実装するか、すぐに疑問として表に出すかのどちらかです。

ここで見方を変えることをお勧めします。コード生成を試みることは、最も速い設計レビューの手段です。AIが未解決の疑問や未検証の前提を大量に挙げてきたとしても、それは失敗ではありません。コードが正式なテストに進むずっと前に、設計が不完全であることを警告しているのです。欠陥の発見は、遅く高コストな段階から、早く低コストな段階へと前倒しされます。

## 3つの要素からなる実践的なアプローチ

AIがすべての工程を完璧にこなす状態は、理想の到達点かもしれません。しかし、それを待つことはお勧めしません。以下のアプローチは、開発工程、つまりパイプラインのうち開発チームが実際にコントロールできる部分に根ざしており、どのチームでも取り入れることができます。

**1. 生成可否ゲート。** 詳細設計やコードを生成する前に、基本設計に生成可否チェックをかけ、「推測なしに、この設計からコードを生成できるか」という問いを1つだけ投げかけます。実践的なチェックリストとしては、次の7つの観点が考えられます。

- データモデル：エンティティ、キー、カーディナリティが漏れなく定義されている
- 項目レベルのルール：バリデーション、初期値、導出ロジックが規定されている
- エラーパス：不正な入力時のルールが明示されている
- 権限：ロールと権限オブジェクトの対応が明確になっている
- 境界条件：上限値、0件時の扱い、想定データ量が記載されている
- インターフェース仕様：外部システム連携の形式、項目、タイミングが定義されている
- 非機能要件（NFR）：性能や監査ログなどが規定されている

項目は自社の環境に合わせて調整してください。重要なルールは、このゲートの出力を疑問点リストのみとし、自動修正は行わないことです。設計責任者が回答し、その回答を正式な確認記録として残します。このゲートは新たな手続きではなく、既存のレビューの延長として位置づけるとよいでしょう。

**2. 暗黙の前提を置かない。** 生成中に解消されていない曖昧さに出合っても、生成AIに黙って推測させてはいけません。すべての推測を明示的な確認事項として記録し、コードと詳細設計の中にタグとして残します。確認事項は、たとえば毎日まとめてなど、チームに合った頻度で設計責任者に送ります。回答に基づいて基本設計を更新したうえで、該当オブジェクトを再生成します。これにより、基本設計が唯一の正本（Single Source of Truth）として保たれます。再生成は低コストですが、UATで見つかる手戻りはそうではありません。

**3. テンプレートの改善。** 1と2で挙がった疑問は、すべて基本設計テンプレートに何が足りないかを示すデータです。オブジェクトやプロジェクトをまたいで繰り返し出る疑問を類型化し、テンプレートに必須セクションを追加して、今後の設計書では最初からそれらの疑問に答えておくようにします。回を重ねるごとに、設計テンプレートはコード生成に何が必要かを「学習」していきます。AIが要件を書くのではなく、AIが完全な要件の構造を形づくるのです。

これらと並行して、範囲を限定した取り組みとして、AIを使って要件から振る舞い駆動開発（BDD）の受入シナリオ（Given / When / Then）を起草し、設計に入る前に業務部門の関係者に確認してもらうことも検討に値します。

## 測るべきはAIではなくギャップ

関係者に仕事の進め方を変えてもらうことなく、上流の品質が本当に改善しているかを知るには、どうすればよいでしょうか。測るべきはギャップであり、AIモデルではありません。このアプローチからは、4つの有用な指標が大きな追加負担なく得られます。

- **生成時のオブジェクトあたりの前提数**：テンプレートが改善されるにつれて減少すべき指標です。
- **コード生成前に解決された割合**：生成中ではなく生成可否ゲートで捉えた疑問の割合で、上昇すべき指標です。
- **設計変更による再生成オブジェクト数**：減少すべき指標です。数値が低いほど、当初の設計の完成度が高いことを示唆します。
- **基本設計テンプレートのバージョン**：変化すべき指標です。テンプレートが一度も変わらないなら、3つ目の要素は実践されていません。

これらの背景にあるのは、Barry Boehmのソフトウェア工学の経済性に関する研究で知られる、変更コストの考え方です。設計段階で要件の誤りを直すコストは、テストや本番稼働後に同じ誤りを直すコストよりはるかに小さく済みます。AIを問いかけ役として使うことで、欠陥の発見をライフサイクルの最も安価な時点へと前倒しできます。

生成AIが上流の欠陥を生み出すのではありません。コード生成は、もともと存在していた欠陥を明らかにするのです。価値は、AIからの疑問を厄介ごとではなく有益なインプットとして受け止めることから生まれます。

## 重要なポイント

- 「AIが書き手」の罠を避ける。AIによる一貫した文書作成は内部整合性を生む一方で、業務ニーズとの根本的なずれを覆い隠します。
- AIを問いかけ役として扱う。人間の開発者による暗黙の回避策に頼るのではなく、コード生成を即時かつ低コストの設計レビュー手段として活用します。
- 3つの要素を取り入れる。疑問点リストのみを出力する生成可否ゲート、暗黙の前提に代わる明示的な確認事項、そして繰り返し出る疑問から改善されるテンプレートです。
- AIではなく上流品質を測る。オブジェクトあたりの前提数、生成前の解決率、設計変更による再生成、テンプレートのバージョンの変化を追跡します。

---
