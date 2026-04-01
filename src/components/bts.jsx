"use client";

export default function BTSStack() {
  const videos = [
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
  ];

  return (
    <section className="h-screen bg-black flex justify-center items-center">

      {/* Scroll container */}
      <div className="h-full w-full overflow-y-scroll snap-y snap-mandatory no-scrollbar">

        {videos.map((video, index) => (
          <div
            key={index}
            className="h-screen flex items-center justify-center snap-center"
          >
            <div className="w-[280px] md:w-[340px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl border border-white/10">

              <video
                src={video}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />

            </div>
          </div>
        ))}

      </div>

    </section>
  );
}