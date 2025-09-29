
function MobileComp() {

     const backers = [
    { id: 1, name: "YZiLabs", imgUrl: "/img/logo-1.webp" },
    { id: 2, name: "Coinbase Ventures", imgUrl: "/img/logo-2.webp" },
    { id: 3, name: "Pantera Capital", imgUrl: "/img/logo-3.webp" },
    { id: 4, name: "DeFiance Capital", imgUrl: "/img/logo-4.webp" },
    { id: 5, name: "Animoca Brands", imgUrl: "/img/logo-5.webp" },
    { id: 6, name: "SkyVision Capital", imgUrl: "/img/logo-6.webp" },
    { id: 7, name: "Play Venture", imgUrl: "/img/logo-7.webp" },
    { id: 8, name: "Vessel Capital", imgUrl: "/img/logo-6.webp" },
    { id: 9, name: "Arche Fund", imgUrl: "/img/logo-7.webp" },
  ];
  return (
    <>
      <section className="px-4 py-12 bg-black md:hidden">
        <div className="">
          <p className="max-w-[70%] font-medium mb-8 text-white text-base">
            Our partners{" "}
            <span className="!text-neutral-600">
              include top-tier VCs, funds, and companies, providing expertise,
              network and resources to fuel our project's success.
            </span>
          </p>
        </div>

        <ul className="bg-amber-700">
          {backers.map((b) => (
            <li
              key={b.id}
              className="flex items-center text-2xl font-bold py-4 border-b border-neutral-800 last:border-b-0"
            >
              <span
                className="font-bayon transition-colors duration-300 !text-white flex gap-6 items-center"
              >
                <span className="uppercase text-xs font-light !text-neutral-600">
                  Backers
                </span>{" "}
                {b.name}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default MobileComp;