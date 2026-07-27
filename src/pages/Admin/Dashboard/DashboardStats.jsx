import {
    Users,
    GraduationCap,
    DollarSign,
    TrendingUp
} from "lucide-react";

const stats=[

{
title:"الطلاب",
value:"2,450",
icon:Users
},

{
title:"الكورسات",
value:"48",
icon:GraduationCap
},

{
title:"الإيرادات",
value:"$18,450",
icon:DollarSign
},

{
title:"النمو",
value:"+32%",
icon:TrendingUp
}

]

export default function DashboardStats(){

return(

<section className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

{stats.map(item=>{

const Icon=item.icon

return(

<div
key={item.title}
className="
rounded-[28px]
border
border-white/10
bg-[#0B1225]
p-7
"
>

<div className="flex items-center justify-between">

<div>

<p className="text-slate-400">

{item.title}

</p>

<h2 className="mt-3 text-4xl font-black text-white">

{item.value}

</h2>

</div>

<div
className="
flex
h-16
w-16
items-center
justify-center
rounded-2xl
bg-cyan-500/10
"
>

<Icon
size={30}
className="text-cyan-400"
/>

</div>

</div>

</div>

)

})}

</section>

)

}