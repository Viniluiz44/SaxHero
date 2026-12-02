"use client";
import {parseMidi} from "../lib/parseMidi";
export default function MidiUploader({onLoaded}:any){return <input type="file" accept=".mid,.midi" onChange={async e=>{const f=(e.target as HTMLInputElement).files?.[0]; if(!f) return; onLoaded(await parseMidi(f));}}/>}