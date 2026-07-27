const sales=[

["محمد","AutoCAD","39$"],

["علي","Revit","49$"],

["زينب","ETABS","59$"]

]

export default function RecentSales(){

return(

<div
className="
rounded-[30px]
border
border-white/10
bg-[#0B1225]
p-8
"
>

<h2 className="text-2xl font-bold text-white">

آخر المبيعات

</h2>

<div className="mt-8 space-y-6">

{sales.map(item=>(

<div
key={item[0]}
className="flex justify-between"
>

<div>

<h4 className="text-white">

{item[0]}

</h4>

<p className="text-slate-400">

{item[1]}

</p>

</div>

<strong className="text-green-400">

{item[2]}

</strong>

</div>

))}

</div>

</div>

)

}