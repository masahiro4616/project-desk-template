// 全て架空。実プロジェクト名・実データ・非公開URLを含めない。
const PROJECTS=[
 {id:'sample-customer',category:'business',name:'顧客課題調査',description:'架空の困りごとから必要な機能を整理する。',tags:'ニーズ 事業'},
 {id:'sample-prototype',category:'business',name:'試作品制作',description:'調査結果を受けて最小機能を制作する。',tags:'制作 開発'},
 {id:'sample-test',category:'research',name:'品質テスト',description:'試作品の合格条件を定義して検証する。',tags:'レビュー 検証 テスト'},
 {id:'sample-learning',category:'research',name:'学習実験',description:'新しい方法を架空データで比較する。',tags:'研究 実験'},
 {id:'sample-support',category:'operations',name:'業務サポート',description:'作業項目と期限を整理する。',tags:'仕事 運用'}
];
const RELATIONS=[['sample-customer','sample-prototype','調査結果'],['sample-prototype','sample-test','検証対象'],['sample-learning','sample-test','評価手法']];
const CATEGORIES={business:'事業',research:'研究',operations:'運用'};