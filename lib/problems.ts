import { Category } from './types';

export const categories: Category[] = [
  {
    id: 'variables-operators-control',
    name: '変数・演算子・制御構文',
    description: 'PHPの基本的な変数、演算子、条件分岐、ループについて学びます',
    colorClass: 'text-blue-700',
    headerBg: 'bg-blue-600',
    problems: [
      {
        id: 1,
        title: '変数の型と型変換',
        difficulty: 'easy',
        description: `PHPの基本データ型（integer, float, string, boolean, null）の変数を宣言し、
gettype() と var_dump() で型情報を確認してください。
また、以下の型変換を行い結果を出力してください：
  - 文字列 "3.14" を float に変換
  - 整数 0 を boolean に変換
  - null を string に変換`,
        hints: ['var_dump() は型と値を同時に表示します', '(float), (bool), (string) でキャスト可能'],
        referenceAnswer: `<?php
$i = 42;
$f = 3.14;
$s = "Hello";
$b = true;
$n = null;

var_dump($i);  // int(42)
var_dump($f);  // float(3.14)
var_dump($s);  // string(5) "Hello"
var_dump($b);  // bool(true)
var_dump($n);  // NULL

// 型変換
$floatVal = (float)"3.14";
var_dump($floatVal);  // float(3.14)

$boolVal = (bool)0;
var_dump($boolVal);   // bool(false)

$strVal = (string)null;
var_dump($strVal);    // string(0) ""`,
      },
      {
        id: 2,
        title: '厳密比較（== vs ===）',
        difficulty: 'easy',
        description: `== (緩やかな比較) と === (厳密な比較) の違いを示すコードを書いてください。
以下の組み合わせで両方の演算子を使い、結果と理由をコメントで説明してください：
  - 0 と false
  - "" と false
  - "1" と 1
  - null と ""`,
        hints: ['== は型変換を行ってから比較します', '=== は型と値の両方が一致する場合のみ true'],
        referenceAnswer: `<?php
// == （型変換あり）
var_dump(0 == false);   // true  ：0はfalseに変換される
var_dump("" == false);  // true  ：空文字はfalseに変換される
var_dump("1" == 1);     // true  ："1"は数値1に変換される
var_dump(null == "");   // true  ：両方ともfalsyな値

echo "---\\n";

// === （型変換なし：型も一致が必要）
var_dump(0 === false);   // false：int vs bool
var_dump("" === false);  // false：string vs bool
var_dump("1" === 1);     // false：string vs int
var_dump(null === "");   // false：null vs string`,
      },
      {
        id: 3,
        title: '三項演算子とNull合体演算子',
        difficulty: 'easy',
        description: `① $age = 17 に対して三項演算子で「成人」または「未成年」を出力してください。
② $_GET['name'] がセットされていなければ "ゲスト" を使うNull合体演算子のコードを書いてください。
③ Null合体演算子を連鎖させて、$_GET['nickname'] → $_GET['name'] → "名無し" の順で取得してください。`,
        hints: ['三項演算子: 条件 ? 真の値 : 偽の値', 'Null合体演算子: $a ?? $b（$aがnullまたは未定義なら$b）'],
        referenceAnswer: `<?php
$age = 17;

// ① 三項演算子
$status = ($age >= 18) ? "成人" : "未成年";
echo $status . "\\n";  // 未成年

// ② Null合体演算子
$_GET = [];  // テスト用に空に設定
$name = $_GET['name'] ?? "ゲスト";
echo "こんにちは、{$name}さん\\n";  // こんにちは、ゲストさん

// ③ Null合体の連鎖
$nickname = $_GET['nickname'] ?? $_GET['name'] ?? "名無し";
echo $nickname . "\\n";  // 名無し

// 短縮三項演算子（Elvis演算子）
$value = "" ?: "デフォルト";
echo $value . "\\n";  // デフォルト（空文字はfalsyなのでデフォルト値になる）`,
      },
      {
        id: 4,
        title: 'for文とbreak/continue',
        difficulty: 'easy',
        description: `for 文を使って 1 から 20 までの整数を出力するコードを書いてください。
ただし以下の条件を満たしてください：
  - 3 の倍数はスキップ（continue を使用）
  - 15 に達したらループを終了（break を使用）し「15に到達したので終了」と表示`,
        hints: ['continue はループの次のイテレーションへスキップ', 'break はループ全体を終了'],
        referenceAnswer: `<?php
for ($i = 1; $i <= 20; $i++) {
    if ($i === 15) {
        echo "15に到達したので終了します\\n";
        break;
    }
    if ($i % 3 === 0) {
        continue;  // 3の倍数はスキップ
    }
    echo $i . "\\n";
}
// 出力: 1, 2, 4, 5, 7, 8, 10, 11, 13, 14, 15に到達...`,
      },
      {
        id: 5,
        title: 'foreach文と配列の反復',
        difficulty: 'easy',
        description: `果物の配列 ['apple', 'banana', 'cherry', 'date', 'elderberry'] を foreach 文で反復し、
「0: apple」「1: banana」のようにインデックスと値をセットで出力してください。
さらに、連想配列 ['name' => '田中', 'age' => 30, 'city' => '東京'] も同様に「key: value」形式で出力してください。`,
        hints: ['foreach ($array as $key => $value) でキーと値を同時に取得', '連想配列のキーは文字列'],
        referenceAnswer: `<?php
$fruits = ['apple', 'banana', 'cherry', 'date', 'elderberry'];

foreach ($fruits as $index => $fruit) {
    echo "{$index}: {$fruit}\\n";
}
// 0: apple
// 1: banana
// 2: cherry
// 3: date
// 4: elderberry

echo "---\\n";

$person = ['name' => '田中', 'age' => 30, 'city' => '東京'];
foreach ($person as $key => $value) {
    echo "{$key}: {$value}\\n";
}
// name: 田中
// age: 30
// city: 東京`,
      },
      {
        id: 6,
        title: 'while文でフィボナッチ数列',
        difficulty: 'medium',
        description: `while 文を使って、値が 100 以下のフィボナッチ数列を出力してください。
（0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89）
また、do-while 文を使って 1〜5 の数字を出力するコードも書いてください。`,
        hints: ['フィボナッチ: 前の2つの値の和', 'do-while はループ本体を少なくとも1回実行する'],
        referenceAnswer: `<?php
// while でフィボナッチ数列
$a = 0;
$b = 1;

while ($a <= 100) {
    echo $a . "\\n";
    [$a, $b] = [$b, $a + $b];
}
// 出力: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89

echo "---\\n";

// do-while: 条件に関わらず最低1回実行
$i = 1;
do {
    echo $i . "\\n";
    $i++;
} while ($i <= 5);
// 出力: 1, 2, 3, 4, 5`,
      },
      {
        id: 7,
        title: 'match式と曜日判定',
        difficulty: 'medium',
        description: `整数 $day（1〜7）を受け取り、match 式を使って曜日名（月曜〜日曜）を返す関数
getDayName(int $day): string を書いてください。
1〜7 以外の値には InvalidArgumentException をスローしてください。
getDayName(3) と getDayName(8) を呼び出して動作を確認してください。`,
        hints: ['match は switch よりも厳密（===比較）', 'default => throw new \\Exception(...) が使えます'],
        referenceAnswer: `<?php
function getDayName(int $day): string
{
    return match($day) {
        1 => "月曜日",
        2 => "火曜日",
        3 => "水曜日",
        4 => "木曜日",
        5 => "金曜日",
        6 => "土曜日",
        7 => "日曜日",
        default => throw new \\InvalidArgumentException("無効な曜日: {$day}"),
    };
}

echo getDayName(3) . "\\n";  // 水曜日
echo getDayName(7) . "\\n";  // 日曜日

try {
    echo getDayName(8) . "\\n";
} catch (\\InvalidArgumentException $e) {
    echo $e->getMessage() . "\\n";  // 無効な曜日: 8
}`,
      },
      {
        id: 8,
        title: '論理演算子とビット演算',
        difficulty: 'medium',
        description: `① $age >= 18 かつ $isMember === true の場合にアクセス可能とする条件式を書いてください。
② $role が "admin" または "moderator" の場合に特権ありとする条件式を書いてください。
③ ビット演算子（&, |, ^, <<, >>）を使った計算例を、各演算子の結果をコメントで示しながら書いてください。`,
        hints: ['論理AND: &&, 論理OR: ||', 'decbin() で2進数文字列に変換できます'],
        referenceAnswer: `<?php
// ① 論理AND
$age = 20;
$isMember = true;
$canAccess = ($age >= 18) && $isMember;
var_dump($canAccess);  // bool(true)

// ② 論理OR
$role = "admin";
$isPrivileged = ($role === "admin") || ($role === "moderator");
var_dump($isPrivileged);  // bool(true)

// ③ ビット演算
$a = 0b1010;  // 10
$b = 0b1100;  // 12

echo decbin($a & $b) . "\\n";  // 1000  (AND: 共通のビット)
echo decbin($a | $b) . "\\n";  // 1110  (OR: どちらかのビット)
echo decbin($a ^ $b) . "\\n";  // 0110  (XOR: 片方だけのビット)
echo ($a << 1) . "\\n";        // 20    (左シフト: 2倍)
echo ($a >> 1) . "\\n";        // 5     (右シフト: 1/2)`,
      },
      {
        id: 9,
        title: '文字列演算子と数値演算',
        difficulty: 'easy',
        description: `① 文字列連結演算子(.) と sprintf() を使って「名前: 山田太郎, 年齢: 30歳」という文字列を2通りの方法で作成してください。
② 算術演算子（+, -, *, /, %, **）をすべて使ったサンプルを書いてください。
③ intdiv() と fmod() の違いを示してください。`,
        hints: ['sprintf() は printf のPHP版', 'intdiv() は整数除算（小数部分を切り捨て）'],
        referenceAnswer: `<?php
// ① 文字列演算
$name = "山田太郎";
$age = 30;

// 連結演算子
$info1 = "名前: " . $name . ", 年齢: " . $age . "歳";
echo $info1 . "\\n";

// sprintf
$info2 = sprintf("名前: %s, 年齢: %d歳", $name, $age);
echo $info2 . "\\n";

// ② 算術演算子
echo 10 + 3 . "\\n";   // 13（加算）
echo 10 - 3 . "\\n";   // 7 （減算）
echo 10 * 3 . "\\n";   // 30（乗算）
echo 10 / 3 . "\\n";   // 3.3333...（除算）
echo 10 % 3 . "\\n";   // 1 （剰余）
echo 2 ** 10 . "\\n";  // 1024（べき乗）

// ③ intdiv と fmod
echo intdiv(10, 3) . "\\n";    // 3   （整数除算）
echo fmod(10.5, 3.2) . "\\n";  // 0.9 （浮動小数点剰余）`,
      },
      {
        id: 10,
        title: 'スペースシップ演算子とカスタムソート',
        difficulty: 'medium',
        description: `スペースシップ演算子 <=> を使って usort() でカスタムソートを実装してください：
  ① 整数配列 [3, 1, 4, 1, 5, 9, 2, 6] を降順にソート
  ② 文字列配列を文字列の長さでソート
  ③ 連想配列をageキーで昇順ソートし、age が同じ場合は name のアルファベット順`,
        hints: ['<=> は 左<右なら-1, 等しければ0, 左>右なら1を返す', 'usort($array, fn($a,$b) => ...) の形式'],
        referenceAnswer: `<?php
// ① 降順ソート
$numbers = [3, 1, 4, 1, 5, 9, 2, 6];
usort($numbers, fn($a, $b) => $b <=> $a);
echo implode(", ", $numbers) . "\\n";
// 9, 6, 5, 4, 3, 2, 1, 1

// ② 文字列長でソート
$words = ["banana", "fig", "apple", "elderberry", "kiwi"];
usort($words, fn($a, $b) => strlen($a) <=> strlen($b));
echo implode(", ", $words) . "\\n";
// fig, kiwi, apple, banana, elderberry

// ③ 複合条件ソート
$people = [
    ['name' => '鈴木', 'age' => 30],
    ['name' => '田中', 'age' => 25],
    ['name' => '佐藤', 'age' => 30],
    ['name' => '伊藤', 'age' => 25],
];
usort($people, fn($a, $b) =>
    $a['age'] <=> $b['age'] ?: $a['name'] <=> $b['name']
);
foreach ($people as $p) {
    echo "{$p['name']}: {$p['age']}歳\\n";
}`,
      },
    ],
  },

  {
    id: 'functions-arrays-strings',
    name: '関数・配列・文字列操作',
    description: '関数の定義、配列の操作、文字列処理の基礎と応用を学びます',
    colorClass: 'text-green-700',
    headerBg: 'bg-green-600',
    problems: [
      {
        id: 1,
        title: '関数の定義と型宣言',
        difficulty: 'easy',
        description: `以下の関数を型宣言（引数・戻り値）付きで実装してください：
  ① calcBMI(float $weight, float $height): float — BMI（体重kg ÷ 身長m²）を計算
  ② classify(float $bmi): string — BMI値から「低体重」「普通体重」「肥満(1度)」「肥満(2度以上)」を返す
  （低体重: <18.5、普通: 18.5-24.9、肥満1度: 25-29.9、肥満2度以上: ≥30）`,
        hints: ['引数と戻り値の型宣言: function foo(int $a): string', 'match(true) で範囲条件を書けます'],
        referenceAnswer: `<?php
function calcBMI(float $weight, float $height): float
{
    return $weight / ($height ** 2);
}

function classify(float $bmi): string
{
    return match(true) {
        $bmi < 18.5  => "低体重",
        $bmi < 25.0  => "普通体重",
        $bmi < 30.0  => "肥満(1度)",
        default      => "肥満(2度以上)",
    };
}

$bmi = calcBMI(70, 1.75);
echo round($bmi, 1) . "\\n";    // 22.9
echo classify($bmi) . "\\n";    // 普通体重

$bmi2 = calcBMI(50, 1.70);
echo round($bmi2, 1) . "\\n";   // 17.3
echo classify($bmi2) . "\\n";   // 低体重`,
      },
      {
        id: 2,
        title: '可変長引数とアンパック',
        difficulty: 'easy',
        description: `可変長引数 ...$args を使って以下を実装してください：
  ① sum(int ...$numbers): int — 任意個数の整数の合計
  ② average(float ...$nums): float — 平均値（0個の場合は 0.0 を返す）
  ③ 配列 [5, 10, 15, 20] をスプレッド演算子でアンパックして関数に渡す`,
        hints: ['...$nums で可変長引数を受け取る', '...$array で配列をアンパックして引数として渡す'],
        referenceAnswer: `<?php
function sum(int ...$numbers): int
{
    return array_sum($numbers);
}

function average(float ...$nums): float
{
    if (count($nums) === 0) return 0.0;
    return array_sum($nums) / count($nums);
}

echo sum(1, 2, 3, 4, 5) . "\\n";   // 15
echo average(10, 20, 30) . "\\n";   // 20

// 配列をアンパック
$data = [5, 10, 15, 20];
echo sum(...$data) . "\\n";         // 50
echo average(...$data) . "\\n";     // 12.5`,
      },
      {
        id: 3,
        title: 'array_map / array_filter / array_reduce',
        difficulty: 'medium',
        description: `整数配列 [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] に対して：
  ① array_map で各要素を2乗した配列を作成
  ② array_filter で偶数のみを抽出（array_values でインデックスをリセット）
  ③ array_reduce で合計を計算
  ④ 上記を組み合わせて「偶数の2乗の合計」を一行で計算`,
        hints: ['array_filter の結果はキーが保持されるので array_values でリセット', 'array_reduce($arr, fn($carry, $item) => ..., $initialValue)'],
        referenceAnswer: `<?php
$numbers = range(1, 10);

// ① array_map: 2乗
$squared = array_map(fn($n) => $n ** 2, $numbers);
echo implode(", ", $squared) . "\\n";
// 1, 4, 9, 16, 25, 36, 49, 64, 81, 100

// ② array_filter: 偶数のみ
$evens = array_values(array_filter($numbers, fn($n) => $n % 2 === 0));
echo implode(", ", $evens) . "\\n";
// 2, 4, 6, 8, 10

// ③ array_reduce: 合計
$total = array_reduce($numbers, fn($carry, $item) => $carry + $item, 0);
echo $total . "\\n";  // 55

// ④ 組み合わせ: 偶数の2乗の合計
$result = array_reduce(
    array_map(fn($n) => $n ** 2, array_filter($numbers, fn($n) => $n % 2 === 0)),
    fn($carry, $item) => $carry + $item,
    0
);
echo $result . "\\n";  // 220`,
      },
      {
        id: 4,
        title: '配列の追加・削除・検索',
        difficulty: 'easy',
        description: `以下の配列操作をすべて実装してください：
  ① array_push / [] で末尾追加、array_unshift で先頭追加
  ② array_pop で末尾削除、array_shift で先頭削除（削除した値を表示）
  ③ array_search で値の位置検索、in_array で存在確認
  ④ array_unique で重複配列から一意の値を取得`,
        hints: ['array_pop と array_shift は削除した値を返す', 'array_search は見つからない場合 false を返す'],
        referenceAnswer: `<?php
$fruits = ['banana', 'cherry'];

// ① 追加
array_push($fruits, 'date');
$fruits[] = 'elderberry';
array_unshift($fruits, 'apple');
print_r($fruits);
// [apple, banana, cherry, date, elderberry]

// ② 削除
$last  = array_pop($fruits);
$first = array_shift($fruits);
echo "削除: 先頭={$first}, 末尾={$last}\\n";

// ③ 検索
$pos = array_search('cherry', $fruits);
echo "cherry は {$pos} 番目\\n";  // 1
var_dump(in_array('banana', $fruits));  // bool(true)

// ④ 重複除去
$dupes  = [1, 2, 2, 3, 3, 3, 4];
$unique = array_unique($dupes);
echo implode(", ", $unique) . "\\n";  // 1, 2, 3, 4`,
      },
      {
        id: 5,
        title: '連想配列の操作',
        difficulty: 'medium',
        description: `以下の連想配列操作を実装してください：
  ① array_keys / array_values でキーと値を取得
  ② array_merge で2つの配列をマージ（重複キーの挙動を確認）
  ③ 2次元配列から array_column で特定カラムを抽出し、IDをキーにした連想配列を作成
  ④ array_combine でキー配列と値配列から連想配列を作成`,
        hints: ['array_merge は後者のキーが優先される', 'array_column($array, $valueKey, $indexKey) でインデックスキーを指定できる'],
        referenceAnswer: `<?php
$user = ['name' => '山田太郎', 'age' => 30, 'email' => 'yamada@example.com'];

// ① キーと値
echo implode(", ", array_keys($user)) . "\\n";
echo implode(", ", array_values($user)) . "\\n";

// ② マージ（後者のageが優先）
$extra  = ['role' => 'admin', 'age' => 31];
$merged = array_merge($user, $extra);
print_r($merged);

// ③ array_column
$users = [
    ['id' => 1, 'name' => '田中', 'age' => 25],
    ['id' => 2, 'name' => '鈴木', 'age' => 30],
    ['id' => 3, 'name' => '佐藤', 'age' => 35],
];
$names    = array_column($users, 'name');
echo implode(", ", $names) . "\\n";  // 田中, 鈴木, 佐藤

$nameById = array_column($users, 'name', 'id');
echo $nameById[2] . "\\n";  // 鈴木

// ④ array_combine
$keys    = ['a', 'b', 'c'];
$values  = [1, 2, 3];
$combined = array_combine($keys, $values);
print_r($combined);  // [a=>1, b=>2, c=>3]`,
      },
      {
        id: 6,
        title: '多次元配列のフィルタ・ソート・集計',
        difficulty: 'medium',
        description: `以下の商品データ（多次元配列）を操作するコードを書いてください：
  ① カテゴリが "food" の商品のみ抽出
  ② 価格で降順ソート
  ③ array_column と array_sum を組み合わせて合計金額を計算
$products = [
  ['id'=>1,'name'=>'りんご','price'=>150,'category'=>'food'],
  ['id'=>2,'name'=>'ノート','price'=>200,'category'=>'stationery'],
  ['id'=>3,'name'=>'みかん','price'=>100,'category'=>'food'],
  ['id'=>4,'name'=>'バナナ','price'=>80,'category'=>'food'],
];`,
        hints: ['array_filter 後は array_values でインデックスをリセット', 'array_sum(array_column($arr, "price")) で合計計算'],
        referenceAnswer: `<?php
$products = [
    ['id'=>1,'name'=>'りんご','price'=>150,'category'=>'food'],
    ['id'=>2,'name'=>'ノート','price'=>200,'category'=>'stationery'],
    ['id'=>3,'name'=>'みかん','price'=>100,'category'=>'food'],
    ['id'=>4,'name'=>'バナナ','price'=>80,'category'=>'food'],
];

// ① カテゴリフィルタ
$food = array_values(
    array_filter($products, fn($p) => $p['category'] === 'food')
);

// ② 価格降順ソート
usort($food, fn($a, $b) => $b['price'] <=> $a['price']);

// 結果表示
foreach ($food as $p) {
    echo "{$p['name']}: {$p['price']}円\\n";
}
// りんご: 150円
// みかん: 100円
// バナナ: 80円

// ③ 合計
$total = array_sum(array_column($food, 'price'));
echo "合計: {$total}円\\n";  // 合計: 330円`,
      },
      {
        id: 7,
        title: '文字列の検索・置換・分割',
        difficulty: 'easy',
        description: `以下の文字列操作を実装してください：
  ① strpos / strrpos で最初・最後の出現位置を取得
  ② substr で部分文字列を切り出し
  ③ str_replace / str_ireplace（大文字小文字無視）で置換
  ④ explode で CSV 文字列を分割、implode で再結合
  ⑤ trim / str_pad / str_repeat の使い方`,
        hints: ['strpos が false を返す場合は !== false で判定（0 との区別のため）', 'implode と join は同じ関数'],
        referenceAnswer: `<?php
$text = "Hello, World! Hello, PHP!";

// ① 位置検索
echo strpos($text, "Hello")  . "\\n";  // 0（最初）
echo strrpos($text, "Hello") . "\\n";  // 14（最後）

// ② 部分文字列
echo substr($text, 0, 5)  . "\\n";  // Hello
echo substr($text, 7, 5)  . "\\n";  // World
echo substr($text, -4)    . "\\n";  // PHP!（末尾から）

// ③ 置換
echo str_replace("Hello", "Hi", $text)   . "\\n";
// Hi, World! Hi, PHP!
echo str_ireplace("hello", "Hey", $text) . "\\n";
// Hey, World! Hey, PHP!

// ④ 分割・結合
$csv    = "apple,banana,cherry,date";
$fruits = explode(",", $csv);
echo implode(" / ", $fruits) . "\\n";
// apple / banana / cherry / date

// ⑤ その他
echo trim("  hello  ")      . "\\n";  // hello
echo str_pad("42", 5, "0", STR_PAD_LEFT) . "\\n";  // 00042
echo str_repeat("ab", 3)    . "\\n";  // ababab`,
      },
      {
        id: 8,
        title: '正規表現（preg_match / preg_replace）',
        difficulty: 'hard',
        description: `正規表現を使って以下を実装してください：
  ① 日本の郵便番号（123-4567形式）を検証する isValidPostalCode(string $code): bool
  ② 電話番号から数字のみを抽出する extractDigits(string $phone): string
  ③ 文章中のメールアドレスをすべて抽出する extractEmails(string $text): array
  ④ HTMLタグを除去してプレーンテキストにする stripHtml(string $html): string`,
        hints: ['preg_match は最初の1件、preg_match_all はすべてマッチ', 'preg_replace で正規表現による置換'],
        referenceAnswer: `<?php
// ① 郵便番号検証
function isValidPostalCode(string $code): bool
{
    return (bool) preg_match('/^\\d{3}-\\d{4}$/', $code);
}
var_dump(isValidPostalCode("123-4567"));  // true
var_dump(isValidPostalCode("1234567"));   // false

// ② 電話番号から数字抽出
function extractDigits(string $phone): string
{
    return preg_replace('/\\D/', '', $phone);
}
echo extractDigits("0120-123-456") . "\\n";  // 0120123456

// ③ メールアドレス抽出
function extractEmails(string $text): array
{
    preg_match_all(
        '/[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}/',
        $text,
        $matches
    );
    return $matches[0];
}
$text = "お問い合わせ先: info@example.com または support@test.co.jp まで";
print_r(extractEmails($text));

// ④ HTMLタグ除去
function stripHtml(string $html): string
{
    return html_entity_decode(strip_tags($html));
}
echo stripHtml("<p>Hello <strong>World</strong></p>") . "\\n";  // Hello World`,
      },
      {
        id: 9,
        title: '再帰関数',
        difficulty: 'medium',
        description: `再帰関数を使って以下を実装してください：
  ① factorial(int $n): int — 階乗計算（n!）
  ② gcd(int $a, int $b): int — ユークリッドの互除法による最大公約数
  ③ flattenArray(array $arr): array — ネストした配列を1次元に平坦化`,
        hints: ['基底ケース（終了条件）を必ず定義する', 'ユークリッドの互除法: gcd(a, b) = gcd(b, a % b)'],
        referenceAnswer: `<?php
// ① 階乗
function factorial(int $n): int
{
    if ($n <= 1) return 1;
    return $n * factorial($n - 1);
}
echo factorial(5)  . "\\n";  // 120
echo factorial(10) . "\\n";  // 3628800

// ② 最大公約数（ユークリッドの互除法）
function gcd(int $a, int $b): int
{
    if ($b === 0) return $a;
    return gcd($b, $a % $b);
}
echo gcd(48, 18)   . "\\n";  // 6
echo gcd(100, 75)  . "\\n";  // 25

// ③ 配列のフラット化
function flattenArray(array $arr): array
{
    $result = [];
    foreach ($arr as $item) {
        if (is_array($item)) {
            $result = array_merge($result, flattenArray($item));
        } else {
            $result[] = $item;
        }
    }
    return $result;
}
$nested = [1, [2, 3], [4, [5, 6]], 7];
print_r(flattenArray($nested));
// [1, 2, 3, 4, 5, 6, 7]`,
      },
      {
        id: 10,
        title: 'クロージャとアロー関数',
        difficulty: 'medium',
        description: `クロージャ（無名関数）とアロー関数を使って以下を実装してください：
  ① use キーワードで外部変数をキャプチャするクロージャ
  ② use (&$var) で参照キャプチャして外部変数を変更
  ③ カリー化（部分適用）を実現するクロージャを返す関数 multiply(int $a): Closure
  ④ アロー関数 fn() => が自動的に外部変数をキャプチャする例`,
        hints: ['use ($var) は値コピー、use (&$var) は参照', 'アロー関数は自動的に外部スコープの変数をキャプチャする'],
        referenceAnswer: `<?php
// ① useで外部変数をキャプチャ
$multiplier = 3;
$multiplyBy = function(int $n) use ($multiplier): int {
    return $n * $multiplier;
};
echo $multiplyBy(5)  . "\\n";  // 15
echo $multiplyBy(10) . "\\n";  // 30

// ② 参照キャプチャ
$count = 0;
$increment = function() use (&$count): void {
    $count++;
};
$increment();
$increment();
echo $count . "\\n";  // 2

// ③ カリー化（部分適用）
function multiply(int $a): \\Closure
{
    return fn(int $b) => $a * $b;
}
$double = multiply(2);
$triple = multiply(3);
echo $double(5) . "\\n";  // 10
echo $triple(5) . "\\n";  // 15

// ④ アロー関数の自動キャプチャ
$factor = 10;
$result = array_map(fn($n) => $n * $factor, range(1, 5));
echo implode(", ", $result) . "\\n";  // 10, 20, 30, 40, 50`,
      },
    ],
  },

  {
    id: 'oop-class-design',
    name: 'OOP・クラス設計',
    description: 'オブジェクト指向プログラミングの概念とPHPでの実装を学びます',
    colorClass: 'text-purple-700',
    headerBg: 'bg-purple-600',
    problems: [
      {
        id: 1,
        title: 'クラスの基本（プロパティ・メソッド・コンストラクタ）',
        difficulty: 'easy',
        description: `以下の仕様で BankAccount クラスを実装してください：
  - プロパティ: $owner（文字列）、$balance（float、初期値0）
  - コンストラクタ: オーナー名と初期残高を受け取り、負の値は InvalidArgumentException を投げる
  - deposit(float $amount): void — 入金（0以下は例外）
  - withdraw(float $amount): void — 出金（残高不足は RuntimeException）
  - getBalance(): float, getOwner(): string`,
        hints: ['PHP 8.0+ のコンストラクタプロパティプロモーション: public function __construct(private string $name)', '例外は throw new \\RuntimeException("...")'],
        referenceAnswer: `<?php
class BankAccount
{
    private float $balance;

    public function __construct(
        private string $owner,
        float $initialBalance = 0.0
    ) {
        if ($initialBalance < 0) {
            throw new \\InvalidArgumentException("初期残高は0以上でなければなりません");
        }
        $this->balance = $initialBalance;
    }

    public function deposit(float $amount): void
    {
        if ($amount <= 0) {
            throw new \\InvalidArgumentException("入金額は0より大きくなければなりません");
        }
        $this->balance += $amount;
    }

    public function withdraw(float $amount): void
    {
        if ($amount > $this->balance) {
            throw new \\RuntimeException("残高不足です");
        }
        $this->balance -= $amount;
    }

    public function getBalance(): float { return $this->balance; }
    public function getOwner(): string  { return $this->owner; }
}

$account = new BankAccount("田中太郎", 1000);
$account->deposit(500);
$account->withdraw(200);
echo "{$account->getOwner()}の残高: {$account->getBalance()}円\\n";
// 田中太郎の残高: 1300円`,
      },
      {
        id: 2,
        title: '継承とメソッドオーバーライド',
        difficulty: 'medium',
        description: `Shape 抽象クラスと Circle、Rectangle 継承クラスを実装してください：
  - Shape: area(): float と perimeter(): float の抽象メソッドを持つ
  - Shape に describe(): string テンプレートメソッドを実装（「Circle: 面積=78.54, 周囲=31.42」形式）
  - Circle: 半径を受け取り面積と周囲を計算
  - Rectangle: 幅と高さを受け取り面積と周囲を計算`,
        hints: ['abstract class と abstract function でテンプレートを定義', 'M_PI は円周率の定数'],
        referenceAnswer: `<?php
abstract class Shape
{
    abstract public function area(): float;
    abstract public function perimeter(): float;

    public function describe(): string
    {
        return sprintf(
            "%s: 面積=%.2f, 周囲=%.2f",
            get_class($this),
            $this->area(),
            $this->perimeter()
        );
    }
}

class Circle extends Shape
{
    public function __construct(private float $radius) {}

    public function area(): float
    {
        return M_PI * $this->radius ** 2;
    }

    public function perimeter(): float
    {
        return 2 * M_PI * $this->radius;
    }
}

class Rectangle extends Shape
{
    public function __construct(
        private float $width,
        private float $height
    ) {}

    public function area(): float      { return $this->width * $this->height; }
    public function perimeter(): float { return 2 * ($this->width + $this->height); }
}

$circle = new Circle(5);
echo $circle->describe() . "\\n";
// Circle: 面積=78.54, 周囲=31.42

$rect = new Rectangle(4, 6);
echo $rect->describe() . "\\n";
// Rectangle: 面積=24.00, 周囲=20.00`,
      },
      {
        id: 3,
        title: 'アクセス修飾子とカプセル化',
        difficulty: 'medium',
        description: `User クラスを実装してください：
  - private プロパティ: $name, $email, $passwordHash
  - protected プロパティ: $createdAt（DateTimeImmutable）
  - setEmail() でメールアドレスの形式を filter_var で検証（不正値は例外）
  - setName() で長さ 2〜50 文字チェック
  - verifyPassword(string $password): bool でパスワード検証`,
        hints: ['filter_var($email, FILTER_VALIDATE_EMAIL) でメール形式チェック', 'password_hash() と password_verify() を使用'],
        referenceAnswer: `<?php
class User
{
    private string $name;
    private string $email;
    private string $passwordHash;
    protected \\DateTimeImmutable $createdAt;

    public function __construct(string $name, string $email, string $password)
    {
        $this->setName($name);
        $this->setEmail($email);
        $this->passwordHash = password_hash($password, PASSWORD_BCRYPT);
        $this->createdAt    = new \\DateTimeImmutable();
    }

    public function setName(string $name): void
    {
        if (strlen($name) < 2 || strlen($name) > 50) {
            throw new \\InvalidArgumentException("名前は2〜50文字でなければなりません");
        }
        $this->name = $name;
    }

    public function setEmail(string $email): void
    {
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            throw new \\InvalidArgumentException("無効なメールアドレス: {$email}");
        }
        $this->email = $email;
    }

    public function getName(): string  { return $this->name; }
    public function getEmail(): string { return $this->email; }

    public function verifyPassword(string $password): bool
    {
        return password_verify($password, $this->passwordHash);
    }
}

$user = new User("田中太郎", "tanaka@example.com", "secret");
echo $user->getName() . "\\n";
var_dump($user->verifyPassword("secret"));     // bool(true)
var_dump($user->verifyPassword("wrong"));      // bool(false)`,
      },
      {
        id: 4,
        title: 'インターフェースと多重実装',
        difficulty: 'medium',
        description: `Drawable と Resizable インターフェースを定義し、Image クラスで実装してください：
  - Drawable: draw(): string, getColor(): string
  - Resizable: resize(float $factor): void, getSize(): array
  - Image: ファイル名・幅・高さ・色を持つ。resize で幅高さを倍率変換
  - さらに JsonSerializable インターフェース（標準）も実装し toJson() を書く`,
        hints: ['implements は複数指定可: class Foo implements A, B, C', '\\JsonSerializable は PHPの標準インターフェース'],
        referenceAnswer: `<?php
interface Drawable
{
    public function draw(): string;
    public function getColor(): string;
}

interface Resizable
{
    public function resize(float $factor): void;
    public function getSize(): array;
}

class Image implements Drawable, Resizable, \\JsonSerializable
{
    public function __construct(
        private string $filename,
        private float  $width,
        private float  $height,
        private string $color = '#000000'
    ) {}

    public function draw(): string
    {
        return "Drawing {$this->filename} ({$this->width}x{$this->height})";
    }

    public function getColor(): string { return $this->color; }

    public function resize(float $factor): void
    {
        $this->width  *= $factor;
        $this->height *= $factor;
    }

    public function getSize(): array
    {
        return ['width' => $this->width, 'height' => $this->height];
    }

    public function jsonSerialize(): mixed
    {
        return ['filename' => $this->filename, 'width' => $this->width,
                'height' => $this->height, 'color' => $this->color];
    }
}

$img = new Image("photo.jpg", 800, 600);
echo $img->draw() . "\\n";
$img->resize(0.5);
print_r($img->getSize());       // [width=>400, height=>300]
echo json_encode($img) . "\\n"; // JSON出力`,
      },
      {
        id: 5,
        title: '抽象クラスとテンプレートメソッドパターン',
        difficulty: 'hard',
        description: `テンプレートメソッドパターンを使ってデータエクスポート機能を実装してください：
  - DataExporter 抽象クラス: export(array $data): string をテンプレートメソッドとして定義
  - 内部で processData() → format() → addHeader() を呼ぶ（サブクラスで format を実装）
  - CsvExporter: CSV形式でエクスポート（ヘッダ行あり）
  - JsonExporter: JSON_PRETTY_PRINT + JSON_UNESCAPED_UNICODE でエクスポート`,
        hints: ['final キーワードでテンプレートメソッドをオーバーライド禁止に', 'abstract protected function format(array $data): string'],
        referenceAnswer: `<?php
abstract class DataExporter
{
    // テンプレートメソッド（オーバーライド禁止）
    final public function export(array $data): string
    {
        $processed = $this->processData($data);
        return $this->format($processed);
    }

    // サブクラスで必要なら上書き可
    protected function processData(array $data): array
    {
        return $data;
    }

    // サブクラスで必ず実装
    abstract protected function format(array $data): string;
}

class CsvExporter extends DataExporter
{
    protected function format(array $data): string
    {
        if (empty($data)) return '';
        $lines = [implode(',', array_keys($data[0]))];
        foreach ($data as $row) {
            $lines[] = implode(',', array_values($row));
        }
        return implode("\\n", $lines);
    }
}

class JsonExporter extends DataExporter
{
    protected function format(array $data): string
    {
        return json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    }
}

$data = [
    ['id' => 1, 'name' => '田中', 'age' => 25],
    ['id' => 2, 'name' => '鈴木', 'age' => 30],
];

echo (new CsvExporter())->export($data) . "\\n\\n";
echo (new JsonExporter())->export($data) . "\\n";`,
      },
      {
        id: 6,
        title: 'トレイト（Trait）',
        difficulty: 'medium',
        description: `以下のトレイトを実装し、Article クラスで使用してください：
  - Timestampable: initTimestamps(), touch(), getCreatedAt(), getUpdatedAt() を提供
  - SoftDeletable: delete(), restore(), isDeleted() を提供（$deletedAt フィールド）
  Article クラスで両方のトレイトを use し、ソフトデリートと復元を実演してください。`,
        hints: ['trait はインターフェースと組み合わせて使えます', '同名メソッドがある場合は insteadof / as で解決'],
        referenceAnswer: `<?php
trait Timestampable
{
    private \\DateTimeImmutable $createdAt;
    private \\DateTime $updatedAt;

    public function initTimestamps(): void
    {
        $this->createdAt = new \\DateTimeImmutable();
        $this->updatedAt = new \\DateTime();
    }

    public function touch(): void
    {
        $this->updatedAt = new \\DateTime();
    }

    public function getCreatedAt(): \\DateTimeImmutable { return $this->createdAt; }
    public function getUpdatedAt(): \\DateTime          { return $this->updatedAt; }
}

trait SoftDeletable
{
    private ?\\DateTime $deletedAt = null;

    public function delete(): void   { $this->deletedAt = new \\DateTime(); }
    public function restore(): void  { $this->deletedAt = null; }
    public function isDeleted(): bool { return $this->deletedAt !== null; }
}

class Article
{
    use Timestampable, SoftDeletable;

    public function __construct(private string $title)
    {
        $this->initTimestamps();
    }

    public function getTitle(): string { return $this->title; }
}

$article = new Article("PHPの基礎");
echo $article->isDeleted() ? "削除済み" : "有効";  // 有効
echo "\\n";
$article->delete();
echo $article->isDeleted() ? "削除済み" : "有効";  // 削除済み
echo "\\n";
$article->restore();
echo $article->isDeleted() ? "削除済み" : "有効";  // 有効
echo "\\n";`,
      },
      {
        id: 7,
        title: '静的メソッド・プロパティ',
        difficulty: 'medium',
        description: `静的プロパティとメソッドを使って以下を実装してください：
  - Counter クラス: インスタンス数と総クリック数を static で追跡。コンストラクタでインスタンス数増加、click() で個別クリックと総クリックを増加
  - getInstanceCount(): int と getTotalClicks(): int を static メソッドで提供
  複数のインスタンスで動作確認してください。`,
        hints: ['static プロパティはクラス全体で共有される', 'static:: vs self:: の違い：static は遅延静的束縛'],
        referenceAnswer: `<?php
class Counter
{
    private static int $instanceCount = 0;
    private static int $totalClicks   = 0;
    private int $clicks = 0;

    public function __construct()
    {
        self::$instanceCount++;
    }

    public function click(): void
    {
        $this->clicks++;
        self::$totalClicks++;
    }

    public function getClicks(): int           { return $this->clicks; }
    public static function getInstanceCount(): int { return self::$instanceCount; }
    public static function getTotalClicks(): int   { return self::$totalClicks; }
}

$c1 = new Counter();
$c2 = new Counter();

$c1->click();
$c1->click();
$c2->click();

echo "インスタンス数: " . Counter::getInstanceCount() . "\\n";  // 2
echo "総クリック数: "   . Counter::getTotalClicks()   . "\\n";  // 3
echo "c1のクリック: "   . $c1->getClicks()            . "\\n";  // 2
echo "c2のクリック: "   . $c2->getClicks()            . "\\n";  // 1`,
      },
      {
        id: 8,
        title: 'マジックメソッド',
        difficulty: 'hard',
        description: `以下のマジックメソッドを実装した MagicContainer クラスを書いてください：
  - __get, __set, __isset, __unset: private $data 配列への動的アクセス
  - __toString: JSON文字列を返す
  - __invoke: キー名を引数として値を返す（$obj("key") の形式で呼び出し）
  - __clone: オブジェクト内のオブジェクト型プロパティもディープコピー`,
        hints: ['__invoke は ($obj)() または $obj() で呼び出される', '__clone は clone $obj 時に自動呼び出される'],
        referenceAnswer: `<?php
class MagicContainer
{
    private array $data = [];

    public function __get(string $name): mixed  { return $this->data[$name] ?? null; }
    public function __set(string $name, mixed $value): void { $this->data[$name] = $value; }
    public function __isset(string $name): bool { return isset($this->data[$name]); }
    public function __unset(string $name): void { unset($this->data[$name]); }

    public function __toString(): string
    {
        return json_encode($this->data, JSON_UNESCAPED_UNICODE);
    }

    public function __invoke(string $key): mixed
    {
        return $this->data[$key] ?? null;
    }

    public function __clone()
    {
        foreach ($this->data as $key => $value) {
            if (is_object($value)) {
                $this->data[$key] = clone $value;
            }
        }
    }
}

$c = new MagicContainer();
$c->name    = "PHP";
$c->version = 8.3;

echo $c->name . "\\n";                                  // PHP
echo isset($c->name) ? "セット済み" : "未セット";       // セット済み
echo "\\n";
echo (string) $c . "\\n";                               // {"name":"PHP","version":8.3}
echo $c("name") . "\\n";                                // PHP

unset($c->version);
var_dump($c->version);                                   // NULL`,
      },
      {
        id: 9,
        title: '名前空間（Namespace）',
        difficulty: 'hard',
        description: `以下の名前空間構造でクラスを定義し、依存関係を示してください：
  - App\\Models\\User: id, name, email を持つ読み取り専用クラス
  - App\\Repositories\\UserRepository: User の保存（save）と検索（findById, findAll）
  - App\\Services\\UserService: UserRepository に依存し register() でユーザーを作成・保存
  use エイリアスも使用してください。`,
        hints: ['namespace App\\Models; で名前空間を宣言', 'use App\\Repositories\\UserRepository as Repo; でエイリアス'],
        referenceAnswer: `<?php
namespace App\\Models {
    class User
    {
        public function __construct(
            public readonly int    $id,
            public readonly string $name,
            public readonly string $email
        ) {}
    }
}

namespace App\\Repositories {
    use App\\Models\\User;

    class UserRepository
    {
        private array $users = [];

        public function save(User $user): void        { $this->users[$user->id] = $user; }
        public function findById(int $id): ?User      { return $this->users[$id] ?? null; }
        public function findAll(): array              { return array_values($this->users); }
    }
}

namespace App\\Services {
    use App\\Models\\User;
    use App\\Repositories\\UserRepository as Repo;

    class UserService
    {
        public function __construct(private Repo $repo) {}

        public function register(string $name, string $email): User
        {
            $user = new User(random_int(1, 9999), $name, $email);
            $this->repo->save($user);
            return $user;
        }
    }
}

namespace {
    use App\\Repositories\\UserRepository;
    use App\\Services\\UserService;

    $repo    = new UserRepository();
    $service = new UserService($repo);
    $user    = $service->register("田中太郎", "tanaka@example.com");
    echo "{$user->name}: {$user->email}\\n";
}`,
      },
      {
        id: 10,
        title: 'ポリモーフィズム',
        difficulty: 'medium',
        description: `支払い処理システムをポリモーフィズムで実装してください：
  - PaymentInterface: pay(float $amount): bool, getName(): string
  - CreditCard, PayPal, BankTransfer クラスで実装
  - PaymentProcessor クラス: process(PaymentInterface $payment, float $amount): void
  配列に複数の支払い方法を格納し、ループで処理してください。`,
        hints: ['PaymentInterface を型ヒントにすることでポリモーフィズムが実現する', '型ヒントのおかげで PaymentProcessor は実装クラスを知る必要がない'],
        referenceAnswer: `<?php
interface PaymentInterface
{
    public function pay(float $amount): bool;
    public function getName(): string;
}

class CreditCard implements PaymentInterface
{
    public function __construct(private string $cardNumber) {}

    public function pay(float $amount): bool
    {
        echo "クレジットカード({$this->cardNumber})で{$amount}円\\n";
        return true;
    }
    public function getName(): string { return "Credit Card"; }
}

class PayPal implements PaymentInterface
{
    public function __construct(private string $email) {}

    public function pay(float $amount): bool
    {
        echo "PayPal({$this->email})で{$amount}円\\n";
        return true;
    }
    public function getName(): string { return "PayPal"; }
}

class PaymentProcessor
{
    public function process(PaymentInterface $payment, float $amount): void
    {
        echo "[{$payment->getName()}] ";
        if ($payment->pay($amount)) {
            echo "支払い成功！\\n";
        }
    }
}

$processor = new PaymentProcessor();
$methods = [
    new CreditCard("4111-1111-1111-1111"),
    new PayPal("user@example.com"),
];

foreach ($methods as $method) {
    $processor->process($method, 5000);
}`,
      },
    ],
  },

  {
    id: 'db-security',
    name: 'DB・セキュリティ',
    description: 'データベース操作とWebアプリケーションのセキュリティ対策を学びます',
    colorClass: 'text-red-700',
    headerBg: 'bg-red-600',
    problems: [
      {
        id: 1,
        title: 'PDOによるDB接続とSELECT',
        difficulty: 'medium',
        description: `PDOを使用してSQLiteデータベースに接続し、以下を実装してください：
  - インメモリSQLiteで users テーブルを作成（id, name, email, age）
  - サンプルデータを3件 INSERT
  - 全件 SELECT して表示
  - 年齢28歳以上をageで昇順 SELECT
  - PDO::ATTR_ERRMODE と PDO::ATTR_DEFAULT_FETCH_MODE を設定`,
        hints: ['PDO::ERRMODE_EXCEPTION でエラーを例外に変換', 'sqlite::memory: でインメモリDB'],
        referenceAnswer: `<?php
$pdo = new PDO('sqlite::memory:');
$pdo->setAttribute(PDO::ATTR_ERRMODE,        PDO::ERRMODE_EXCEPTION);
$pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

$pdo->exec('
    CREATE TABLE users (
        id    INTEGER PRIMARY KEY AUTOINCREMENT,
        name  TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        age   INTEGER
    )
');

$pdo->exec("INSERT INTO users (name, email, age) VALUES
    ('田中太郎', 'tanaka@example.com', 30),
    ('鈴木花子', 'suzuki@example.com', 25),
    ('佐藤次郎', 'sato@example.com', 35)");

// 全件取得
$stmt = $pdo->query('SELECT * FROM users');
while ($row = $stmt->fetch()) {
    echo "{$row['id']}: {$row['name']} ({$row['age']}歳)\\n";
}

// 条件付き取得
echo "\\n28歳以上:\\n";
$stmt = $pdo->query('SELECT * FROM users WHERE age >= 28 ORDER BY age');
foreach ($stmt->fetchAll() as $user) {
    echo "  {$user['name']}: {$user['age']}歳\\n";
}`,
      },
      {
        id: 2,
        title: 'プリペアドステートメント',
        difficulty: 'medium',
        description: `プリペアドステートメントを使って以下を実装してください：
  - 名前付きプレースホルダー (:name) で INSERT
  - 位置プレースホルダー (?) で SELECT（名前の部分一致検索）
  - UPDATE 文で年齢を更新
  コメントで「なぜプリペアドステートメントがSQLインジェクション対策になるか」を説明してください。`,
        hints: ['$stmt = $pdo->prepare(...) → $stmt->execute([...])', '名前付き: :name、位置: ?'],
        referenceAnswer: `<?php
$pdo = new PDO('sqlite::memory:', null, null, [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);
$pdo->exec('CREATE TABLE users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT, age INTEGER)');

// INSERT（名前付きプレースホルダー）
// SQLの構造と値が分離されるため、値にSQLが含まれても無害化される
$insert = $pdo->prepare('INSERT INTO users (name, email, age) VALUES (:name, :email, :age)');
$insert->execute([':name' => '田中太郎', ':email' => 'tanaka@example.com', ':age' => 30]);
$insert->execute([':name' => '田中次郎', ':email' => 'tanaka2@example.com', ':age' => 28]);
$insert->execute([':name' => '鈴木花子', ':email' => 'suzuki@example.com', ':age' => 25]);

// SELECT（位置プレースホルダー + 部分一致）
$search = $pdo->prepare('SELECT * FROM users WHERE name LIKE ?');
$search->execute(['%田中%']);
foreach ($search->fetchAll() as $user) {
    echo "{$user['name']} ({$user['age']}歳)\\n";
}

// UPDATE
$update = $pdo->prepare('UPDATE users SET age = :age WHERE email = :email');
$update->execute([':age' => 31, ':email' => 'tanaka@example.com']);

$check = $pdo->prepare('SELECT age FROM users WHERE email = ?');
$check->execute(['tanaka@example.com']);
echo "更新後: " . $check->fetchColumn() . "歳\\n";  // 31`,
      },
      {
        id: 3,
        title: 'トランザクション',
        difficulty: 'hard',
        description: `銀行振込をPDOトランザクションで実装してください：
  - accounts テーブル（id, name, balance）を作成し田中10000円、鈴木5000円を初期設定
  - transfer(PDO $pdo, int $from, int $to, float $amount): void 関数を実装
  - 送金元の残高チェック → 引き落とし → 入金の順で処理
  - 残高不足やエラー時はロールバック
  - 正常な振込と失敗する振込の両方を実演`,
        hints: ['beginTransaction() → commit() / rollBack()', 'try-catch の中でトランザクション処理を行う'],
        referenceAnswer: `<?php
$pdo = new PDO('sqlite::memory:', null, null, [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);
$pdo->exec('CREATE TABLE accounts (id INTEGER PRIMARY KEY, name TEXT, balance REAL)');
$pdo->exec("INSERT INTO accounts VALUES (1, '田中', 10000), (2, '鈴木', 5000)");

function transfer(PDO $pdo, int $from, int $to, float $amount): void
{
    $pdo->beginTransaction();
    try {
        $stmt = $pdo->prepare('SELECT balance FROM accounts WHERE id = ?');
        $stmt->execute([$from]);
        $balance = (float) $stmt->fetchColumn();

        if ($balance < $amount) {
            throw new \\RuntimeException("残高不足: 現在{$balance}円");
        }

        $pdo->prepare('UPDATE accounts SET balance = balance - ? WHERE id = ?')
            ->execute([$amount, $from]);
        $pdo->prepare('UPDATE accounts SET balance = balance + ? WHERE id = ?')
            ->execute([$amount, $to]);

        $pdo->commit();
        echo "振込成功: {$amount}円\\n";
    } catch (\\Throwable $e) {
        $pdo->rollBack();
        echo "振込失敗: {$e->getMessage()}\\n";
    }
}

transfer($pdo, 1, 2, 3000);  // 成功

foreach ($pdo->query('SELECT name, balance FROM accounts')->fetchAll() as $acc) {
    echo "{$acc['name']}: {$acc['balance']}円\\n";
}

transfer($pdo, 2, 1, 100000);  // 失敗（残高不足）`,
      },
      {
        id: 4,
        title: 'XSS対策',
        difficulty: 'medium',
        description: `XSS（クロスサイトスクリプティング）攻撃を防ぐコードを書いてください：
  - h(string $value): string — htmlspecialchars をラップした安全な出力関数
  - JavaScriptコンテキストでの安全なJSON出力（json_encode フラグ）
  - URLスキームを検証する isSafeUrl(string $url): bool（http/https のみ許可）
  以下の攻撃文字列に対して安全な出力を示してください：
  '<script>alert("XSS")</script>'`,
        hints: ['ENT_QUOTES | ENT_HTML5 フラグを必ず指定', 'json_encode に JSON_HEX_TAG | JSON_HEX_AMP を使う'],
        referenceAnswer: `<?php
// 安全なHTML出力ヘルパー
function h(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_HTML5, 'UTF-8');
}

$xss1 = '<script>alert("XSS Attack!");</script>';
$xss2 = '<img src=x onerror="alert(1)">';
$xss3 = 'javascript:alert("XSS")';

// ✅ 安全な出力（エスケープ済み）
echo h($xss1) . "\\n";
// &lt;script&gt;alert(&quot;XSS Attack!&quot;);&lt;/script&gt;

echo h($xss2) . "\\n";
// &lt;img src=x onerror=&quot;alert(1)&quot;&gt;

// JavaScriptコンテキスト: <, >, &, ', " をユニコードエスケープ
$userData = ['name' => $xss1, 'id' => 123];
$safeJson = json_encode($userData,
    JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT
);
echo "var data = {$safeJson};\\n";

// URL検証
function isSafeUrl(string $url): bool
{
    $scheme = parse_url($url, PHP_URL_SCHEME);
    return in_array($scheme, ['http', 'https'], true);
}

var_dump(isSafeUrl($xss3));                  // false
var_dump(isSafeUrl("https://example.com"));  // true`,
      },
      {
        id: 5,
        title: 'SQLインジェクション対策',
        difficulty: 'hard',
        description: `SQLインジェクション攻撃の例と、安全な実装を比較するコードを書いてください：
  - unsafeLogin(): 文字列結合でSQL構築（脆弱な例）
  - safeLogin(): プリペアドステートメントを使用（安全な例）
  攻撃文字列 "' OR '1'='1' --" を使って、脆弱な実装が突破される様子を示してください。
  ※ セキュリティ教育目的のデモコードです`,
        hints: ['文字列結合 SQL は値の中のSQLが解釈される', 'プリペアドステートメントは値を常にリテラルとして扱う'],
        referenceAnswer: `<?php
$pdo = new PDO('sqlite::memory:', null, null, [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);
$pdo->exec("CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT, password TEXT)");
$pdo->exec("INSERT INTO users VALUES (1, 'admin', 'secret123'), (2, 'user', 'pass')");

// ❌ 脆弱な実装
function unsafeLogin(PDO $pdo, string $u, string $p): bool
{
    $sql = "SELECT * FROM users WHERE username = '{$u}' AND password = '{$p}'";
    echo "SQL: {$sql}\\n";
    return $pdo->query($sql)->fetch() !== false;
}

// ✅ 安全な実装
function safeLogin(PDO $pdo, string $u, string $p): bool
{
    $stmt = $pdo->prepare('SELECT * FROM users WHERE username = ? AND password = ?');
    $stmt->execute([$u, $p]);
    return $stmt->fetch() !== false;
}

$attack = "' OR '1'='1' --";

echo "=== 脆弱な実装 ===\\n";
$result = unsafeLogin($pdo, $attack, "anything");
echo $result ? "ログイン成功（危険！）\\n\\n" : "失敗\\n\\n";

echo "=== 安全な実装 ===\\n";
echo safeLogin($pdo, $attack, "anything") ? "成功" : "ログイン失敗（安全）\\n";
echo safeLogin($pdo, "admin", "secret123") ? "正規ユーザーは成功\\n" : "失敗\\n";`,
      },
      {
        id: 6,
        title: 'パスワードのハッシュ化',
        difficulty: 'medium',
        description: `password_hash() と password_verify() を使ったパスワード管理を実装してください：
  - なぜ MD5/SHA1 をパスワードに使ってはいけないかをコメントで説明
  - PASSWORD_BCRYPT でハッシュ化（コスト=12）
  - password_verify() で検証
  - password_needs_rehash() でリハッシュ要否確認
  - 同じパスワードでも毎回異なるハッシュになることを確認`,
        hints: ['password_hash() は自動でソルトを付加する', 'コスト値が高いほど安全だが処理が遅くなる'],
        referenceAnswer: `<?php
$password = "MySecureP@ssw0rd!";

// ❌ MD5/SHA1は使わない
// ・同じパスワード → 常に同じハッシュ → レインボーテーブル攻撃が有効
// ・高速すぎて総当たり攻撃に弱い
// ・ソルトがないため辞書攻撃が容易
echo md5($password) . "\\n";  // NG例（表示のみ）

// ✅ password_hash() を使用
// ・自動でランダムソルトを付加
// ・コスト調整で計算負荷を上げられる
$hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);
echo "BCrypt: {$hash}\\n";

// 検証
var_dump(password_verify($password, $hash));       // true
var_dump(password_verify("wrongpass", $hash));     // false

// リハッシュ確認（コスト変更後）
if (password_needs_rehash($hash, PASSWORD_BCRYPT, ['cost' => 13])) {
    $hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 13]);
    echo "リハッシュ完了\\n";
}

// 同じパスワードでも毎回異なるハッシュ（ソルトのため）
$h1 = password_hash("test", PASSWORD_BCRYPT);
$h2 = password_hash("test", PASSWORD_BCRYPT);
echo ($h1 !== $h2) ? "毎回異なるハッシュ: OK\\n" : "同じハッシュ: NG\\n";`,
      },
      {
        id: 7,
        title: 'セッション管理とセキュリティ',
        difficulty: 'hard',
        description: `セキュアなセッション管理を実装してください：
  - セッション開始前の ini_set でセキュリティ設定（strict_mode, httponly, cookie_secure, samesite）
  - login() 関数: ログイン後に session_regenerate_id(true) でセッションフィクセーション対策
  - logout() 関数: セッションデータ・クッキー・セッション本体を完全削除
  - checkSessionTimeout() 関数: 30分無操作でタイムアウト`,
        hints: ['session_regenerate_id(true) でフィクセーション攻撃を防ぐ', 'setcookie() でセッションクッキーを明示削除'],
        referenceAnswer: `<?php
// セキュアなセッション設定（session_start() より前に設定）
ini_set('session.use_strict_mode', 1);      // 未知のセッションIDを拒否
ini_set('session.use_only_cookies', 1);      // URLにセッションID含めない
ini_set('session.cookie_httponly', 1);       // JavaScriptからアクセス禁止
ini_set('session.cookie_secure', 1);         // HTTPS接続時のみ送信
ini_set('session.cookie_samesite', 'Strict'); // CSRF対策

function login(string $username): void
{
    session_start();
    // セッションフィクセーション攻撃対策: ログイン後にIDを再生成
    session_regenerate_id(true);
    $_SESSION['username']    = $username;
    $_SESSION['logged_in_at'] = time();
    $_SESSION['ip']           = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
}

function logout(): void
{
    session_start();
    $_SESSION = [];
    // クッキーを削除
    if (ini_get("session.use_cookies")) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000,
            $params["path"], $params["domain"],
            $params["secure"], $params["httponly"]
        );
    }
    session_destroy();
}

function checkSessionTimeout(int $minutes = 30): bool
{
    if (!isset($_SESSION['logged_in_at'])) return false;
    if (time() - $_SESSION['logged_in_at'] > $minutes * 60) {
        logout();
        return false;
    }
    $_SESSION['logged_in_at'] = time();  // アクティビティ更新
    return true;
}

echo "セッション管理の実装例（Webサーバー環境で動作）\\n";`,
      },
      {
        id: 8,
        title: 'CSRF対策',
        difficulty: 'hard',
        description: `CSRFトークンを使った対策を実装してください：
  - generateCsrfToken(): string — セッションにトークンを生成・保存
  - validateCsrfToken(string $token): bool — hash_equals() で定数時間比較
  - regenerateCsrfToken(): string — 使用後にトークンを再生成
  - csrfField(): string — フォームに埋め込むための hidden input HTML を生成
  正規トークンと不正トークンで検証の動作を確認してください。`,
        hints: ['bin2hex(random_bytes(32)) で安全なランダムトークン生成', 'hash_equals() はタイミング攻撃を防ぐ定数時間比較'],
        referenceAnswer: `<?php
session_start();

function generateCsrfToken(): string
{
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function validateCsrfToken(string $token): bool
{
    if (empty($_SESSION['csrf_token'])) return false;
    // hash_equals() で定数時間比較（タイミング攻撃対策）
    return hash_equals($_SESSION['csrf_token'], $token);
}

function regenerateCsrfToken(): string
{
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    return $_SESSION['csrf_token'];
}

function csrfField(): string
{
    $token = generateCsrfToken();
    return '<input type="hidden" name="csrf_token" value="'
        . htmlspecialchars($token, ENT_QUOTES) . '">';
}

// 使用例
$token = generateCsrfToken();
echo "トークン生成: {$token}\\n";

// ✅ 正規のトークン
echo validateCsrfToken($token) ? "検証成功\\n" : "検証失敗\\n";

// ❌ 不正なトークン（CSRF攻撃）
echo validateCsrfToken("malicious_token") ? "成功" : "不正なトークンを拒否\\n";

echo csrfField() . "\\n";`,
      },
      {
        id: 9,
        title: 'ファイルアップロードのセキュリティ',
        difficulty: 'hard',
        description: `安全なファイルアップロードクラスを実装してください：
  - 許可MIMEタイプ: image/jpeg, image/png, image/gif, image/webp
  - 最大サイズ: 5MB
  - finfo でファイルの実際のMIMEタイプを検証（拡張子偽装を防ぐ）
  - ランダムなファイル名を生成（ユーザー指定のファイル名は使わない）
  - upload() の戻り値を ['success' => bool, ...] 形式で設計`,
        hints: ['finfo_file() でファイルの実際の種類を確認', 'bin2hex(random_bytes(16)) で安全なランダムファイル名'],
        referenceAnswer: `<?php
class FileUploader
{
    private const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    private const MAX_SIZE      = 5 * 1024 * 1024;  // 5MB
    private const UPLOAD_DIR    = '/var/www/uploads/';

    public function upload(array $file): array
    {
        if ($file['error'] !== UPLOAD_ERR_OK) {
            return ['success' => false, 'error' => $this->errorMessage($file['error'])];
        }

        if ($file['size'] > self::MAX_SIZE) {
            return ['success' => false, 'error' => 'ファイルサイズは5MB以下にしてください'];
        }

        // finfo でファイルの実際のMIMEタイプを確認（拡張子偽装対策）
        $finfo    = new \\finfo(FILEINFO_MIME_TYPE);
        $mimeType = $finfo->file($file['tmp_name']);

        if (!in_array($mimeType, self::ALLOWED_TYPES, true)) {
            return ['success' => false, 'error' => "許可されていない形式: {$mimeType}"];
        }

        // ユーザー指定のファイル名は使わず、ランダム名を生成
        $ext      = ['image/jpeg'=>'jpg','image/png'=>'png','image/gif'=>'gif','image/webp'=>'webp'][$mimeType];
        $filename = bin2hex(random_bytes(16)) . ".{$ext}";

        if (!move_uploaded_file($file['tmp_name'], self::UPLOAD_DIR . $filename)) {
            return ['success' => false, 'error' => 'ファイル保存に失敗しました'];
        }

        return ['success' => true, 'filename' => $filename];
    }

    private function errorMessage(int $code): string
    {
        return match($code) {
            UPLOAD_ERR_INI_SIZE  => 'php.iniのサイズ制限超過',
            UPLOAD_ERR_NO_FILE   => 'ファイルが選択されていません',
            UPLOAD_ERR_PARTIAL   => 'ファイルが途中で途切れました',
            default              => "アップロードエラー: {$code}",
        };
    }
}

echo "FileUploaderの実装例（\\$_FILESと組み合わせて使用）\\n";`,
      },
      {
        id: 10,
        title: '例外処理の階層設計',
        difficulty: 'hard',
        description: `カスタム例外クラスの階層を設計してください：
  - AppException → ValidationException（errors 配列保持）, NotFoundException, DatabaseException
  - ValidationException は複数エラーメッセージを保持
  - NotFoundException は リソース名とIDをメッセージに含む
  - try-catch-finally で各例外を適切にハンドリング
  - 複数のテストケース（正常・バリデーションエラー・NotFound）で動作確認`,
        hints: ['catch は具体的な例外クラスから親クラスの順に並べる', 'finally は成功・失敗に関わらず実行される'],
        referenceAnswer: `<?php
class AppException extends \\RuntimeException {}

class ValidationException extends AppException
{
    public function __construct(private array $errors)
    {
        parent::__construct("バリデーションエラー");
    }
    public function getErrors(): array { return $this->errors; }
}

class NotFoundException extends AppException
{
    public function __construct(string $resource, int $id)
    {
        parent::__construct("{$resource}(ID:{$id})が見つかりません", 404);
    }
}

class DatabaseException extends AppException {}

class UserService
{
    public function findUser(int $id): array
    {
        if ($id <= 0) {
            throw new ValidationException(['id' => 'IDは1以上でなければなりません']);
        }
        if ($id > 100) {
            throw new NotFoundException('User', $id);
        }
        return ['id' => $id, 'name' => "ユーザー{$id}"];
    }
}

$service = new UserService();
foreach ([-1, 50, 999] as $id) {
    try {
        $user = $service->findUser($id);
        echo "取得成功: {$user['name']}\\n";
    } catch (ValidationException $e) {
        echo "バリデーションエラー: " . implode(", ", $e->getErrors()) . "\\n";
    } catch (NotFoundException $e) {
        echo "404: {$e->getMessage()}\\n";
    } catch (AppException $e) {
        echo "アプリエラー: {$e->getMessage()}\\n";
    } finally {
        echo "  → 処理完了 (ID: {$id})\\n";
    }
}`,
      },
    ],
  },

  {
    id: 'advanced-design-patterns',
    name: '高度機能・設計パターン',
    description: 'PHPの高度な機能とGoFデザインパターンの実装を学びます',
    colorClass: 'text-orange-700',
    headerBg: 'bg-orange-600',
    problems: [
      {
        id: 1,
        title: 'Generatorとyield',
        difficulty: 'hard',
        description: `Generatorを使って以下を実装してください：
  ① range_generator(int $start, int $step): \\Generator — 無限の等差数列ジェネレータ
  ② fibonacci(): \\Generator — 無限のフィボナッチ数列ジェネレータ
  ③ take(\\Generator $gen, int $n): array — ジェネレータから最初のn件を取得するヘルパー
  ④ yield from を使ってネストした配列を平坦化するジェネレータ`,
        hints: ['while(true) { yield $value; } で無限シーケンス', 'yield from は別のジェネレータに処理を委譲する'],
        referenceAnswer: `<?php
// ① 無限等差数列
function range_generator(int $start = 0, int $step = 1): \\Generator
{
    $current = $start;
    while (true) {
        yield $current;
        $current += $step;
    }
}

// ② 無限フィボナッチ数列
function fibonacci(): \\Generator
{
    [$a, $b] = [0, 1];
    while (true) {
        yield $a;
        [$a, $b] = [$b, $a + $b];
    }
}

// ③ 最初のn件を取得
function take(\\Generator $gen, int $n): array
{
    $result = [];
    for ($i = 0; $i < $n; $i++) {
        $result[] = $gen->current();
        $gen->next();
    }
    return $result;
}

$odds = range_generator(1, 2);  // 1, 3, 5, 7...
echo implode(", ", take($odds, 5)) . "\\n";  // 1, 3, 5, 7, 9

echo implode(", ", take(fibonacci(), 10)) . "\\n";
// 0, 1, 1, 2, 3, 5, 8, 13, 21, 34

// ④ yield from でネスト配列を平坦化
function flatten_gen(array $arr): \\Generator
{
    foreach ($arr as $item) {
        if (is_array($item)) {
            yield from flatten_gen($item);
        } else {
            yield $item;
        }
    }
}

$nested = [1, [2, 3], [4, [5, 6]], 7];
foreach (flatten_gen($nested) as $val) {
    echo $val . " ";  // 1 2 3 4 5 6 7
}
echo "\\n";`,
      },
      {
        id: 2,
        title: 'Singletonパターン',
        difficulty: 'medium',
        description: `アプリケーション設定を管理する Config クラスをSingletonパターンで実装してください：
  - getInstance(): static でインスタンスを取得（一度しか生成されない）
  - get(string $key, mixed $default): mixed / set(string $key, mixed $value): void
  - コンストラクタをprivate、クローンを禁止（__clone）
  2つの変数で getInstance() を取得し、同一インスタンスであることを確認してください。`,
        hints: ['static $instance で遅延初期化', '__clone() を private にしてクローンを禁止'],
        referenceAnswer: `<?php
class Config
{
    private static ?self $instance = null;
    private array $data = [];

    private function __construct()
    {
        // デフォルト設定
        $this->data = [
            'app.name'    => 'MyApp',
            'app.version' => '1.0.0',
            'db.host'     => 'localhost',
            'db.port'     => 3306,
        ];
    }

    private function __clone() {}

    public function __wakeup(): void
    {
        throw new \\Exception("Singletonはデシリアライズできません");
    }

    public static function getInstance(): static
    {
        if (static::$instance === null) {
            static::$instance = new static();
        }
        return static::$instance;
    }

    public function get(string $key, mixed $default = null): mixed
    {
        return $this->data[$key] ?? $default;
    }

    public function set(string $key, mixed $value): void
    {
        $this->data[$key] = $value;
    }
}

$config1 = Config::getInstance();
$config2 = Config::getInstance();

var_dump($config1 === $config2);            // bool(true)（同一インスタンス）
echo $config1->get('app.name') . "\\n";     // MyApp

$config1->set('app.debug', true);
var_dump($config2->get('app.debug'));       // bool(true)（共有されている）`,
      },
      {
        id: 3,
        title: 'Factoryパターン',
        difficulty: 'medium',
        description: `通知送信システムをFactoryパターンで実装してください：
  - NotificationInterface: send(string $to, string $message): bool, getChannel(): string
  - EmailNotification, SmsNotification, PushNotification クラスを実装
  - NotificationFactory::create(string $channel): NotificationInterface で生成
  - register(string $channel, string $class) でカスタムクラスを登録できるようにする`,
        hints: ['static プロパティにクラスマップを保持', 'new $class() で動的インスタンス化'],
        referenceAnswer: `<?php
interface NotificationInterface
{
    public function send(string $to, string $message): bool;
    public function getChannel(): string;
}

class EmailNotification implements NotificationInterface
{
    public function send(string $to, string $message): bool
    {
        echo "Email送信先: {$to} / メッセージ: {$message}\\n";
        return true;
    }
    public function getChannel(): string { return 'email'; }
}

class SmsNotification implements NotificationInterface
{
    public function send(string $to, string $message): bool
    {
        echo "SMS送信先: {$to} / " . substr($message, 0, 160) . "\\n";
        return true;
    }
    public function getChannel(): string { return 'sms'; }
}

class PushNotification implements NotificationInterface
{
    public function send(string $to, string $message): bool
    {
        echo "Push通知先: {$to} / {$message}\\n";
        return true;
    }
    public function getChannel(): string { return 'push'; }
}

class NotificationFactory
{
    private static array $registry = [];

    public static function register(string $channel, string $class): void
    {
        static::$registry[$channel] = $class;
    }

    public static function create(string $channel): NotificationInterface
    {
        $defaultMap = [
            'email' => EmailNotification::class,
            'sms'   => SmsNotification::class,
            'push'  => PushNotification::class,
        ];
        $class = static::$registry[$channel] ?? $defaultMap[$channel] ?? null;
        if ($class === null) {
            throw new \\InvalidArgumentException("不明なチャンネル: {$channel}");
        }
        return new $class();
    }
}

foreach (['email', 'sms', 'push'] as $channel) {
    $n = NotificationFactory::create($channel);
    $n->send("user@example.com", "テスト通知");
}`,
      },
      {
        id: 4,
        title: 'Strategyパターン',
        difficulty: 'medium',
        description: `ソートアルゴリズムをStrategyパターンで実装してください：
  - SortStrategyInterface: sort(array $data): array, getName(): string
  - BubbleSortStrategy（バブルソート）, QuickSortStrategy（クイックソート）を実装
  - Sorter コンテキストクラス: setStrategy() でアルゴリズムを切り替え可能
  同じデータを2つのアルゴリズムでソートし結果を確認してください。`,
        hints: ['インターフェースを型ヒントにすることで実装の差し替えが可能', 'クイックソートは再帰で実装'],
        referenceAnswer: `<?php
interface SortStrategyInterface
{
    public function sort(array $data): array;
    public function getName(): string;
}

class BubbleSortStrategy implements SortStrategyInterface
{
    public function sort(array $data): array
    {
        $n = count($data);
        for ($i = 0; $i < $n - 1; $i++) {
            for ($j = 0; $j < $n - $i - 1; $j++) {
                if ($data[$j] > $data[$j + 1]) {
                    [$data[$j], $data[$j + 1]] = [$data[$j + 1], $data[$j]];
                }
            }
        }
        return $data;
    }
    public function getName(): string { return "Bubble Sort"; }
}

class QuickSortStrategy implements SortStrategyInterface
{
    public function sort(array $data): array
    {
        if (count($data) <= 1) return $data;
        $pivot = $data[0];
        $left  = array_values(array_filter(array_slice($data, 1), fn($x) => $x <= $pivot));
        $right = array_values(array_filter(array_slice($data, 1), fn($x) => $x > $pivot));
        return array_merge($this->sort($left), [$pivot], $this->sort($right));
    }
    public function getName(): string { return "Quick Sort"; }
}

class Sorter
{
    public function __construct(private SortStrategyInterface $strategy) {}

    public function setStrategy(SortStrategyInterface $strategy): void
    {
        $this->strategy = $strategy;
    }

    public function sort(array $data): array
    {
        echo "[{$this->strategy->getName()}] ";
        return $this->strategy->sort($data);
    }
}

$data   = [64, 34, 25, 12, 22, 11, 90];
$sorter = new Sorter(new BubbleSortStrategy());
echo implode(", ", $sorter->sort($data)) . "\\n";

$sorter->setStrategy(new QuickSortStrategy());
echo implode(", ", $sorter->sort($data)) . "\\n";`,
      },
      {
        id: 5,
        title: 'Observerパターン（SplSubject）',
        difficulty: 'hard',
        description: `PHPの SplSubject と SplObserver インターフェースを使ってショッピングカートシステムを実装してください：
  - ShoppingCart が SplSubject を実装（addItem() でオブザーバーに通知）
  - PriceLogger: 商品追加のたびに合計金額をログ出力
  - DiscountChecker: 合計5000円以上で割引通知
  addItem() を複数回呼んで動作確認してください。`,
        hints: ['SplObjectStorage で複数オブザーバーを管理', 'notify() で attach された全オブザーバーを呼び出す'],
        referenceAnswer: `<?php
class ShoppingCart implements \\SplSubject
{
    private \\SplObjectStorage $observers;
    private array $items     = [];
    private string $lastEvent = '';

    public function __construct()
    {
        $this->observers = new \\SplObjectStorage();
    }

    public function attach(\\SplObserver $o): void  { $this->observers->attach($o); }
    public function detach(\\SplObserver $o): void  { $this->observers->detach($o); }

    public function notify(): void
    {
        foreach ($this->observers as $o) {
            $o->update($this);
        }
    }

    public function addItem(string $name, float $price): void
    {
        $this->items[]    = ['name' => $name, 'price' => $price];
        $this->lastEvent  = "追加: {$name}";
        $this->notify();
    }

    public function getLastEvent(): string { return $this->lastEvent; }
    public function getTotal(): float      { return array_sum(array_column($this->items, 'price')); }
}

class PriceLogger implements \\SplObserver
{
    public function update(\\SplSubject $s): void
    {
        echo "[ログ] {$s->getLastEvent()} / 合計: {$s->getTotal()}円\\n";
    }
}

class DiscountChecker implements \\SplObserver
{
    public function update(\\SplSubject $s): void
    {
        if ($s->getTotal() >= 5000) {
            echo "[割引] 5,000円以上につき10%割引が適用されます！\\n";
        }
    }
}

$cart = new ShoppingCart();
$cart->attach(new PriceLogger());
$cart->attach(new DiscountChecker());

$cart->addItem("りんご", 200);
$cart->addItem("ワイン", 3000);
$cart->addItem("チーズ", 2500);`,
      },
      {
        id: 6,
        title: 'Decoratorパターン',
        difficulty: 'hard',
        description: `ロギング機能をDecoratorパターンで実装してください：
  - LoggerInterface: log(string $level, string $message): void
  - EchoLogger: シンプルな標準出力ロガー
  - TimestampDecorator: タイムスタンプを追加
  - PrefixDecorator: 任意のプレフィックスを追加
  - LevelFilterDecorator: 指定レベル以外のログを無視
  これらを組み合わせてデコレータチェーンを構築してください。`,
        hints: ['LoggerDecorator 抽象クラスで共通部分を実装', 'コンストラクタで LoggerInterface を受け取る'],
        referenceAnswer: `<?php
interface LoggerInterface
{
    public function log(string $level, string $message): void;
}

class EchoLogger implements LoggerInterface
{
    public function log(string $level, string $message): void
    {
        echo "[{$level}] {$message}\\n";
    }
}

abstract class LoggerDecorator implements LoggerInterface
{
    public function __construct(protected LoggerInterface $logger) {}
}

class TimestampDecorator extends LoggerDecorator
{
    public function log(string $level, string $message): void
    {
        $this->logger->log($level, "[" . date('H:i:s') . "] {$message}");
    }
}

class PrefixDecorator extends LoggerDecorator
{
    public function __construct(LoggerInterface $logger, private string $prefix)
    {
        parent::__construct($logger);
    }
    public function log(string $level, string $message): void
    {
        $this->logger->log($level, "{$this->prefix} {$message}");
    }
}

class LevelFilterDecorator extends LoggerDecorator
{
    private array $allowed;
    public function __construct(LoggerInterface $logger, string ...$levels)
    {
        parent::__construct($logger);
        $this->allowed = $levels;
    }
    public function log(string $level, string $message): void
    {
        if (in_array($level, $this->allowed, true)) {
            $this->logger->log($level, $message);
        }
    }
}

// デコレータチェーン: フィルタ → タイムスタンプ → プレフィックス → 出力
$logger = new LevelFilterDecorator(
    new TimestampDecorator(
        new PrefixDecorator(new EchoLogger(), "[APP]")
    ),
    'ERROR', 'WARNING'
);

$logger->log('INFO',    '起動しました');    // フィルタされて出力なし
$logger->log('ERROR',   'DBエラー発生');    // 出力される
$logger->log('WARNING', 'メモリ不足');       // 出力される`,
      },
      {
        id: 7,
        title: '依存性注入（DI）コンテナ',
        difficulty: 'hard',
        description: `シンプルなDIコンテナを実装してください：
  - bind(string $abstract, callable $factory): void — ファクトリを登録
  - singleton(string $abstract, callable $factory): void — シングルトンとして登録
  - make(string $abstract): mixed — サービスを解決（登録がなければ自動解決）
  Mailer インターフェース → SmtpMailer 実装、UserNotifier クラスで動作確認してください。`,
        hints: ['singleton はインスタンスをキャッシュして再利用', 'ReflectionClass でコンストラクタの依存を自動解決可能'],
        referenceAnswer: `<?php
class Container
{
    private array $bindings  = [];
    private array $instances = [];

    public function bind(string $abstract, callable $factory): void
    {
        $this->bindings[$abstract] = $factory;
    }

    public function singleton(string $abstract, callable $factory): void
    {
        $this->bindings[$abstract] = function() use ($abstract, $factory) {
            if (!isset($this->instances[$abstract])) {
                $this->instances[$abstract] = $factory($this);
            }
            return $this->instances[$abstract];
        };
    }

    public function make(string $abstract): mixed
    {
        if (isset($this->bindings[$abstract])) {
            return ($this->bindings[$abstract])($this);
        }
        // 登録がなければリフレクションで自動解決
        $ref  = new \\ReflectionClass($abstract);
        $ctor = $ref->getConstructor();
        if ($ctor === null) return new $abstract();
        $deps = array_map(
            fn($p) => $this->make($p->getType()->getName()),
            $ctor->getParameters()
        );
        return $ref->newInstanceArgs($deps);
    }
}

interface Mailer { public function send(string $to, string $body): void; }

class SmtpMailer implements Mailer
{
    public function send(string $to, string $body): void
    {
        echo "SMTP: {$to} - {$body}\\n";
    }
}

class UserNotifier
{
    public function __construct(private Mailer $mailer) {}
    public function notify(string $email): void
    {
        $this->mailer->send($email, "通知メッセージ");
    }
}

$c = new Container();
$c->bind(Mailer::class, fn() => new SmtpMailer());
$c->bind(UserNotifier::class, fn($c) => new UserNotifier($c->make(Mailer::class)));

$notifier = $c->make(UserNotifier::class);
$notifier->notify("user@example.com");`,
      },
      {
        id: 8,
        title: 'PHPのリフレクションとAttributes',
        difficulty: 'hard',
        description: `リフレクションAPIとPHP 8.x の Attributes を使って以下を実装してください：
  - #[Route(path, method)] カスタム属性を定義
  - UserController クラスのメソッドに Route 属性を付与
  - ReflectionClass でメソッドのRoute属性を読み取ってルート一覧を出力
  - メソッドのパラメータ情報もリフレクションで取得して表示`,
        hints: ['#[\\Attribute] で属性クラスを定義', '$method->getAttributes(Route::class) で属性を取得'],
        referenceAnswer: `<?php
#[\\Attribute(\\Attribute::TARGET_METHOD)]
class Route
{
    public function __construct(
        public readonly string $path,
        public readonly string $method = 'GET'
    ) {}
}

class UserController
{
    #[Route('/users', 'GET')]
    public function index(): string { return "ユーザー一覧"; }

    #[Route('/users/{id}', 'GET')]
    public function show(int $id): string { return "ユーザー{$id}"; }

    #[Route('/users', 'POST')]
    public function store(string $name, string $email): string { return "作成完了"; }
}

$ref = new \\ReflectionClass(UserController::class);

echo "=== ルート一覧 ===\\n";
foreach ($ref->getMethods() as $method) {
    foreach ($method->getAttributes(Route::class) as $attr) {
        $route = $attr->newInstance();
        echo "[{$route->method}] {$route->path} => {$method->getName()}()\\n";
    }
}

echo "\\n=== メソッド一覧 ===\\n";
foreach ($ref->getMethods(\\ReflectionMethod::IS_PUBLIC) as $method) {
    $params = array_map(
        fn($p) => ($p->getType() ? $p->getType()->getName() . ' ' : '') . '$' . $p->getName(),
        $method->getParameters()
    );
    echo "  {$method->getName()}(" . implode(', ', $params) . ")\\n";
}`,
      },
      {
        id: 9,
        title: 'Enum（列挙型）と Union型',
        difficulty: 'medium',
        description: `PHP 8.1以降の機能を活用して以下を実装してください：
  ① Status enum（backed enum: string）— Active/Inactive/Pending + label(): string メソッド
  ② processId(int|string $id): string — Union型の引数でintとstringを処理
  ③ findUser(int $id): ?array — Nullableの戻り値型
  ④ Status::cases() で全ケースを反復処理`,
        hints: ['enum Status: string { case Active = "active"; }', 'backed enum は ->value で値を取得'],
        referenceAnswer: `<?php
// ① Enum（PHP 8.1+）
enum Status: string
{
    case Active   = 'active';
    case Inactive = 'inactive';
    case Pending  = 'pending';

    public function label(): string
    {
        return match($this) {
            Status::Active   => '有効',
            Status::Inactive => '無効',
            Status::Pending  => '保留中',
        };
    }

    public function isActive(): bool
    {
        return $this === Status::Active;
    }
}

$s = Status::Active;
echo $s->value . "\\n";          // active
echo $s->label() . "\\n";        // 有効
var_dump($s->isActive());         // bool(true)

// 全ケースを反復
foreach (Status::cases() as $case) {
    echo "{$case->name}: {$case->value} ({$case->label()})\\n";
}

// ② Union型
function processId(int|string $id): string
{
    return is_int($id) ? "ID={$id}" : "コード={$id}";
}
echo processId(42)    . "\\n";  // ID=42
echo processId("ABC") . "\\n";  // コード=ABC

// ③ Nullable型
function findUser(int $id): ?array
{
    $users = [1 => ['name' => '田中'], 2 => ['name' => '鈴木']];
    return $users[$id] ?? null;
}
$user = findUser(1);
echo ($user !== null ? $user['name'] : "見つかりません") . "\\n";`,
      },
      {
        id: 10,
        title: 'Fibers（ファイバー）',
        difficulty: 'hard',
        description: `PHP 8.1の Fiber を使って協調的マルチタスクを実装してください：
  ① 2つのタスク関数（task1, task2）を Fiber::suspend() を使って定義
  ② FiberScheduler クラスを実装：複数のFiberを管理し、全完了まで順番に resume()
  ③ タスクが交互に実行される様子を確認する出力を追加
  ※ Fiberは非プリエンプティブ（協調的）なのでsuspendしない限り他のタスクに切り替わらない点に注意`,
        hints: ['$fiber->start() でFiber開始', '$fiber->isSuspended() で中断中か確認', '$fiber->resume() で再開'],
        referenceAnswer: `<?php
function task1(): void
{
    echo "タスク1: 開始\\n";
    \\Fiber::suspend();
    echo "タスク1: ステップ2\\n";
    \\Fiber::suspend();
    echo "タスク1: 完了\\n";
}

function task2(): void
{
    echo "タスク2: 開始\\n";
    \\Fiber::suspend();
    echo "タスク2: ステップ2\\n";
    \\Fiber::suspend();
    echo "タスク2: 完了\\n";
}

class FiberScheduler
{
    /** @var \\Fiber[] */
    private array $queue = [];

    public function add(callable $task): void
    {
        $this->queue[] = new \\Fiber($task);
    }

    public function run(): void
    {
        // 全Fiberを開始
        foreach ($this->queue as $fiber) {
            $fiber->start();
        }

        // 全完了まで繰り返しresume
        while (true) {
            $running = false;
            foreach ($this->queue as $fiber) {
                if ($fiber->isSuspended()) {
                    $fiber->resume();
                    $running = true;
                }
            }
            if (!$running) break;
        }
    }
}

$scheduler = new FiberScheduler();
$scheduler->add('task1');
$scheduler->add('task2');
$scheduler->run();
// タスク1: 開始
// タスク2: 開始
// タスク1: ステップ2
// タスク2: ステップ2
// タスク1: 完了
// タスク2: 完了`,
      },
    ],
  },
];

export function getCategoryById(id: string) {
  return categories.find(c => c.id === id);
}
