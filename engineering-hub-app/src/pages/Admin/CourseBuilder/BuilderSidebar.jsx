import {
    BookOpen,
    Video,
    FileText,
    Settings,
    Eye,
    Upload
} from "lucide-react";

const items=[

{
icon:BookOpen,
label:"معلومات الكورس"
},

{
icon:Video,
label:"الفصول"
},

{
icon:FileText,
label:"الاختبارات"
},

{
icon:Upload,
label:"الملفات"
},

{
icon:Eye,
label:"المعاينة"
},

{
icon:Settings,
label:"الإعدادات"
}

]

export default function BuilderSidebar(){

return(

<aside
className="
w-72
border-l
border-white/10
bg-[#08101f]
p-6
"
>

<h2 className="mb-8 text-2xl font-black text-white">

Course Builder

</h2>

<div className="space-y-3">

{items.map(item=>{

const Icon=item.icon

return(

<button
key={item.label}
className="
flex
w-full
items-center
gap-4
rounded-2xl
p-4
text-slate-300
transition
hover:bg-cyan-500/10
hover:text-cyan-300
"
>

<Icon size={20}/>

{item.label}

</button>

)

})}

</div>

</aside>

)

}