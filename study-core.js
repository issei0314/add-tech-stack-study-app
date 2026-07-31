(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;if(root)root.StudyAppCore=api;})(typeof window!=="undefined"?window:globalThis,function(){
function normalizeOutput(v){return String(v==null?"":v).replace(/\r\n?/g,"\n").split("\n").map(l=>l.replace(/[ \t]+$/g,"")).join("\n").trim();}
function compareOutput(actual,expected){actual=normalizeOutput(actual);expected=normalizeOutput(expected);return{pass:actual===expected,actual,expected};}
function parseErrorLine(t){const m=[...String(t||"").matchAll(/File ["'][^"']+["'], line (\d+)/g)];return m.length?Number(m[m.length-1][1]):null;}
function parseErrorType(t){const last=String(t||"").trim().split(/\r?\n/).pop()||"";const m=last.match(/^([A-Za-z]+(?:Error|Exception)):/);return m?m[1]:"PythonError";}
function getErrorGuide(type){return({SyntaxError:"文法エラーです。括弧、コロン、クォートの閉じ忘れを確認しましょう。",IndentationError:"字下げのエラーです。ブロック内を半角スペース4個でそろえましょう。",TabError:"タブとスペースが混在しています。字下げをスペースに統一しましょう。",NameError:"未定義の名前です。変数名のスペルと代入の順序を確認しましょう。",TypeError:"値の種類が処理に合いません。type()で型を確認しましょう。",ValueError:"値の形式が処理に合いません。変換前の内容を確認しましょう。",IndexError:"リストの範囲外です。要素数と0始まりの位置を確認しましょう。",KeyError:"辞書にキーがありません。スペルを確認するかget()を使いましょう。",ZeroDivisionError:"0では割れません。割る前に値を確認しましょう。"}[type]||"最後のエラーメッセージと示された行を確認し、小さく分けて試しましょう。");}
function validateBackup(v){return!!(v&&v.format==="add-tech-stack-progress"&&Number.isInteger(v.version)&&v.version>=1&&v.storage&&typeof v.storage==="object"&&!Array.isArray(v.storage));}
return{normalizeOutput,compareOutput,parseErrorLine,parseErrorType,getErrorGuide,validateBackup};});
