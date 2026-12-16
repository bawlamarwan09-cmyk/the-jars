"use client";
import {useEffect} from "react";
import {gsap} from "gsap";
import * as THREE from "three";
import catalog from "../menu.cjs";
import setup from "./setup";
export default function Boot(){
 useEffect(()=>{if(!window.jarsReady){setup(THREE,gsap,catalog);window.jarsReady=true}},[]);
 return null;
}
