"use client";
import {useEffect} from "react";
import {gsap} from "gsap";
import * as THREE from "three";
import setup from "./setup";
export default function Boot(){
 useEffect(()=>{if(!window.jarsReady){setup(THREE,gsap);window.jarsReady=true}},[]);
 return null;
}
