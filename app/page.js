import fs from "node:fs";
import "./style.css";
import Boot from "./boot";
export default function Home(){
 return <><div dangerouslySetInnerHTML={{__html:fs.readFileSync("home.html","utf8")}}/><Boot/></>
}
