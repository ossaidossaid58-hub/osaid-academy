import clsx from "clsx";

export default function Card({

children,

className,

...props

}){

return(

<div

className={clsx(

`
rounded-[30px]
border
border-white/10
bg-[#0B1225]
overflow-hidden
`,

className

)}

{...props}

>

{children}

</div>

)

}