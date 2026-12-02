{
const CH=[
 {n:1,t:'AIの基礎と歴史'},
 {n:2,t:'生成AI'},
 {n:3,t:'AIエージェント'},
 {n:4,t:'生成AIのリスク予防・AI倫理・ガバナンス'},
 {n:5,t:'生成AIの実践と活用事例'}
];
/* [章, 問題, [正解, 誤答, 誤答, 誤答], 解説] 選択肢は表示時にシャッフルする */
const Q=[
[1,'「人工知能（Artificial Intelligence）」という言葉が初めて使われたとされる、1956年の研究会議はどれか。',['ダートマス会議','ベルヌ条約会議','ブレッチリー・パーク会議','アシロマ会議'],'1956年のダートマス会議でジョン・マッカーシーらが「Artificial Intelligence」という語を用いたのが始まりとされる。'],
[1,'アラン・チューリングが1950年に提案した、機械が人間と区別できない応答をするかで知能を判定する方法はどれか。',['チューリングテスト','中国語の部屋','フレーム問題','シンボルグラウンディング'],'チューリングテストは、判定者が対話相手を人間か機械か見分けられなければ、その機械は知的だとみなす考え方。「中国語の部屋」はそれへの反論として知られる思考実験。'],
[1,'第2次AIブームの中心となった技術はどれか。',['専門家の知識をルール化したエキスパートシステム','ディープラーニングによる画像認識','探索と推論によるパズルや迷路の解法','Transformerによる大規模言語モデル'],'第1次ブームは探索と推論、第2次ブームは知識表現とエキスパートシステム、第3次ブームは機械学習・ディープラーニングが中心。'],
[1,'第2次AIブームの限界として指摘された「知識獲得のボトルネック」の説明として適切なものはどれか。',['専門家の知識をコンピュータ用のルールとして書き出し、維持する作業に膨大な手間がかかること','計算機の記憶容量が足りず画像を保存できないこと','インターネット上の学習データが多すぎて処理できないこと','ニューラルネットワークの層を深くすると学習が進まなくなること'],'人の暗黙知を網羅的にルール化するのは難しく、エキスパートシステムの普及を阻んだ。最後の選択肢は勾配消失問題の説明。'],
[1,'正解ラベル付きのデータを使って、入力から正解を予測できるように学習する方法はどれか。',['教師あり学習','教師なし学習','強化学習','自己教師あり学習'],'教師あり学習は「入力と正解のペア」から学ぶ。分類（カテゴリを当てる）と回帰（数値を当てる）が代表的なタスク。'],
[1,'教師なし学習の代表的な手法はどれか。',['顧客データを似た者同士のグループに分けるクラスタリング','過去の売上から来月の売上額を予測する回帰','画像に「犬」「猫」のラベルを付ける分類','ゲームで得点という報酬を最大化する行動の学習'],'教師なし学習は正解ラベルなしでデータの構造を見つける。クラスタリングや次元削減が代表例。最後の選択肢は強化学習。'],
[1,'エージェントが試行錯誤しながら、得られる報酬が最大になる行動を学習する方法はどれか。',['強化学習','教師あり学習','転移学習','アンサンブル学習'],'強化学習は環境との相互作用と報酬で学ぶ。囲碁AIのAlphaGoやロボット制御などで使われた。'],
[1,'過学習（オーバーフィッティング）の説明として適切なものはどれか。',['訓練データに適合しすぎて、未知のデータに対する予測精度が下がる状態','学習データが少なすぎて、訓練データにさえ適合できない状態','学習率が大きすぎて、損失が発散してしまう状態','モデルの出力がランダムになり再現性がない状態'],'過学習は汎化性能が落ちた状態。対策として正則化、ドロップアウト、データの追加、早期終了などがある。2番目は未学習（アンダーフィッティング）。'],
[1,'過学習を防ぐ手法として、学習中にニューロンの一部をランダムに無効化するものはどれか。',['ドロップアウト','バッチ正規化','誤差逆伝播法','プーリング'],'ドロップアウトは毎回異なるニューロンを無効にし、特定のニューロンに頼りすぎるのを防ぐ。'],
[1,'ディープラーニング（深層学習）の説明として最も適切なものはどれか。',['多数の層を重ねたニューラルネットワークで、データから特徴を自動的に学習する手法','人間が書いたif-thenルールを大量に組み合わせる手法','統計を使わずに論理式だけで推論する手法','決定木を多数組み合わせて多数決を取る手法'],'ディープラーニングは多層ニューラルネットワークによる機械学習で、特徴量を人が設計しなくても学習できる点が大きい。最後の選択肢はランダムフォレスト。'],
[1,'ニューラルネットワークの学習で、出力と正解の誤差を出力層から入力層へ向かって伝え、重みを更新する手法はどれか。',['誤差逆伝播法（バックプロパゲーション）','順伝播','k平均法','モンテカルロ法'],'誤差逆伝播法で各重みの勾配を求め、勾配降下法などで重みを少しずつ更新していく。'],
[1,'層の深いニューラルネットワークで、入力層に近い層ほど勾配が小さくなり学習が進まなくなる問題はどれか。',['勾配消失問題','フレーム問題','次元の呪い','知識獲得のボトルネック'],'活性化関数をシグモイドからReLUへ変えるなどの工夫で緩和された。'],
[1,'画像認識で広く使われ、畳み込み層とプーリング層を持つニューラルネットワークはどれか。',['CNN（畳み込みニューラルネットワーク）','RNN（再帰型ニューラルネットワーク）','GAN（敵対的生成ネットワーク）','VAE（変分オートエンコーダ）'],'CNNは画像の局所的な特徴をとらえるのが得意。RNNは時系列データ向け。'],
[1,'文章や音声のような時系列データを扱うために、過去の情報を内部状態として持ち回すネットワークはどれか。',['RNN（再帰型ニューラルネットワーク）','CNN（畳み込みニューラルネットワーク）','決定木','サポートベクターマシン'],'RNNは長い系列で勾配消失が起きやすく、その改良としてLSTMが考案された。'],
[1,'2012年の画像認識コンテスト（ILSVRC）でディープラーニングを用いて大差で優勝し、第3次AIブームのきっかけの一つとなったモデルはどれか。',['AlexNet','ELIZA','Deep Blue','BERT'],'トロント大学のチーム（ヒントンらのグループ）によるAlexNetが従来手法を大きく上回った。'],
[1,'2016年に囲碁のトップ棋士イ・セドル氏に勝利したAIはどれか。',['AlphaGo','Deep Blue','Watson','ELIZA'],'DeepMind社のAlphaGoはディープラーニングと強化学習などを組み合わせた。Deep Blueは1997年にチェス世界王者に勝ったIBMのコンピュータ。'],
[1,'「AIが、ある課題に関係のある事柄だけを選び出して処理することが難しい」という問題はどれか。',['フレーム問題','シンボルグラウンディング問題','トロッコ問題','ブラックボックス問題'],'現実世界では考慮すべき事柄が無数にあり、関係あるものだけを枠（フレーム）で区切るのが難しいという問題。'],
[1,'記号（言葉）とそれが指す実世界の意味を、コンピュータが結び付けられないという問題はどれか。',['シンボルグラウンディング問題','フレーム問題','勾配消失問題','過学習'],'例えば「シマウマ」という記号を、実物の見た目や感覚と結び付けて理解できない、という問題。'],
[1,'機械学習モデルの開発でデータを分けるとき、最終的な性能評価だけに使い、学習やパラメータ調整には使わないデータはどれか。',['テストデータ','訓練データ','検証データ','拡張データ'],'訓練データで学習し、検証データでハイパーパラメータを調整し、テストデータで最後に汎化性能を測る。'],
[1,'ある課題で学習済みのモデルを、別の関連する課題に流用して少ないデータで学習させる手法はどれか。',['転移学習','強化学習','アンサンブル学習','オンライン学習'],'学習済みの特徴を再利用できるため、データや計算資源を節約できる。'],
[1,'「特化型AI」と「汎用AI（AGI）」の説明として適切なものはどれか。',['特化型AIは特定の課題だけをこなし、汎用AIは人間のように幅広い課題に対応できるAIを指す','特化型AIはクラウド上で動き、汎用AIは端末上で動くAIを指す','特化型AIは教師あり学習を、汎用AIは教師なし学習を使うAIを指す','特化型AIは有料、汎用AIは無料で提供されるAIを指す'],'画像認識や将棋など個別の課題をこなすのが特化型AI。分野を問わず人間並みに対応できるAIを汎用AI（AGI）と呼ぶ。'],
[2,'現在の大規模言語モデル（LLM）の基盤となっている「Transformer」を提案した2017年の論文名はどれか。',['Attention Is All You Need','ImageNet Classification with Deep Convolutional Neural Networks','Generative Adversarial Nets','Computing Machinery and Intelligence'],'Googleの研究者らによる論文。2番目はAlexNet、3番目はGAN、4番目はチューリングの論文。'],
[2,'Transformerの中核となる仕組みで、入力系列中の各単語が他のどの単語にどれだけ注目すべきかを計算するものはどれか。',['自己注意機構（Self-Attention）','畳み込み','プーリング','ドロップアウト'],'Self-Attentionにより、離れた位置の単語同士の関係も直接とらえられ、並列計算もしやすくなった。'],
[2,'「GPT」の正式名称として正しいものはどれか。',['Generative Pre-trained Transformer','General Purpose Technology','Graphical Processing Transformer','Generative Probabilistic Tokenizer'],'大量のテキストで事前学習（Pre-training）した生成型（Generative）のTransformerという意味。'],
[2,'LLMの事前学習で主に行われるタスクとして適切なものはどれか。',['大量のテキストから、次に来るトークンを予測する','人が作った質問と回答のペアだけで学習する','画像とその説明文を対応付ける','人間の評価をもとに報酬モデルを作る'],'GPT系のモデルは、文の続きのトークンを予測する学習を大量のテキストで行う。2番目と4番目は事前学習後の調整段階で行われることが多い。'],
[2,'LLMがテキストを処理するときの最小単位で、単語や単語の一部、文字などに分割したものを何と呼ぶか。',['トークン','パラメータ','エポック','バッチ'],'料金や入力上限（コンテキストウィンドウ）もトークン数で数えられることが多い。'],
[2,'事前学習済みのモデルに、特定の用途向けのデータで追加学習させて性能を高める手法はどれか。',['ファインチューニング','プロンプトエンジニアリング','RAG（検索拡張生成）','データクレンジング'],'ファインチューニングはモデルの重みそのものを更新する。プロンプトの工夫やRAGは重みを変えずに出力を改善する方法。'],
[2,'人間がモデルの回答を評価し、その評価をもとにした報酬で、より好ましい回答をするようにモデルを調整する手法はどれか。',['RLHF（人間のフィードバックによる強化学習）','GAN（敵対的生成ネットワーク）','CNN（畳み込みニューラルネットワーク）','k近傍法'],'RLHFはChatGPTの元になったInstructGPTなどで、有用で安全な応答に近づけるために用いられた。'],
[2,'生成AIが、事実と異なる内容をもっともらしく出力してしまう現象はどれか。',['ハルシネーション','オーバーフィッティング','アノテーション','トークナイゼーション'],'確率的に「それらしい」続きを生成する仕組み上、完全には避けられない。重要な内容は一次情報で確認する。'],
[2,'文章生成の設定で「Temperature（温度）」を高くしたときの一般的な傾向はどれか。',['出力の多様性・ランダム性が高まる','出力が毎回まったく同じになる','出力が必ず短くなる','事実誤認が完全になくなる'],'Temperatureは次のトークンを選ぶ確率分布の鋭さを調整する。低いと安定・保守的、高いと多様・創造的になりやすい。'],
[2,'LLMが一度の処理で扱える入力と出力のトークン数の上限を何と呼ぶか。',['コンテキストウィンドウ（コンテキスト長）','パラメータ数','学習率','エポック数'],'上限を超えた古い会話や長い資料は、そのままでは参照できない。'],
[2,'学習データが収集された時点より後の出来事を、モデルが知らないことに関係する用語はどれか。',['知識のカットオフ（ナレッジカットオフ）','データポイズニング','ファインチューニング','アノテーション'],'カットオフ以降の情報は、Web検索やRAGで外部から与えないと答えられない。'],
[2,'2014年に提案された、データを生成する「生成器」と本物か偽物かを見分ける「識別器」を競わせて学習するモデルはどれか。',['GAN（敵対的生成ネットワーク）','拡散モデル','Transformer','RNN'],'イアン・グッドフェローらが提案。生成器は識別器をだませるよう、識別器は見破れるよう互いに学習する。'],
[2,'画像にノイズを少しずつ加える過程を学習し、ノイズから逆向きに除去していくことで画像を生成するモデルはどれか。',['拡散モデル（Diffusion Model）','GAN','RNN','決定木'],'Stable Diffusionなど多くの画像生成AIが拡散モデルを用いている。'],
[2,'エンコーダで入力を潜在空間の確率分布に圧縮し、デコーダで復元する仕組みを持つ生成モデルはどれか。',['VAE（変分オートエンコーダ）','CNN','BERT','ReLU'],'VAEは潜在空間から新しいデータをサンプリングして生成できる。'],
[2,'Googleが2018年に発表した、Transformerのエンコーダを使い、文脈を双方向から読む言語モデルはどれか。',['BERT','GPT','AlexNet','LSTM'],'BERTは文の穴埋めなどで事前学習し、分類や質問応答などの理解系タスクで高い性能を示した。'],
[2,'テキスト、画像、音声など、複数の種類のデータをまとめて扱えるAIを何と呼ぶか。',['マルチモーダルAI','シングルタスクAI','ルールベースAI','エッジAI'],'画像を見せて説明させる、音声で会話する、などが可能になる。'],
[2,'単語や文の意味を、数値の並び（ベクトル）で表したものを何と呼ぶか。',['埋め込み（エンベディング）','トークン','プロンプト','ハッシュ'],'意味が近い語はベクトル同士も近くなるよう学習される。RAGの類似検索でも使われる。'],
[2,'モデルの規模（パラメータ数）、学習データ量、計算量を増やすほど性能が予測可能な形で向上する、という経験則を何と呼ぶか。',['スケーリング則','ムーアの法則','パレートの法則','メトカーフの法則'],'LLMの大規模化を後押しした考え方。ムーアの法則は半導体の集積度に関する経験則。'],
[2,'大きなモデル（教師）の出力を手本にして、小さなモデル（生徒）を学習させ軽量化する手法はどれか。',['知識蒸留','データ拡張','転移学習','正則化'],'性能をなるべく保ちながら、推論のコストや速度を改善できる。'],
[2,'生成AIにおける「推論（インファレンス）」の説明として適切なものはどれか。',['学習済みモデルに入力を与えて、出力を生成させること','モデルの重みを大量のデータで更新すること','学習データに正解ラベルを付けること','モデルの性能をテストデータで評価すること'],'学習（トレーニング）でモデルを作り、推論で実際に使う。2番目は学習、3番目はアノテーション。'],
[3,'AIエージェントの説明として最も適切なものはどれか。',['与えられた目標に向けて自ら計画を立て、ツールを使いながら複数の手順を実行するAIシステム','一問一答で質問に回答するだけのチャットボット','人がすべての手順をあらかじめ記述したとおりに動く定型処理','画像を高解像度にするための前処理ツール'],'AIエージェントは「計画・ツール利用・実行・結果の確認」を繰り返し、指示に応答するだけでなく業務を進める。'],
[3,'RAG（検索拡張生成）の説明として適切なものはどれか。',['質問に関連する情報を外部の文書などから検索し、それを入力に加えて回答を生成させる手法','モデルの重みを社内データで再学習させる手法','回答の文字数を自動で増やす手法','画像生成で解像度を段階的に上げる手法'],'RAGはRetrieval-Augmented Generationの略。モデル自体を再学習せずに、最新情報や社内情報にもとづいた回答を得やすくなる。'],
[3,'RAGを導入する主な利点として適切なものはどれか。',['モデルを再学習せずに、社内文書や最新情報を根拠にした回答を得やすくなる','ハルシネーションが完全になくなる','検索する文書の品質に関係なく正しい回答が得られる','コンテキストウィンドウの上限がなくなる'],'RAGはハルシネーションを減らす助けになるが、ゼロにはならない。検索した文書が古い・誤っていれば回答もその影響を受ける。'],
[3,'RAGで、質問と意味が近い文書を探すために一般的に使われる方法はどれか。',['文書と質問を埋め込みベクトルに変換し、類似度で検索する','文書をファイル名の五十音順で並べる','文書の作成日が新しい順に一件だけ取り出す','文書を画像に変換して色の近さで比べる'],'埋め込み同士のコサイン類似度などで近い文書を探す。ベクトルを保存・検索する仕組みをベクトルデータベースと呼ぶ。'],
[3,'RAGの準備で、長い文書を検索しやすい適当な長さの断片に分ける処理を何と呼ぶか。',['チャンク分割（チャンキング）','トークナイズ','アノテーション','ファインチューニング'],'断片が長すぎると関係ない情報が混ざり、短すぎると文脈が失われる。分け方は検索精度に影響する。'],
[3,'MCP（Model Context Protocol）の説明として適切なものはどれか。',['AIアプリケーションと外部のツールやデータソースを接続するための、Anthropicが公開したオープンな標準仕様','画像を圧縮するためのファイル形式','LLMの学習データを匿名化するための法律','ニューラルネットワークの層の数を決める指標'],'MCPは2024年11月にAnthropicが公開した。共通の接続方法を決めておくことで、ツールごとに個別の連携を作る手間を減らす。'],
[3,'Agent Skillsの説明として適切なものはどれか。',['指示書やスクリプト、参考資料をフォルダにまとめ、エージェントが必要なときに読み込んで使える仕組み','エージェントの実行速度を測るベンチマーク','エージェントに人格を与えるための声の合成技術','複数のLLMを多数決で組み合わせる学習手法'],'Anthropicが発表した仕組みで、業務の手順や知識をパッケージにしてエージェントに渡せる。必要になったときだけ中身を読み込むため、コンテキストを節約できる。'],
[3,'LLMが外部の関数やAPIを呼び出すために、関数名と引数を構造化された形式で出力する機能を何と呼ぶか。',['ツール利用（Function Calling）','ファインチューニング','知識蒸留','データ拡張'],'モデルが「どのツールをどの引数で呼ぶか」を出力し、アプリ側が実行して結果をモデルに返す。エージェントの基本的な仕組み。'],
[3,'推論（Reasoning）と行動（Acting）を交互に繰り返し、考えた内容にもとづいてツールを使い、その結果を見て次を考えるエージェントの手法はどれか。',['ReAct','GAN','BERT','LSTM'],'ReActは2022年に提案された。思考・行動・観察のサイクルで課題を解く。'],
[3,'AIエージェントの「計画（プランニング）」の働きとして適切なものはどれか。',['大きな目標を実行可能な小さなタスクに分解し、手順を組み立てる','学習データを集めてモデルを再学習する','出力の文字数を制限する','ユーザーの入力を暗号化する'],'複雑な依頼を段階に分け、順に実行・確認していく。'],
[3,'AIエージェントの「メモリ」に関する説明として適切なものはどれか。',['会話の文脈など短期的な情報に加え、外部に保存した情報を長期記憶として参照する場合がある','メモリがあれば学習データが不要になる','メモリはGPUの容量のことだけを指す','メモリを持つエージェントは誤りを一切しない'],'コンテキスト内の短期記憶と、データベースやファイルに保存した長期記憶を使い分ける設計が多い。'],
[3,'複数のAIエージェントに役割を分担させ、連携してタスクを進める構成を何と呼ぶか。',['マルチエージェント','マルチモーダル','マルチクラウド','マルチテナント'],'調査役、執筆役、レビュー役などに分けることで、複雑な作業を分担できる。マルチモーダルは複数の種類のデータを扱うこと。'],
[3,'Webページやメールなど外部のデータに悪意ある指示が埋め込まれ、それを読んだAIエージェントが意図しない操作をしてしまう攻撃はどれか。',['間接プロンプトインジェクション','SQLインジェクション','DDoS攻撃','ブルートフォース攻撃'],'エージェントは外部のデータを読むため、その中の命令文を指示と取り違える危険がある。外部データは「指示」ではなく「データ」として扱う設計が重要。'],
[3,'AIエージェントに業務システムへのアクセス権を与えるときの考え方として最も適切なものはどれか。',['タスクに必要な最小限の権限だけを与える','作業効率のため管理者権限を常に与える','権限は一切与えず、何も実行させない','利用者全員が同じアカウントを共有する'],'最小権限の原則。誤作動や攻撃を受けたときの被害を小さくできる。'],
[3,'送金やデータ削除など影響の大きい操作をAIエージェントに行わせる場合の対策として最も適切なものはどれか。',['実行前に人間が内容を確認・承認する仕組み（ヒューマン・イン・ザ・ループ）を入れる','処理を速くするため確認を省略する','エラーが出ても自動で何度でも再実行させる','実行ログを残さないようにする'],'重要な操作は人の承認を経由させ、ログを残して後から検証できるようにする。'],
[3,'AIエージェントが作成したコードやコマンドを、本番環境から隔離された環境で実行させる対策を何と呼ぶか。',['サンドボックス','ファインチューニング','キャッシュ','ロードバランシング'],'サンドボックス内なら、誤った操作や悪意ある操作があっても外部への影響を限定できる。'],
[3,'AIエージェントの評価方法として適切なものはどれか。',['タスクを最後まで正しく完了できた割合や、途中の手順・ツール呼び出しのログを確認する','回答の文字数が多いほど高く評価する','一度だけ動かして成功すれば十分とする','利用料金が高いほど性能が高いとみなす'],'エージェントは複数の手順を踏むため、最終結果だけでなく途中の行動も含めて評価する。出力は確率的に変わるので複数回試すことも大切。'],
[3,'画面を見ながらマウスやキーボードを操作するように、PCやブラウザを操作して作業を進めるタイプのAIエージェントの注意点として適切なものはどれか。',['意図しないページへの遷移や誤操作が起こりうるため、操作範囲を限定し重要な操作は確認する','画面を操作するので情報漏えいのリスクはない','人間より必ず速く正確に操作できる','ログインが必要なサイトでは使えない仕組みになっている'],'画面操作型のエージェントは便利な反面、誤操作やWebページ上の悪意ある指示の影響を受けうる。'],
[3,'RAGを使った社内チャットボットの回答品質が低い場合に、まず確認すべき点として適切なものはどれか。',['質問に対して適切な文書が検索されているか（検索の精度）','モデルのパラメータ数が奇数か偶数か','利用者の端末の画面サイズ','チャット画面の配色'],'RAGでは「検索」と「生成」の両方が品質を左右する。関連文書が取れていなければ、生成側が優れていても正しく答えられない。'],
[4,'日本の著作権法第30条の4に関する説明として適切なものはどれか。',['AIの学習のような情報解析など、著作物の表現を享受することを目的としない利用は原則として許諾なく行えるが、著作権者の利益を不当に害する場合は除かれる','AIの学習に使う場合、著作物はどのような目的でも無制限に利用できる','AIの学習に著作物を使うには、例外なく著作権者全員の許諾が必要である','AIが生成した画像はすべて著作権法第30条の4によって保護される'],'第30条の4は「享受を目的としない利用」を認める規定だが、ただし書きにより著作権者の利益を不当に害する場合は対象外となる。'],
[4,'AIで生成した画像が既存の著作物の著作権を侵害するかを判断する際に、一般に検討される2つの要件はどれか。',['類似性と依拠性','新規性と進歩性','秘密管理性と有用性','公共性と公益性'],'既存の著作物と表現が似ていること（類似性）と、既存の著作物をもとにしていること（依拠性）がそろうと侵害となりうる。新規性・進歩性は特許の要件。'],
[4,'文化庁「AIと著作権に関する考え方について」（2024年3月）に沿った、AI生成物の著作物性の考え方として適切なものはどれか。',['人が創作的に寄与し、AIを道具として使ったと認められれば著作物となりうるが、AIが自律的に生成したものは著作物に当たらないと考えられる','AIが生成したものは、すべて自動的に利用者の著作物になる','AIが生成したものは、すべてAI開発会社の著作物になる','プロンプトを一文でも入力すれば、必ず著作物として認められる'],'人の創作的寄与があるかが判断の分かれ目。指示が単純なアイデアにとどまる場合は著作物性が認められにくい。'],
[4,'不正競争防止法で「営業秘密」として保護されるための3つの要件はどれか。',['秘密管理性・有用性・非公知性','新規性・進歩性・産業上の利用可能性','類似性・依拠性・公表性','公正性・透明性・説明責任'],'社外秘の情報を生成AIに入力すると、秘密として管理していたと言えなくなるおそれがある点にも注意が必要。'],
[4,'個人情報を含むデータを生成AIサービスに入力することの注意点として適切なものはどれか。',['利用目的の範囲内か、入力したデータがサービス提供者の学習等に使われないかを確認する必要がある','個人情報はAIが自動で消去するので気にする必要はない','社内での利用であれば個人情報保護法は適用されない','氏名を入れなければどんな情報でも個人情報には当たらない'],'入力データの扱い（学習への利用、保存期間など）はサービスの規約や設定によって異なる。個人情報保護委員会も生成AIの利用について注意喚起を出している。'],
[4,'組織が許可・把握していない生成AIツールを、従業員が業務で独自に使っている状態を何と呼ぶか。',['シャドーAI','エッジAI','説明可能なAI','責任あるAI'],'シャドーAIは情報漏えいやコンプライアンス違反の温床になりうる。禁止するだけでなく、利用ルールの整備と安全に使える環境の用意が対策になる。'],
[4,'社内で生成AIを安全に使うための対策として最も適切なものはどれか。',['入力してよい情報の範囲などを定めた利用ガイドラインを作り、入力データが学習に使われない設定や法人向けプランを選ぶ','機密情報を入力してよいかは各自の判断に任せる','生成された文章は確認せずにそのまま顧客に送る','トラブルを避けるため利用状況の記録は一切残さない'],'ルール整備・技術的な設定・教育の組み合わせが基本。'],
[4,'AIの学習データに含まれる偏りによって、特定の属性の人に不利な判定が出てしまう問題を何と呼ぶか。',['バイアス（AIの偏り）','ハルシネーション','過学習','データ拡張'],'採用や融資の審査などで不公平を生むおそれがある。データの見直しや結果の検証が対策となる。'],
[4,'AIを使って、実在の人物が言っていないことを話しているように見せる偽の動画や音声を何と呼ぶか。',['ディープフェイク','フィッシング','スパム','ボットネット'],'詐欺や名誉毀損、選挙への影響などのリスクがある。'],
[4,'AIの学習データに意図的に不正なデータを混ぜ、モデルの挙動をゆがめる攻撃はどれか。',['データポイズニング','プロンプトエンジニアリング','知識蒸留','ファインチューニング'],'学習データの出どころの管理や、異常なデータの検出が対策になる。'],
[4,'デジタルコンテンツの作成者や編集履歴などの来歴情報を記録・検証するための技術標準を策定している団体はどれか。',['C2PA','W3C','IEEE','ISO/IEC JTC 1'],'C2PA（Coalition for Content Provenance and Authenticity）は、コンテンツがAIで作られたかどうかなどを確認できるようにする来歴情報の標準を定めている。'],
[4,'AIがなぜその判断をしたのかを、人間が理解できる形で説明できるようにする取り組みを何と呼ぶか。',['説明可能なAI（XAI）','汎用AI（AGI）','エッジAI','生成AI'],'ディープラーニングはブラックボックスになりやすく、医療や金融などでは判断根拠の説明が求められる。'],
[4,'内閣府が2019年に公表した「人間中心のAI社会原則」に含まれる原則はどれか。',['公平性、説明責任及び透明性の原則','AIの開発を国が独占する原則','AIの判断を人間より常に優先する原則','AIの利用を研究機関に限る原則'],'人間中心、教育・リテラシー、プライバシー確保、セキュリティ確保、公正競争確保、公平性・説明責任及び透明性、イノベーションの7原則からなる。'],
[4,'総務省と経済産業省が2024年に取りまとめた、AI開発者・提供者・利用者向けの統一的な指針はどれか。',['AI事業者ガイドライン','個人情報保護法','著作権法','電気通信事業法'],'既存の複数のガイドラインを統合したもので、法的拘束力のないソフトローとして位置づけられている。'],
[4,'2023年のG7広島サミットを契機に始まった、生成AIに関する国際的なルール作りの枠組みはどれか。',['広島AIプロセス','ブレッチリー宣言','パリ協定','バーゼル合意'],'高度なAIシステムを開発する組織向けの国際指針と国際行動規範が取りまとめられた。'],
[4,'EUのAI法（AI Act）の特徴として適切なものはどれか。',['AIシステムをリスクの大きさで分類し、リスクに応じた規制を課すリスクベースアプローチを採る','すべてのAIの開発と利用を一律に禁止している','EU域外の事業者には一切適用されない','罰則のない努力義務だけを定めている'],'許容できないリスク（禁止）、高リスク、限定的リスク、最小リスクなどに分けて義務を定める。EU域内で提供されるAIには域外の事業者にも適用されうる。'],
[4,'2025年に日本で成立した「人工知能関連技術の研究開発及び活用の推進に関する法律」（いわゆるAI推進法・AI新法）の特徴として適切なものはどれか。',['AIの研究開発と活用の推進を目的とし、内閣に首相を本部長とする人工知能戦略本部を置くことなどを定めている','生成AIの利用を全面的に禁止している','違反した利用者に高額の罰金を科す規定が中心である','EUのAI法をそのまま日本語に翻訳したものである'],'規制よりも推進を重視した基本法的な法律で、国の基本計画の策定などを定める。'],
[4,'生成AIの出力を業務で使う前の対応として最も適切なものはどれか。',['重要な事実や数値は一次情報で裏付けを取り、最終的な内容には人間が責任を持つ','AIが出力した内容は常に正しいのでそのまま使う','出典が書かれていればその出典は必ず実在する','出力が自然な日本語であれば内容も正しいとみなす'],'生成AIは存在しない出典をもっともらしく示すこともある。出力の評価・検証は利用者の責任。'],
[4,'生成AIで実在の有名人に似た画像を作り、許可なく商品の広告に使った場合に、特に問題となりうる権利はどれか。',['パブリシティ権','特許権','実用新案権','回路配置利用権'],'パブリシティ権は、著名人の氏名や肖像が持つ顧客吸引力を独占的に利用する権利。肖像権の侵害にもなりうる。'],
[5,'プロンプトの中に例を一つも示さずに、指示だけでタスクを行わせる方法はどれか。',['ゼロショットプロンプティング','フューショットプロンプティング','ファインチューニング','RAG'],'例をいくつか示す方法はフューショット（Few-shot）。例を示すと出力の形式や基準を伝えやすい。'],
[5,'プロンプトに「入力と望ましい出力」の例をいくつか示し、その形式にならって回答させる方法はどれか。',['フューショットプロンプティング','ゼロショットプロンプティング','知識蒸留','データポイズニング'],'例の選び方や順番が結果に影響することがあるので、典型的で偏りのない例を選ぶ。'],
[5,'「段階的に考えてください」のように、答えに至る途中の考え方を順を追って出力させ、推論の精度を高めるプロンプト手法はどれか。',['Chain-of-Thought（思考の連鎖）','ネガティブプロンプト','Temperature調整','ロールプレイ'],'計算や論理的な問題で効果があるとされる。'],
[5,'「あなたは経験豊富な人事担当者です」のように、AIに立場や役割を与えるプロンプトの工夫を何と呼ぶか。',['ロール（役割）の指定','出力形式の指定','区切り記号の利用','Temperatureの調整'],'役割を与えると、語彙や観点がその立場に沿ったものになりやすい。'],
[5,'生成AIの回答を表計算ソフトやプログラムでそのまま扱いたいときに有効なプロンプトの工夫はどれか。',['表やJSONなど、出力形式を具体的に指定する','できるだけ短い一語だけで指示する','形式は指定せずAIに任せる','同じ質問を何度も繰り返す'],'出力形式を例とともに指定すると、後工程での加工がしやすくなる。'],
[5,'プロンプトの中で、指示文と処理対象の文章を「###」や引用符などで区切る主な目的はどれか。',['どこまでが指示でどこからが処理対象のデータかを明確にし、誤解を防ぐため','トークン数を増やして回答を長くするため','著作権の侵害を回避するため','モデルの学習データに追加するため'],'区切りを明確にすると、データ中の文章を指示と取り違える危険も減らせる。'],
[5,'生成AIへの指示として、より良い結果が得られやすいものはどれか。',['「新入社員向けに、経費精算の手順を5つの箇条書きで、専門用語を避けて説明して」','「経費精算について何か書いて」','「いい感じにまとめて」','「前回と同じように」（前回のやり取りは渡していない）'],'目的・読み手・形式・制約を具体的に示すと、意図に沿った出力になりやすい。'],
[5,'期待どおりの回答が得られなかったときのプロンプトの改善方法として適切なものはどれか。',['不足していた条件や例を加え、結果を見ながら指示を少しずつ修正する','同じプロンプトを変えずに何十回も送り続ける','すぐに別のAIサービスを契約する','回答が悪いのはAIのせいなので改善はしない'],'プロンプトは一度で完成させるより、出力を見て反復的に改善するのが基本。'],
[5,'画像生成AIで、画像に含めたくない要素（例：文字、ぼやけ）を指定するための入力を何と呼ぶか。',['ネガティブプロンプト','システムプロンプト','フューショット','シード値'],'Stable Diffusionなどで使われる。シード値は乱数の初期値で、同じ値にすると似た結果を再現しやすい。'],
[5,'会議の録音から文字起こしした長いテキストを生成AIで議事録にする際の注意点として最も適切なものはどれか。',['要約で発言の趣旨が変わったり決定事項が抜けたりしていないか、元の記録と照らして確認する','要約は必ず正確なので確認は不要である','社外秘の会議内容でも、どの生成AIサービスに入力してもよい','発言者名はすべて削除しなければならない'],'要約は情報を落としたり言い換えで意味を変えたりすることがある。入力してよいサービスかどうかも社内ルールに従う。'],
[5,'生成AIでマーケティング用のキャッチコピー案を作る際の使い方として適切なものはどれか。',['多くの案を出させてアイデアを広げ、商標や表現の適切さを確認したうえで人が最終判断する','最初に出た一案を確認せずにそのまま採用する','競合他社の登録商標をそのまま使わせる','効果があると断定的に書かせ、根拠は示さない'],'発想の幅を広げる用途に向く。景品表示法や商標権など、表現の適法性は人が確認する。'],
[5,'生成AIにCSVデータを渡して集計や分析をさせるときの注意点として適切なものはどれか。',['計算結果やグラフの元になった処理を確認し、元データでの再計算などで検証する','AIが出した数値は計算ミスがないので確認しなくてよい','個人情報を含むデータでも加工せずにそのまま入力してよい','グラフが出力されれば分析は正しいとみなせる'],'LLMは文章生成の仕組み上、計算を誤ることがある。コード実行機能で計算させた場合でも、処理内容と結果を確認する。'],
[5,'生成AIが書いたプログラムコードを業務で使う際の対応として最も適切なものはどれか。',['人がレビューし、テストを行ってから使う','動いたように見えればすぐ本番環境に入れる','セキュリティの確認はAIに任せて省略する','コードの意味が分からなくても、そのまま納品する'],'生成コードには不具合や脆弱性、ライセンス上の問題が含まれることがある。'],
[5,'社内規程やマニュアルについて従業員の質問に答えるチャットボットを作るとき、回答の根拠を社内文書に基づかせる方法として適切なものはどれか。',['RAGで関連する社内文書を検索し、その内容をもとに回答させ、参照元も示させる','一般公開されたLLMに社内文書を渡さずに質問させる','回答の文字数を長くするよう指示する','Temperatureを最大にする'],'RAGで根拠となる文書を参照させ、回答に出典を示すと検証しやすくなる。'],
[5,'生成AIで作った文章をWebサイトで公開する前に行うべきこととして、最も適切なものはどれか。',['事実関係の確認、既存の文章との類似や権利侵害の有無、機密情報が含まれていないかを確認する','AIが作った文章なので、誰の権利も侵害しないと考えてそのまま公開する','読みやすければ確認は不要である','出典として架空のURLを付けておく'],'公開後に問題が見つかると信用を損なう。公開前のチェック体制を作っておく。'],
[5,'医療や法律など専門性の高い分野で生成AIを使う際の考え方として、最も適切なものはどれか。',['下書きや情報整理の補助に使い、最終的な判断は資格を持つ専門家が行う','AIの回答を専門家の判断の代わりとしてそのまま利用者に提示する','AIは専門分野では一切使ってはならない','AIの回答に責任を持つのは常にAIの開発会社である'],'専門家の判断を補助する使い方が基本。誤りがあった場合の影響が大きいため、人が確認・判断する体制が必要。'],
[5,'外国語の契約書を生成AIで翻訳して使う場合の注意点として、最も適切なものはどれか。',['訳文の誤りや訳抜けがありうるため、重要な部分は専門家や原文で確認する','生成AIの翻訳は常に法的に有効な正式訳となる','翻訳なら機密情報を入力しても問題はない','原文は翻訳後すぐに破棄してよい'],'翻訳は生成AIが得意な用途の一つだが、契約など重要文書では誤訳の影響が大きい。入力してよい情報かどうかも確認する。'],
[5,'問い合わせ対応に生成AIを導入するときの設計として、最も適切なものはどれか。',['回答の範囲を定め、AIが答えられない場合や重要な案件は人の担当者に引き継ぐ仕組みを用意する','すべての問い合わせをAIだけで完結させ、人への引き継ぎは用意しない','回答内容の記録は残さない','AIが回答したことを利用者に一切知らせないようにする'],'誤回答のリスクに備え、人へのエスカレーションと記録・改善の仕組みを組み込む。'],
[5,'定型的な業務の自動化に生成AIエージェントを使うとき、導入の進め方として適切なものはどれか。',['影響の小さい業務から試し、結果を確認しながら対象を広げる','最初から全社の基幹業務をすべて自動化する','効果測定はせずに導入を続ける','エラーが出たら記録せずに手作業で直す'],'小さく試して効果とリスクを確かめ、段階的に広げるのが基本。'],
[5,'長い報告書を生成AIに要約させるときのプロンプトとして、最も適切なものはどれか。',['「経営会議向けに、結論・根拠・課題をそれぞれ3行以内でまとめて。数値は原文のまま使って」','「要約して」','「短くして。あとは任せる」','「すごく良い感じの要約をお願いします」'],'誰に向けて、どの観点で、どの長さで、という条件を示すと、使える要約になりやすい。']
];
const K='gaip-v1';
/* 記録の形: S={h:{問題番号:[解答回数,正解回数,直近不正解(0/1),最終解答時刻(秒)]}, e:最後に記録を消去した時刻(ミリ秒)}
   保存データ（端末内・同期先とも）は改ざん・破損しうるので、形が正しいものだけを受け入れる */
function clean(r){
 const h={};
 const src=r&&typeof r.h==='object'&&r.h!==null&&!Array.isArray(r.h)?r.h:{};
 for(const key of Object.keys(src)){
  const i=Number(key),v=src[key];
  if(!Number.isInteger(i)||i<0||i>=Q.length||!Array.isArray(v)||(v.length!==3&&v.length!==4))continue;
  if(!v.every(x=>Number.isSafeInteger(x)&&x>=0))continue;
  h[i]=[v[0],Math.min(v[1],v[0]),v[2]?1:0,v[3]||0];
 }
 const e=r&&Number.isSafeInteger(r.e)&&r.e>0?r.e:0;
 const g=r&&Number.isInteger(r.g)&&r.g>0&&r.g<90?r.g:0;
 return{h,e,g};
}
function load(){try{return clean(JSON.parse(localStorage.getItem(K)))}catch(err){return{h:{},e:0,g:0}}}
let S=load();
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(err){}pushSoon()};
const app=document.getElementById('app');
let view='home';

/* ---- 端末間の同期 ----
   2つの経路がある。どちらでも統合規則は同じ: 記録消去の時刻(e)が新しい側を丸ごと採用。
   同じなら問題ごとに解答回数が多い方、同数なら新しい方を採る。
   1) GitHub Pages 版: 「同期リンク」（…/#sync=<URLのbase64url>）を一度開いた端末は、
      あなたの Google ドライブにある Apps Script 経由でスプレッドシートに記録を保存する（GTA6攻略ノートと同じ方式）。
      同期先 URL には合言葉が入るので、リポジトリには置かず、この端末の localStorage にだけ覚える。
   2) claude.ai の公開ページ版: db 機能でアカウントごとの非公開領域 data/users/<id>/progress に保存する。 */
const LS_SYNC='gaip-sync';
const SYNC_RE=/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec\?k=[\w-]+$/;
let gasUrl='';
try{gasUrl=localStorage.getItem(LS_SYNC)||''}catch(err){}
if(!SYNC_RE.test(gasUrl))gasUrl='';
(function readSyncLink(){
 const m=location.hash.match(/^#sync=([A-Za-z0-9_-]+)$/);
 if(!m)return;
 try{const u=atob(m[1].replace(/-/g,'+').replace(/_/g,'/'));if(SYNC_RE.test(u)){gasUrl=u;try{localStorage.setItem(LS_SYNC,u);localStorage.removeItem(LS_OFF)}catch(err){}}}catch(err){}
 history.replaceState(null,'',location.pathname+location.search);
})();
/* 3) 専用の同期リンクがなく、同じ github.io 上の GTA6攻略ノートがこの端末で同期済みなら、その同期先に相乗りする。
   GTA6 の同期先は「項目ID → {v:0|1, t:数値}」を項目ごとに t の大きい方で残すので、対策帳の記録をその形に変換して入れる。
   項目名は固定（aip:<問題番号> と aip:<問題番号>c）。t = 消去世代×1e14 + 回数×1e10 + 最終解答時刻(秒)。
   こうすると「新しい世代 → 回数が多い → 新しい」の順で残り、消去しても項目が増え続けない。 */
const LS_GTA='gta6-sync',LS_OFF='gaip-sync-off';
let gasFmt='native';
(function useGta6(){
 if(gasUrl)return;
 let off=false,g='';
 try{off=localStorage.getItem(LS_OFF)==='1';g=localStorage.getItem(LS_GTA)||''}catch(err){}
 if(!off&&SYNC_RE.test(g)){gasUrl=g;gasFmt='gta6'}
})();
const T_GEN=1e14,T_CNT=1e10;
function toMarks(s){
 const m={},g=s.g||0;
 if(s.e)m['aip:reset']={v:1,t:g*1e13+s.e};
 for(const k of Object.keys(s.h)){
  const [n,c,w,ts]=s.h[k];
  m['aip:'+k]={v:w,t:g*T_GEN+Math.min(n,9999)*T_CNT+ts};
  m['aip:'+k+'c']={v:0,t:g*T_GEN+Math.min(c,9999)*T_CNT+ts};
 }
 return m;
}
function fromMarks(m){
 const h={};
 if(!m||typeof m!=='object'||Array.isArray(m))return clean({h});
 const r=m['aip:reset'];
 const rt=r&&Number.isSafeInteger(r.t)&&r.t>0?r.t:0;
 const g=Math.floor(rt/1e13),e=rt%1e13;
 for(const key of Object.keys(m)){
  const mm=key.match(/^aip:(\d{1,4})(c?)$/);if(!mm)continue;
  const x=m[key];if(!x||!Number.isSafeInteger(x.t)||x.t<0)continue;
  if(Math.floor(x.t/T_GEN)!==g)continue;
  const rest=x.t%T_GEN,cnt=Math.floor(rest/T_CNT),ts=rest%T_CNT;
  const cur=h[mm[1]]||[0,0,0,0];
  if(mm[2])cur[1]=cnt;else{cur[0]=cnt;cur[2]=x.v?1:0;cur[3]=ts}
  h[mm[1]]=cur;
 }
 return clean({h,e,g});
}
const SY={mode:null,ref:null,state:'local',busy:false,dirty:false,timer:0,retry:0};
function syncText(st){
 const on=SY.mode==='gas'?(gasFmt==='gta6'?'GTA6攻略ノートと同じ同期先で端末間同期中':'Google ドライブ経由で端末間同期中'):'claude.ai アカウントで端末間同期中';
 return {local:'この端末だけに記録しています',connecting:'同期先に接続しています…',on,saving:'同期先に保存しています…',slow:'同期先に接続できません。この端末には記録しています',error:'同期できませんでした。この端末には記録しています（次の操作で再送します）',denied:'同期先に入れません（同期リンクを確認してください）。この端末だけに記録しています'}[st]||'';
}
function setSync(st){SY.state=st;const el=document.getElementById('sync');if(el){el.textContent=syncText(st);el.dataset.st=st}}
function merge(a,b){
 if(a.e!==b.e)return a.e>b.e?{h:{...a.h},e:a.e,g:a.g||0}:{h:{...b.h},e:b.e,g:b.g||0};
 const h={...a.h};
 for(const k of Object.keys(b.h)){const x=h[k],y=b.h[k];if(!x||y[0]>x[0]||(y[0]===x[0]&&y[3]>x[3]))h[k]=y}
 return{h,e:a.e,g:Math.max(a.g||0,b.g||0)};
}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const keepLocal=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(err){}};
/* 同期先の記録を取り込む。変わったときだけ画面を描き直す（解答中の画面は乱さない） */
function adopt(remote){const m=merge(S,remote);if(same(m,S))return;S=m;keepLocal();if(view==='home')home()}
function pushSoon(){if(!SY.mode)return;SY.dirty=true;clearTimeout(SY.timer);SY.timer=setTimeout(flush,1200)}
async function gasCall(body){
 const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),15000);
 try{
  const payload=gasFmt==='gta6'?{marks:toMarks(body||S)}:body;
  const opt=body?{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:ctl.signal}:{cache:'no-store',signal:ctl.signal};
  const r=await fetch(gasUrl,opt);
  const j=await r.json();
  if(!j||typeof j!=='object')throw{code:'error'};
  if(j.error)throw{code:j.error==='key'?'denied':'error'};
  return gasFmt==='gta6'?fromMarks(j.marks):clean(j);
 }finally{clearTimeout(t)}
}
async function flush(){
 if(!SY.mode||SY.busy||!SY.dirty)return;
 SY.busy=true;SY.dirty=false;setSync('saving');
 try{
  if(SY.mode==='db')await SY.ref.set({v:1,h:S.h,e:S.e});
  else adopt(await gasCall({h:S.h,e:S.e,g:S.g||0}));
  SY.retry=0;setSync('on');
 }catch(err){
  const code=err&&err.code;
  if(SY.mode==='db'&&code==='unavailable'&&SY.retry<1){SY.retry++;SY.dirty=true;setTimeout(flush,1500+Math.random()*1500)}
  else if(code==='denied'||code==='invalid_argument'||code==='not_granted'||code==='revoked'||code==='capability_disabled'||code==='capability_removed'){SY.mode=null;SY.ref=null;setSync('denied')}
  else{SY.dirty=true;setSync('error')}
 }finally{SY.busy=false;if(SY.dirty&&SY.mode&&SY.state!=='error')flush()}
}
async function gasPull(){
 if(SY.mode!=='gas'||SY.busy)return;
 if(SY.dirty){flush();return}
 SY.busy=true;
 try{
  const remote=await gasCall(null);
  adopt(remote);
  if(!same({h:S.h,e:S.e},{h:remote.h,e:remote.e}))SY.dirty=true;
  setSync('on');
 }catch(err){if(err&&err.code==='denied'){SY.mode=null;setSync('denied')}else setSync('error')}
 finally{SY.busy=false;if(SY.dirty&&SY.mode)flush()}
}
async function initDb(C){
 setSync('connecting');
 try{
  const [db,user]=await Promise.all([C.use('db'),C.use('user')]);
  const uid=user?await user.id():null;
  if(!db||!uid){setSync('local');return}
  const ref=db.doc('data/users/'+uid+'/progress');
  const slow=setTimeout(()=>{if(SY.state==='connecting')setSync('slow')},10000);
  const snap=await ref.get();
  clearTimeout(slow);
  const remote=snap.exists?clean(snap.data()):{h:{},e:0};
  adopt(remote);
  SY.mode='db';SY.ref=ref;setSync('on');
  if(!snap.exists||!same(S,remote))pushSoon();
  /* 他の端末での解答を受け取る（ここからは書き込まない） */
  ref.onSnapshot(s=>{if(s.exists&&!s.metadata.hasPendingWrites)adopt(clean(s.data()))},()=>{SY.mode=null;SY.ref=null;setSync('error')});
 }catch(err){setSync('error')}
}
function initSync(){
 const C=window.claude;
 if(C&&typeof C.use==='function'){initDb(C);return}
 if(!gasUrl)return;
 SY.mode='gas';setSync('connecting');gasPull();
 /* アプリに戻ってきたとき・通信が戻ったときに他の端末の記録を取りに行く */
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)gasPull()});
 window.addEventListener('online',()=>gasPull());
}
function stopSync(){
 try{if(gasFmt==='gta6')localStorage.setItem(LS_OFF,'1');else localStorage.removeItem(LS_SYNC)}catch(err){}
 gasUrl='';SY.mode=null;SY.dirty=false;clearTimeout(SY.timer);setSync('local');
}
/* CSPでインラインstyle属性を禁じているため、幅はCSSOM経由で設定する */
const paint=()=>app.querySelectorAll('[data-w]').forEach(e=>{const w=Math.max(0,Math.min(100,Number(e.dataset.w)||0));e.style.width=w+'%'});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ids=Q.map((_,i)=>i);
const byCh=n=>ids.filter(i=>Q[i][0]===n);
const KEYS=['A','B','C','D'];
const EXAM_START=new Date(2027,1,1);
let sess=null,timer=null;

function record(id,ok){const o=S.h[id]||[0,0,0,0];const h=[o[0]+1,o[1]+(ok?1:0),ok?0:1,Math.floor(Date.now()/1000)];S.h[id]=h}
function stat(n){const list=n?byCh(n):ids;let seen=0,okNow=0,tries=0,hits=0;list.forEach(i=>{const h=S.h[i];if(h){seen++;tries+=h[0];hits+=h[1];if(!h[2])okNow++}});return{total:list.length,seen,okNow,tries,hits}}
const weak=()=>ids.filter(i=>S.h[i]&&S.h[i][2]===1);

function home(){
 stopTimer();sess=null;view='home';
 const all=stat();
 const days=Math.ceil((EXAM_START-new Date())/864e5);
 const acc=all.tries?Math.round(all.hits/all.tries*100)+'%':'—';
 const w=weak().length;
 app.innerHTML=`
 <header class="band cover"><div class="wrap">
  <div>
   <div class="brand">
    <svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="37" fill="none" stroke="#e0bd66" stroke-width="2.5"/><circle cx="40" cy="40" r="30" fill="none" stroke="#e0bd66" stroke-width="1" stroke-dasharray="2 3"/>${[[40,20],[24,34],[56,34],[30,54],[50,54],[40,40]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#e0bd66"/>`).join('')}<path d="M40 20L24 34L30 54L50 54L56 34Z M40 20L40 40 M24 34L40 40L56 34 M30 54L40 40L50 54" fill="none" stroke="#e0bd66" stroke-width="1.6"/></svg>
    <h1>生成AIパスポート<br>対策帳</h1>
   </div>
   <p class="sub">2027年2月試験から適用される新シラバスの5章に沿ったオリジナル問題、全${Q.length}問。章をクリアするたびに査証欄へスタンプが押されます。</p>
   <p class="syncline" id="sync" data-st="${SY.state}">${esc(syncText(SY.state))}</p>
  </div>
  <div class="figs">
   <div><b>${days>0?days+'日':'受験期間中'}</b><span>受験期間の開始まで</span></div>
   <div><b>${all.okNow}/${Q.length}</b><span>直近で正解した問題</span></div>
   <div><b>${acc}</b><span>累計の正答率</span></div>
  </div>
 </div></header>
 <section class="band visa"><div class="wrap">
  <div class="vhead"><h2>査証欄</h2><span class="note">スタンプを押すと、その章の問題をすべて解きます。直近の正解が8割に達した章に「合格」印が押されます（このアプリ独自の目安）。</span></div>
  <div class="stamps">${CH.map(c=>{const s=stat(c.n);const p=Math.round(s.okNow/s.total*100);return `<button class="stamp${s.seen?'':' fresh'}  c${c.n}" data-ch="${c.n}" aria-label="第${c.n}章 ${esc(c.t)} を解く">
   ${p>=80?'<span class="pass">合格</span>':''}
   <span class="no">第${c.n}章</span><span class="nm">${esc(c.t)}</span>
   <span class="pct">${s.seen?p:'—'}<small>${s.seen?'%':''}</small></span>
   <span class="meter"><i data-w="${p}"></i></span>
   <span class="cnt">${s.seen?`${s.okNow}/${s.total}問 正解・${s.seen}問 解答済み`:`未着手・全${s.total}問`}</span>
  </button>`}).join('')}</div>
 </div></section>
 <section class="band"><div class="wrap">
  <h2>演習を選ぶ</h2>
  <div class="modes">
   <button class="mode" data-m="rand"><b>ランダム10問</b><span>全章から10問。すきま時間に。</span></button>
   <button class="mode" data-m="weak" ${w?'':'disabled'}><b>弱点復習（${w}問）</b><span>直近で間違えた問題だけを解き直す。</span></button>
   <button class="mode" data-m="exam"><b>模擬試験 60問・60分</b><span>各章12問。解答と解説は提出後に表示。</span></button>
   <button class="mode" data-m="all"><b>全問ランダム</b><span>全${Q.length}問を順不同で。</span></button>
  </div>
 </div></section>
 <footer class="band foot"><div class="wrap">
  <p>問題はこのアプリのために作ったオリジナル問題で、過去問ではありません。章立ては2027年2月試験から適用の新シラバスに合わせていますが、公式シラバスの全項目を網羅してはいません。</p>
  <p>試験の形式（60問・60分、四肢択一、オンライン受験）と日程（受験期間 2027年2月1日〜28日、申込は1月31日まで）は解説記事等の記載によるものです。受験前に必ず<a href="https://guga.or.jp/" rel="noopener noreferrer">GUGA（生成AI活用普及協会）の公式サイト</a>で最新情報を確認してください。本アプリは非公式です。</p>
  <p>${SY.mode==='db'?'学習記録はあなたの claude.ai アカウントの非公開領域に保存され、同じアカウントの別の端末と同期されます。':SY.mode==='gas'?(gasFmt==='gta6'?'学習記録は、GTA6攻略ノートと同じ同期先（あなたの Google ドライブのスプレッドシート）にも保存され、GTA6の同期を設定した別の端末と自動で合わせます。':'学習記録はあなたの Google ドライブのスプレッドシート「生成AIパスポート対策帳 同期データ」にも保存され、同期リンクを開いた別の端末と自動で合わせます。'):'学習記録はこの端末の中だけに保存されています。この端末で GTA6攻略ノートの同期を設定すると、対策帳も自動で同期されます。'}</p>
  <p class="acts"><button class="btn sub2 small" id="reset">記録を消去</button>${SY.mode==='gas'?' <button class="btn sub2 small" id="syncoff">この端末の同期をやめる</button>':''}</p>
  <details><summary>ホーム画面に置くには</summary>
   <p>Android：Chrome でこのページを開き、右上の︙ →「アプリをインストール」または「ホーム画面に追加」。</p>
   <p>iPhone・iPad：Safari でこのページを開き、共有ボタン →「ホーム画面に追加」。</p>
  </details>
 </div></footer>`;
 app.querySelectorAll('.stamp').forEach(b=>b.onclick=()=>start('ch',shuffle(byCh(+b.dataset.ch)),'第'+b.dataset.ch+'章'));
 app.querySelectorAll('.mode').forEach(b=>b.onclick=()=>{const m=b.dataset.m;
  if(m==='rand')start('rand',shuffle(ids).slice(0,10),'ランダム10問');
  if(m==='weak')start('weak',shuffle(weak()),'弱点復習');
  if(m==='all')start('all',shuffle(ids),'全問ランダム');
  if(m==='exam')start('exam',shuffle(CH.flatMap(c=>shuffle(byCh(c.n)).slice(0,12))),'模擬試験');
 });
 const r=document.getElementById('reset');let armed=false;
 r.onclick=()=>{if(!armed){armed=true;r.textContent='もう一度押すと消去します';return}S={h:{},e:Date.now(),g:Math.min((S.g||0)+1,89)};save();home()};
 const so=document.getElementById('syncoff');let soArmed=false;
 if(so)so.onclick=()=>{if(!soArmed){soArmed=true;so.textContent='もう一度押すと同期をやめます';return}stopSync();home()};
 paint();window.scrollTo(0,0);
}

function start(mode,list,label){
 if(!list.length)return;
 sess={mode,label,list,i:0,picks:list.map(()=>null),orders:list.map(()=>shuffle([0,1,2,3])),done:list.map(()=>false),exam:mode==='exam',end:mode==='exam'?Date.now()+3600e3:0};
 if(sess.exam)startTimer();
 quiz();
}
function startTimer(){stopTimer();timer=setInterval(()=>{const el=document.getElementById('tm');const left=sess.end-Date.now();if(left<=0){finish();return}if(el)el.textContent=fmt(left)},1000)}
function stopTimer(){if(timer){clearInterval(timer);timer=null}}
const fmt=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return `残り ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};

function quiz(){
 view='quiz';
 const s=sess,id=s.list[s.i],q=Q[id],c=CH[q[0]-1],ord=s.orders[s.i],pick=s.picks[s.i],shown=!s.exam&&s.done[s.i];
 const answered=s.picks.filter(p=>p!==null).length;
 app.innerHTML=`
 <div class="qbar band"><div class="wrap">
  <button class="ghost" id="quit">${s.exam?'中断':'ホーム'}</button>
  <span class="ttl">${esc(s.label)}　${s.i+1}/${s.list.length}</span>
  <span class="bar"><i data-w="${(s.exam?answered:s.i+(shown?1:0))/s.list.length*100}"></i></span>
  ${s.exam?`<span class="tm" id="tm">${fmt(s.end-Date.now())}</span>`:''}
 </div></div>
 <section class="band"><div class="qzone c${c.n}">
  <span class="chip">第${c.n}章 ${esc(c.t)}</span>
  <h2 class="qtext">${esc(q[1])}</h2>
  <ol class="opts">${ord.map((o,k)=>{let cls='';if(shown){if(o===0)cls='ok';else if(o===pick)cls='ng'}else if(pick===o)cls='sel';return `<li><button class="opt ${cls}" data-o="${o}" ${shown?'disabled':''}><span class="k">${KEYS[k]}</span><span>${esc(q[2][o])}</span></button></li>`}).join('')}</ol>
  ${shown?`<div class="fb ${pick===0?'cok':'cng'}"><b>${pick===0?'正解':'不正解'}</b>${pick===0?'':`<p>正解は「${esc(q[2][0])}」</p>`}<p>${esc(q[3])}</p></div>`:''}
  <div class="nav">
   ${s.exam?`<button class="btn sub2" id="prev" ${s.i?'':'disabled'}>前へ</button>`:'<span></span>'}
   ${s.exam?(s.i<s.list.length-1?'<button class="btn" id="next">次へ</button>':`<button class="btn" id="submit">提出する（${answered}/${s.list.length}問 解答）</button>`):(shown?`<button class="btn" id="next">${s.i<s.list.length-1?'次の問題':'結果を見る'}</button>`:'')}
  </div>
  ${s.exam?`<div class="dots">${s.list.map((_,k)=>`<button data-j="${k}" class="${s.picks[k]!==null?'on':''} ${k===s.i?'cur':''}" aria-label="${k+1}問目へ">${k+1}</button>`).join('')}</div>
  ${s.i<s.list.length-1?`<div class="nav"><span></span><button class="btn sub2" id="submit">提出する（${answered}/${s.list.length}問 解答）</button></div>`:''}`:''}
 </div></section>`;
 app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>choose(+b.dataset.o));
 const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};
 on('quit',()=>{if(s.exam&&!s.confirmQuit){s.confirmQuit=1;document.getElementById('quit').textContent='本当に中断する';return}home()});
 on('next',next);
 on('prev',()=>{s.i--;quiz()});
 let armed=false;
 app.querySelectorAll('#submit').forEach(b=>b.onclick=()=>{const left=s.picks.filter(p=>p===null).length;if(left&&!armed){armed=true;b.textContent=`未解答が${left}問あります。もう一度押すと提出`;return}finish()});
 app.querySelectorAll('.dots button').forEach(b=>b.onclick=()=>{s.i=+b.dataset.j;quiz()});
 paint();window.scrollTo(0,0);
}
function choose(o){
 const s=sess;
 if(s.exam){s.picks[s.i]=o;quiz();return}
 if(s.done[s.i])return;
 s.picks[s.i]=o;s.done[s.i]=true;record(s.list[s.i],o===0);save();quiz();
 const fb=app.querySelector('.fb');if(fb)fb.scrollIntoView({block:'nearest',behavior:'smooth'});
}
function next(){const s=sess;if(s.i<s.list.length-1){s.i++;quiz()}else finish()}

function finish(){
 const s=sess;stopTimer();view='result';
 if(s.exam){s.list.forEach((id,k)=>{if(s.picks[k]!==null)record(id,s.picks[k]===0);else record(id,false)});save()}
 const n=s.list.length,ok=s.picks.filter(p=>p===0).length,pct=Math.round(ok/n*100);
 const rows=CH.map(c=>{const ks=s.list.map((id,k)=>k).filter(k=>Q[s.list[k]][0]===c.n);if(!ks.length)return '';const o=ks.filter(k=>s.picks[k]===0).length;return `<div class="row"><span>第${c.n}章 ${esc(c.t)}</span><span class="meter"><i data-w="${o/ks.length*100}"></i></span><b>${o}/${ks.length}</b></div>`}).join('');
 const wrong=s.list.map((id,k)=>({id,k})).filter(x=>s.picks[x.k]!==0);
 app.innerHTML=`
 <header class="band cover"><div class="wrap score">
  <div><p class="sub lead">${esc(s.label)}の結果</p><div class="big">${pct}<small>%</small></div><p class="sub">${n}問中 ${ok}問 正解</p></div>
  <div class="rows">${rows}</div>
 </div></header>
 <section class="band"><div class="wrap">
  <div class="nav top">
   <button class="btn" id="home">ホームへ</button>
   ${wrong.length?`<button class="btn sub2" id="again">間違えた${wrong.length}問を解き直す</button>`:''}
  </div>
  ${wrong.length?`<h2 class="mt">間違えた問題と解説</h2><div class="rev">${wrong.map(x=>{const q=Q[x.id],c=CH[q[0]-1],p=s.picks[x.k];return `<article class="c${c.n}"><span class="chip">第${c.n}章</span><h3>${esc(q[1])}</h3><p class="y">あなたの解答：${p===null?'未解答':esc(q[2][p])}</p><p class="a">正解：${esc(q[2][0])}</p><p>${esc(q[3])}</p></article>`}).join('')}</div>`:'<h2 class="mt">全問正解です。</h2>'}
 </div></section>`;
 document.getElementById('home').onclick=home;
 const a=document.getElementById('again');if(a)a.onclick=()=>start('weak',shuffle(wrong.map(x=>x.id)),'解き直し');
 paint();window.scrollTo(0,0);
}

document.addEventListener('keydown',e=>{
 if(!sess||e.target.closest('input,textarea'))return;
 const n='1234'.indexOf(e.key);const ab='abcd'.indexOf(e.key.toLowerCase());const k=n>=0?n:ab;
 if(k>=0&&!(!sess.exam&&sess.done[sess.i])){choose(sess.orders[sess.i][k]);return}
 if(e.key==='Enter'||e.key==='ArrowRight'){const b=document.getElementById('next');if(b){e.preventDefault();b.click()}}
 if(e.key==='ArrowLeft'&&sess.exam){const b=document.getElementById('prev');if(b&&!b.disabled)b.click()}
});

home();
initSync();
if('serviceWorker' in navigator&&location.protocol==='https:'&&!window.claude)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
