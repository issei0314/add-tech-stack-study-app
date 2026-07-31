const test=require("node:test");const assert=require("node:assert/strict");const core=require("../study-core.js");
test("出力を正規化して比較する",()=>assert.equal(core.compareOutput("A  \r\nB\n","A\nB").pass,true));
test("異なる出力を検出する",()=>assert.equal(core.compareOutput("2","3").pass,false));
test("エラー行と種類を取得する",()=>{const t='File "<student-code>", line 2\nNameError: x';assert.equal(core.parseErrorLine(t),2);assert.equal(core.parseErrorType(t),"NameError");});
test("バックアップ形式を検証する",()=>{assert.equal(core.validateBackup({format:"add-tech-stack-progress",version:2,storage:{}}),true);assert.equal(core.validateBackup({}),false);});
