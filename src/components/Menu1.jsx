import burgur from "../assets/bur.png";

function Menu1() {
  const items = [
    { img: burgur, title: "New In the Club" },
    { img: burgur, title: "Burger" },
    { img: burgur, title: "Sides" },
    { img: burgur, title: "Fries" },
    { img: burgur, title: "Deserts and Beverages" },
    { img: burgur, title: "Launch Offer @99" },
    { img: burgur, title: "Wraps" },
    { img: burgur, title: "Salads" },
  ];
  return (
    <div className="flex flex-col items-center mt-20 relative mb-10">
      <span className="tracking-widest  text-4xl font-bold  ">Menu</span>
      {/* menu */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 absolute mt-20 gap-10 pb-20">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex flex-col items-center backdrop-blur-sm shadow-xl rounded-2xl bg-gradient-to-b from-gray-400 to-gray-600 hover:scale-105 "
          >
            <img src={item.img} alt="" />
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu1;
