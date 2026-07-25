import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaDraftingCompass,
  FaBuilding,
  FaCode,
  FaPlay,
} from "react-icons/fa";


function Hero() {
  return (
    <section
      className="
      relative min-h-screen overflow-hidden
      bg-[#081B33] text-white
      flex items-center
      "
      dir="rtl"
    >

      {/* خلفية هندسية */}
      <div className="absolute inset-0">

        <div
          className="
          absolute top-20 right-20
          w-72 h-72
          bg-cyan-500/20
          rounded-full
          blur-3xl
          "
        />

        <div
          className="
          absolute bottom-20 left-20
          w-96 h-96
          bg-yellow-400/10
          rounded-full
          blur-3xl
          "
        />


        {/* شبكة هندسية */}
        <div
          className="
          absolute inset-0
          opacity-20
          "
          style={{
            backgroundImage:
              "linear-gradient(#38bdf8 1px, transparent 1px),linear-gradient(90deg,#38bdf8 1px,transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

      </div>



      <div
        className="
        relative z-10
        max-w-7xl
        mx-auto
        px-8
        grid
        lg:grid-cols-2
        gap-12
        items-center
        pt-20
        "
      >


        {/* النص */}
        <motion.div

          initial={{
            opacity:0,
            x:50
          }}

          animate={{
            opacity:1,
            x:0
          }}

          transition={{
            duration:0.8
          }}

        >


          <div
            className="
            inline-flex
            items-center
            gap-2
            bg-white/10
            backdrop-blur-xl
            border
            border-white/20
            px-5 py-2
            rounded-full
            mb-6
            "
          >

            <FaDraftingCompass
              className="text-yellow-400"
            />

            <span>
              منصة هندسية احترافية
            </span>

          </div>



          <h1
            className="
            text-5xl
            md:text-7xl
            font-black
            leading-tight
            "
          >

            تعلم الهندسة
            <br />

            <span
              className="
              text-transparent
              bg-clip-text
              bg-gradient-to-r
              from-cyan-400
              to-yellow-400
              "
            >
              بطريقة احترافية
            </span>


          </h1>



          <p
            className="
            mt-6
            text-xl
            text-gray-300
            leading-9
            max-w-xl
            "
          >

            Engineering Hub by Ossaid Alrawi

            <br />

            أول منصة هندسية تجمع بين التعليم،
            البرامج الهندسية، والخدمات التقنية
            للمهندسين والطلاب.

          </p>



          <div
            className="
            flex
            flex-wrap
            gap-4
            mt-10
            "
          >

            <button
              className="
              group
              bg-cyan-500
              hover:bg-cyan-400
              text-black
              font-bold
              px-8
              py-4
              rounded-2xl
              flex
              items-center
              gap-3
              transition
              "
            >

              ابدأ التعلم

              <FaArrowLeft
                className="
                group-hover:-translate-x-2
                transition
                "
              />

            </button>



            <button
              className="
              bg-white/10
              backdrop-blur
              border
              border-white/20
              px-8
              py-4
              rounded-2xl
              flex
              items-center
              gap-3
              hover:bg-white/20
              transition
              "
            >

              <FaPlay />

              شاهد المنصة

            </button>


          </div>



          {/* الاحصائيات */}
          <div
            className="
            grid
            grid-cols-3
            gap-5
            mt-14
            "
          >

            <Stat
              number="5000+"
              title="طالب"
            />

            <Stat
              number="120+"
              title="دورة"
            />

            <Stat
              number="20+"
              title="مدرب"
            />

          </div>


        </motion.div>






        {/* الجانب الهندسي */}
        <motion.div

          initial={{
            opacity:0,
            scale:0.8
          }}

          animate={{
            opacity:1,
            scale:1
          }}

          transition={{
            duration:1
          }}

          className="
          relative
          "

        >


          <div
            className="
            relative
            w-full
            h-[500px]
            "
          >


            <motion.div

              animate={{
                y:[0,-20,0]
              }}

              transition={{
                repeat:Infinity,
                duration:4
              }}

              className="
              absolute
              inset-10
              rounded-3xl
              bg-gradient-to-br
              from-cyan-400/30
              to-yellow-400/20
              backdrop-blur-xl
              border
              border-white/20
              flex
              items-center
              justify-center
              "

            >


              <div
                className="
                text-center
                "
              >

                <FaBuilding
                  className="
                  mx-auto
                  text-cyan-400
                  "
                  size={120}
                />


                <h2
                  className="
                  text-3xl
                  font-bold
                  mt-8
                  "
                >

                  Engineering Hub

                </h2>


                <p
                  className="
                  text-gray-300
                  mt-3
                  "
                >

                  Build Your Engineering Future

                </p>


              </div>


            </motion.div>



            <FloatingCard
              icon={<FaCode />}
              text="برامج هندسية"
              position="top-5 right-0"
            />


            <FloatingCard
              icon={<FaDraftingCompass />}
              text="تصميم هندسي"
              position="bottom-10 left-0"
            />


          </div>


        </motion.div>



      </div>


    </section>
  );
}



function Stat({number,title}){

  return (

    <div
      className="
      bg-white/10
      backdrop-blur
      border
      border-white/10
      rounded-xl
      p-4
      text-center
      "
    >

      <h3
        className="
        text-2xl
        font-bold
        text-cyan-400
        "
      >
        {number}
      </h3>

      <p className="text-gray-300">
        {title}
      </p>

    </div>

  );

}



function FloatingCard({
  icon,
  text,
  position
}){

  return (

    <motion.div

      animate={{
        y:[0,15,0]
      }}

      transition={{
        repeat:Infinity,
        duration:3
      }}

      className={`
      absolute
      ${position}
      bg-white/10
      backdrop-blur-xl
      border
      border-white/20
      rounded-2xl
      px-5
      py-4
      flex
      items-center
      gap-3
      `}
    >

      <span
        className="
        text-yellow-400
        "
      >
        {icon}
      </span>


      {text}


    </motion.div>

  );

}


export default Hero;