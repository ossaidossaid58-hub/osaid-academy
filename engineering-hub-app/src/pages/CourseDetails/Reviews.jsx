import {
  Star,
  ThumbsUp,
} from "lucide-react";

const reviews = [
  {
    name: "محمد علي",
    rating: 5,
    comment:
      "أفضل كورس AutoCAD شاهدته، الشرح مرتب وسهل جداً.",
  },
  {
    name: "سيف أحمد",
    rating: 5,
    comment:
      "المشاريع العملية ممتازة وساعدتني في العمل مباشرة.",
  },
  {
    name: "علي حسن",
    rating: 4,
    comment:
      "المحتوى رائع وأتمنى إضافة مشاريع أكثر.",
  },
];

export default function Reviews() {
  return (
    <section>

      <h2 className="text-4xl font-black text-white">
        تقييمات الطلاب
      </h2>

      {/* Summary */}

      <div className="mt-10 rounded-[32px] bg-[#0B1225] p-8">

        <div className="flex flex-wrap items-center gap-10">

          <div>

            <h3 className="text-6xl font-black text-white">
              4.9
            </h3>

            <div className="mt-3 flex gap-1">

              {[1,2,3,4,5].map((i)=>(
                <Star
                  key={i}
                  className="fill-yellow-400 text-yellow-400"
                  size={20}
                />
              ))}

            </div>

            <p className="mt-3 text-slate-400">
              من 1245 تقييم
            </p>

          </div>

          <div className="flex-1 space-y-4">

            {[5,4,3,2,1].map((star)=>(
              <div
                key={star}
                className="flex items-center gap-4"
              >

                <span className="w-5 text-white">
                  {star}
                </span>

                <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/10">

                  <div
                    className="h-full rounded-full bg-cyan-500"
                    style={{
                      width:
                        star===5
                          ?"88%"
                          :star===4
                          ?"10%"
                          :star===3
                          ?"2%"
                          :"0%"
                    }}
                  />

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

      {/* Comments */}

      <div className="mt-10 space-y-6">

        {reviews.map((review)=>(

          <div
            key={review.name}
            className="rounded-[30px] bg-[#0B1225] p-7"
          >

            <div className="flex items-center justify-between">

              <h3 className="font-bold text-white">
                {review.name}
              </h3>

              <div className="flex gap-1">

                {Array.from({length:review.rating}).map((_,i)=>(
                  <Star
                    key={i}
                    className="fill-yellow-400 text-yellow-400"
                    size={18}
                  />
                ))}

              </div>

            </div>

            <p className="mt-5 leading-8 text-slate-400">
              {review.comment}
            </p>

            <button className="mt-6 flex items-center gap-2 text-cyan-400">

              <ThumbsUp size={17}/>

              مفيد

            </button>

          </div>

        ))}

      </div>

    </section>
  );
}