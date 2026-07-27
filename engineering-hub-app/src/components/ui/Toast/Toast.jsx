import { CheckCircle2 } from "lucide-react";

export default function Toast({

message

}){

return(

<div
className="
flex
items-center
gap-4
rounded-2xl
border
border-green-500/30
bg-green-500/10
p-5
shadow-xl
"
>

<CheckCircle2
className="text-green-400"
/>

<span className="text-white">

{message}

</span>

</div>

)

}