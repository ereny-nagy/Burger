import burgur from "../assets/burgur.png";
import frame5 from "../assets/Frame 5.png";
import frame6 from "../assets/Frame 6.png";
import frame7 from "../assets/Frame 7.png";
import frame8 from "../assets/Frame 8.png";
function Hero() {
  return (
    <div className="flex justify-between mx-20 items-center relative">
      {/* text */}
      <div className="flex flex-col  items-center text-center mt-30 max-w-[450px] ">
        <span className="uppercase font-medium tracking-[10px] text-3xl opacity-50 ">
          the unlimited
        </span>
        <span className=" font-extrabold  text-7xl mt-3">Burgur Club</span>
        <p className="text-xl opacity-30  tracking-widest mt-3">
          Lorem ipsum dolor sit amet consectetur.
        </p>
        {/* icons */}
        <div className="flex justify-center mt-20 scale-50 gap-10 absolute translate-y-[140%] ">
          <img src={frame5} alt="" />
          <img src={frame6} alt="" />
          <img src={frame7} alt="" />
          <img src={frame8} alt="" />
        </div>
      </div>
      {/* image */}
      <div className="flex  max-w-[450px] mt-20 scale-125 shadow-down">
        <img src={burgur} alt="" />
      </div>
      {/* dots */}
    </div>
  );
}

export default Hero;
