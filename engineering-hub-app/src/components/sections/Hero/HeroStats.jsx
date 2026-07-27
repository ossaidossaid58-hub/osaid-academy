import { motion } from "framer-motion";
import { statistics } from "./heroData";


export default function HeroStats(){

return (

<div className="
mt-20 lg:mt-28
grid
gap-8
md:grid-cols-3
">


{
statistics.map((item)=>(

<motion.div

whileHover={{
y:-8
}}

key={item.label}

className="
rounded-3xl
border
border-white/10
bg-white/5
p-8
text-center
backdrop-blur-xl
"

>


<h3 className="
text-4xl
font-black
text-cyan-400
">
{item.number}
</h3>


<p className="
mt-3
text-slate-400
">
{item.label}
</p>


</motion.div>


))
}


</div>

);

}