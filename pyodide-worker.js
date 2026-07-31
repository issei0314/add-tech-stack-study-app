const BASE="https://cdn.jsdelivr.net/pyodide/v0.27.0/full/";let runtime=null;
async function ready(){if(runtime)return runtime;importScripts(BASE+"pyodide.js");runtime=await loadPyodide({indexURL:BASE});return runtime;}
self.onmessage=async e=>{const m=e.data||{};if(m.type==="init"){try{await ready();postMessage({type:"ready"});}catch(error){postMessage({type:"init-error",message:String(error)});}return;}if(m.type!=="run")return;try{const py=await ready();py.globals.set("__user_code__",String(m.code||""));const raw=await py.runPythonAsync(`
import io,json,sys,traceback
_old=sys.stdout
sys.stdout=io.StringIO()
_data={"output":"","error":None,"errorType":None}
try:
    exec(compile(__user_code__,"<student-code>","exec"),{})
    _data["output"]=sys.stdout.getvalue()
except BaseException as exc:
    _data["output"]=sys.stdout.getvalue()
    _data["error"]=traceback.format_exc()
    _data["errorType"]=type(exc).__name__
finally:
    sys.stdout=_old
json.dumps(_data,ensure_ascii=False)
`);postMessage({type:"result",id:m.id,result:JSON.parse(String(raw))});}catch(error){postMessage({type:"result",id:m.id,result:{output:"",error:String(error),errorType:"RuntimeError"}});}};
