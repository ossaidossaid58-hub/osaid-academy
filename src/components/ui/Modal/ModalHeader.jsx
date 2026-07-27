export default function ModalHeader({

title,

description

}){

return(

<div className="border-b border-white/10 p-8">

<h2 className="text-3xl font-black text-white">

{title}

</h2>

{description &&(

<p className="mt-3 text-slate-400">

{description}

</p>

)}

</div>

)

}