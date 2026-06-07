import { useEffect, useState } from "react";
import webImg from "../photo.png";


const Page = () => {
  const images = [
    "https://picsum.photos/id/1015/1200/500",
    "https://picsum.photos/id/1016/1200/500",
    "https://picsum.photos/id/1018/1200/500",
  ];

  const [current, setCurrent] = useState(0);

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleExplore = () => {
    document.getElementById("site-content")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div>
      {/* Navbar */}
      <div className="w-full bg-indigo-200 flex items-center justify-between px-6 py-0.5">
        <div className="bg-indigo-300 px-4 py-2 rounded">
          <h1 className="font-bold text-xl">Coding Snipers</h1>
        </div>

        <div>
          <ul className="flex gap-6 items-center">
            <li className="cursor-pointer">Course</li>
            <li className="cursor-pointer">Practice</li>
            <li className="cursor-pointer">Problem</li>
            <li className="cursor-pointer">Game</li>

            <li className="px-3 py-2 bg-indigo-700 text-white font-bold rounded cursor-pointer">
              Login
            </li>

            <li className="px-3 py-2 bg-indigo-700 text-white font-bold rounded cursor-pointer">
              Signup
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-[#D1D3D8]">

      <div className="landigepage_imaige">
        <img src={webImg} alt="web" />
        <div className="landing_quote">
          <h1>Code Smart, Build the future</h1>
          <p>learn programming with real world projects and modern technology.</p>
          <button type="button" onClick={handleExplore}>
            Explore
          </button>
        </div>
      </div>

      {/* Slider */}
      <div className="w-full flex justify-center items-center py-10 bg-[#D1D3D8]">
        <div className="relative w-[95%] md:w-[85%] lg:w-[75%]">
          <img
            src={images[current]}
            alt="slider"
            className="w-full h-[120px] sm:h-[200px] md:h-[300px] lg:h-[300px] object-cover rounded-2xl duration-500"
          />

          {/* Left Button */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 left-3 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-10 h-10 rounded-full text-2xl flex items-center justify-center"
            aria-label="Previous slide"
          >
            ❮
          </button>

          {/* Right Button */}
          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-3 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-10 h-10 rounded-full text-2xl flex items-center justify-center"
            aria-label="Next slide"
          >
            ❯
          </button>
        </div>
      </div>


     {/* course section */}
{/* 
     <div class="big-container">
<div class="box">
<div class="container">
 <h1>JAVA</h1>
 <button class="mybutton">Enroll Now</button>
</div>
</div>

<div class="box">
<div class="container">
 <h1>JAVASCRIPT</h1>
 <button class="mybutton">Enroll Now</button>
</div>
</div>

<div class="box">
<div class="container">
 <h1>C++</h1>
 <button class="mybutton">Enroll Now</button>
</div>
</div>

<div class="box">
<div class="container">
 <h1>PYTHON</h1>
 <button class="mybutton">Enroll Now</button>
</div>
</div>

</div> */}









      {/* Hero Section */}
      <div className="p-0 py-0 text-indigo-700 font-bold text-4xl bg-[#D1D3D8] text-center">
        Code Smart <br />
        Sniper for Developers
      </div>

      </div>

    </div>
  );
};

export default Page;
