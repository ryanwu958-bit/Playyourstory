// Run on Node 24. This command reads local files only.
import { readFileSync, existsSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { memories } from './memory-cases.mjs'
import { checkCorpus, checkCircuits, compare, score } from './memory-score.mjs'

const usage = [
  'node tools/memory-bench.mjs check',
  'node tools/memory-bench.mjs prompts',
  'node tools/memory-bench.mjs score responses.jsonl [--full] [--partial]',
  'node tools/memory-bench.mjs compare before.jsonl after.jsonl',
  'node tools/memory-bench.mjs circuit [local-module.mjs]'
].join('\n')
const print = value => console.log(JSON.stringify(value,null,2))
const local = file => new URL(file,import.meta.url)

export function engineFile() {
  return local('../scene-design.mjs')
}
export async function loadEngine() { return import(engineFile()) }
export async function loadCircuit() {
  const file = new URL('pet-circuit.mjs',engineFile())
  if (existsSync(file)) return import(file)
  return loadEngine()
}
export function decode(text) {
  const raw = text.replace(/^\uFEFF/u,'').trim()
  if (!raw) throw Error('No input rows')
  if (raw.startsWith('[')) {
    try { return JSON.parse(raw) } catch { throw Error('Malformed JSON array') }
  }
  return raw.split(/\r?\n/).flatMap((line,i)=>{
    if (!line.trim()) return []
    try { return [JSON.parse(line)] } catch { throw Error('Malformed JSON on line ' + (i+1)) }
  })
}
export function prompts() {
  // All 100 cases once, with pair members well apart. Keep IDs in the harness.
  return memories.map((_,i)=>{
    const {id,memory}=memories[i*37%memories.length]
    return {id,memory}
  })
}
export function exitStatus(report,{full=false,partial=false}={}) {
  const included = x => !partial || x.plan.status !== 'unknown'
  const covered = report.cases.filter(included)
  if (!covered.length) return 1
  if (covered.some(x=>full ? x.complete.status!=='pass' :
      x.plan.status!=='pass'||x.seen.status==='fail'||x.review.status==='fail'||x.circuit.status==='fail')) return 1
  return Number(report.pairs.some(p=>p.status==='fail' || (!partial && full && p.status!=='pass')))
}
async function run([action,...args]) {
  checkCorpus()
  if (action === 'check' && !args.length) return print(checkCorpus())
  if (action === 'prompts' && !args.length) {
    for (const p of prompts()) console.log(JSON.stringify(p))
    return
  }
  if (action === 'circuit' && args.length <= 1) {
    const source = args.length ? await import(pathToFileURL(args[0])) : await loadCircuit()
    if (typeof source.petCircuitFacts !== 'function') throw Error('Supply a local module that exports petCircuitFacts')
    const report = checkCircuits(source.petCircuitFacts)
    print(report)
    process.exitCode = Number(report.failures.length > 0)
    return
  }
  const read = file => decode(readFileSync(file==='-' ? 0 : file,'utf8'))
  if (action === 'score' && args.length > 0 && args.slice(1).every(x=>['--full','--partial'].includes(x))) {
    const {validStory}=await loadEngine()
    const report=score(read(args[0]),validStory)
    print(report)
    process.exitCode=exitStatus(report,{partial:args.includes('--partial'),full:args.includes('--full')})
    return
  }
  if (action === 'compare' && args.length === 2) {
    const {validStory}=await loadEngine()
    const [before,after]=args.map(path=>{
      const text=readFileSync(path==='-' ? 0 : path,'utf8')
      if (text.trim().startsWith('{')) {
        let report
        try { report=JSON.parse(text) } catch {}
        if (report?.version===1 && report.cases?.length===100 && report.pairs?.length===50) return report
      }
      return score(decode(text),validStory)
    })
    const changes=compare(before,after)
    print({before:before.totals,after:after.totals,changes})
    const compared=Object.values(changes).some(x=>x.unchanged+x.improved.length+x.regressed.length>0)
    process.exitCode=Number(!compared || Object.values(changes).some(x=>x.regressed.length || x.lostEvidence.length))
    return
  }
  throw Error(usage)
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url)
  run(process.argv.slice(2)).catch(err=>{console.error(err.message);process.exitCode=2})
