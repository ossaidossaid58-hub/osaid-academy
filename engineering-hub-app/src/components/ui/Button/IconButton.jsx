import clsx from "clsx";

export default function IconButton({

icon:Icon,

className,

...props

}){

return(

<button

className={clsx(

`
flex
h-12
w-12
items-center
justify-center
rounded-2xl
border
border-white/10
bg-white/5
transition
hover:bg-cyan-500
hover:border-cyan-500
`,

className

)}

{...props}

>

<Icon size={20}/>

</button>

)

}