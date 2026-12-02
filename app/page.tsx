"use client";
import {useState} from "react";
import MidiUploader from "../components/MidiUploader";
import Highway from "../components/Highway";
export default function Page(){const [notes,setNotes]=useState([] as any[]);return <main style={{padding:20}}><h1>Sax Hero</h1><MidiUploader onLoaded={setNotes}/>{notes.length>0 && <Highway notes={notes}/>}</main>}