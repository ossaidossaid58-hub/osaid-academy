import { motion } from "framer-motion";
import { engineeringTools } from "./heroData";


export default function FloatingCards(){

return (

<div className="
relative
h-[420px] lg:h-[500px]
w-full
">


{engineeringTools.map((item,index)=>(

<motion.div

key={item.name}

animate={{
y:[0,-20,0],
}}

transition={{
duration:4+index,
repeat:Infinity,
ease:"easeInOut"
}}

className={`
absolute
w-40 
lg:w-48
rounded-3xl
border
border-white/10
bg-white/5
p-5
backdrop-blur-xl
shadow-2xl
`}
style={{
top:[
"8%",
"42%",
"18%",
"60%"
][index],
left:[
"5%",
"55%",
"35%",
"65%"
][index]
}}

>

<div className="
h-14
w-14
rounded-2xl
bg-gradient-to-br
from-cyan-400
to-blue-600
mb-5
"/>


<h3 className="
text-xl
font-bold
text-white
">
{item.name}
</h3>


<p className="
mt-2
text-sm
text-slate-400
">
{item.type}
</p>


</motion.div>


))}


</div>

);

}