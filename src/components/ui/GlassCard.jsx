import clsx from "clsx";

export default function GlassCard({

children,

className

}){

return(

<div

className={clsx(

`
rounded-[30px]
border
border-white/10
bg-white/5
backdrop-blur-xl
`,

className

)}

>

{children}

</div>

)

}