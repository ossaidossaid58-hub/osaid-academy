import { motion } from "framer-motion";
import clsx from "clsx";

export default function Button({

    children,

    className,

    variant="primary",

    size="md",

    ...props

}){

const variants={

primary:
`
bg-cyan-500
hover:bg-cyan-400
text-white
`,

secondary:
`
bg-white/5
border
border-white/10
text-white
hover:bg-white/10
`,

outline:
`
border
border-cyan-500
text-cyan-400
hover:bg-cyan-500/10
`,

danger:
`
bg-red-500
text-white
hover:bg-red-400
`

}

const sizes={

sm:"px-4 py-2 text-sm",

md:"px-6 py-3",

lg:"px-8 py-4 text-lg"

}

return(

<motion.button

whileHover={{
scale:1.03
}}

whileTap={{
scale:.98
}}

className={clsx(

`
rounded-2xl
font-semibold
transition-all
duration-300
`,

variants[variant],

sizes[size],

className

)}

{...props}

>

{children}

</motion.button>

)

}