import benz from "./Images/benz.avif";
import black from "./Images/black.avif";
import opensystem from "./Images/opensystem.avif";
import stand from "./Images/stand.avif";
import belt from "./images/belt.jpg";
import frizer from "./Images/frizer.jpg";
import shoe from "./Images/shoe.jpg";
import snikers from "./Images/snikers.avif";
import bed from "./Images/bed.webp";
import cap from "./images/cap.jpg";
import iron from "./Images/iron.jpg";
import television from "./Images/television.jpg";

function App() {
  return (
    <>
      <div className="bg-gray-200">
        <h1 className="text-center text-3xl font-semibold mt-6">
          Our Products
        </h1>
        <div className="flex justify-center gap-8 p-4">
          <div className="flex flex-col items-center flex-1">
            <img
              src={benz}
              alt="Benz"
              className="w-full h-64 object-cover rounded-lg  transition hover:scale-[1.05] ease-in-out  "
            />
            <h2 className="mt-2 text-lg font-medium">Benz</h2>
          </div>

          <div className="flex flex-col items-center flex-1">
            <img
              src={black}
              alt="Laptop"
              className="w-full h-64 object-cover rounded-lg transition hover:scale-[1.05] ease-in-out"
            />
            <h2 className="mt-2 text-lg font-medium">Hp Pavilion G6</h2>
          </div>

          <div className="flex flex-col items-center flex-1">
            <img
              src={opensystem}
              alt="Laptop"
              className="w-full h-64 object-cover rounded-lg transition hover:scale-[1.05] ease-in-out"
            />
            <h2 className="mt-2 text-lg font-medium">MacBook Pro</h2>
          </div>

          <div className="flex flex-col items-center flex-1">
            <img
              src={stand}
              alt="iPhone"
              className="w-full h-64 object-cover rounded-lg transition hover:scale-[1.05] ease-in-out"
            />
            <h2 className="mt-2 text-lg font-medium">iPhone 16</h2>
          </div>
        </div>

        <h1 className="text-center text-3xl font-semibold mt-6 bg-amber-700">
          {" "}
          Top Sellers{" "}
        </h1>
        <div className="flex justify-center gap-8 p-4">
          <div>
            <img
              src={belt}
              alt="belt"
              className="w-full h-64 object-cover rounded-lg transition hover:scale-[1.05] ease-in-out"
            />
            <h2 className="mt-2 text-lg font-medium">Belt</h2>
          </div>

          <div>
            <img
              src={frizer}
              alt="image of frizer"
              className="w-full h-64 object-cover rounded-lg transition hover:scale-[1.05] ease-in-out"
            />
            <h2 className="mt-2 text-lg font-medium">Frizer</h2>
          </div>

          <div>
            <img
              src={shoe}
              alt="image of shoe"
              className="w-full h-64 object-cover rounded-lg transition hover:scale-[1.05] ease-in-out"
            />
            <h2 className="mt-2 text-lg font-medium">Sport Shoe</h2>
          </div>

          <div>
            <img
              src={snikers}
              alt="image of snikers"
              className="w-full h-64 object-cover rounded-lg transition hover:scale-[1.05] ease-in-out"
            />
            <h2 className="mt-2 text-lg font-medium">Snikers</h2>
          </div>
        </div>

        <h1 className="text-center text-3xl font-semibold mt-6 bg-amber-700">
          Limited Stock deals | Up to 70% Off
        </h1>
        <div className="flex justify-center gap-8 p-4">
          <div>
            <img
              src={bed}
              alt="image of bed"
              className="w-full h-64 object-cover rounded-lg transition hover:scale-[1.05] ease-in-out"
            />
            <h2 className="mt-2 text-lg font-medium">Bed</h2>
          </div>

          <div>
            <img
              src={cap}
              alt="image of cap"
              className="w-full h-64 object-cover rounded-lg transition hover:scale-[1.05] ease-in-out"
            />
            <h2 className="mt-2 text-lg font-medium">Cap</h2>
          </div>

          <div>
            <img
              src={iron}
              alt="image of iron"
              className="w-full h-64 object-cover rounded-lg transition hover:scale-[1.05] ease-in-out"
            />
            <h2 className="mt-2 text-lg font-medium">Iron</h2>
          </div>

          <div>
            <img
              src={television}
              alt="image of television"
              className="w-full h-64 object-cover rounded-lg transition hover:scale-[1.05] ease-in-out"
            />
            <h2 className="mt-2 text-lg font-medium">Television</h2>
          </div>
        </div>

        <div className="bg-gray-200">
          <h1 className="text-center text-3xl font-semibold mt-6 bg-amber-700">
            Jumex Nigeria - Nigeria's No. 1 Shopping Destination
          </h1>
          <p className="text-center m-8 p-2">
            Jumex Nigeria is the largest online shopping website in Nigeria. We
            offer a platform where customers in any part of Nigeria can find and
            shop for all they need in one online store and that platform is the
            Jumex shopping website. On the Jumex mobile app or website, you can
            shop from the comfort of your home or during work breaks and get
            everything delivered fast without you having to stress or move an
            inch. Be it fashion, electronics, mobile phones, computers, or your
            everyday groceries you can get everything you need on Jumex online
            store.
          </p>
        </div>
      </div>
    </>
  );
}

export default App;
