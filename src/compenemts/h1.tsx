import { useState } from "react";
import {
  Snowflake,
  Waves,
  Monitor,
  Wind,
  Sunrise,
  Moon,
} from "lucide-react";

function Homepage1() {
  const [fridge, setFridge] = useState(false);
  const [washer, setWasher] = useState(false);
  const [desktop, setDesktop] = useState(false);
  const [air, setAir] = useState(false);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Popular Devices */}
        <div className="bg-white rounded-3xl border border-gray-200 p-5 shadow-sm">
          <h2 className="text-xl font-semibold mb-5">Popular Devices</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Refrigerator */}
            <div className="border border-gray-200 rounded-2xl p-4 hover:shadow-md transition">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-lg">Refrigerator</h3>
                  <Snowflake className="text-purple-500 mt-4" size={26} />
                </div>
                <div className="text-right">
                  <p className={`text-sm mb-3 font-medium ${fridge ? "text-green-600" : "text-gray-400"}`}>
                    {fridge ? "ON" : "OFF"}
                  </p>
                  <button
                    onClick={() => setFridge(!fridge)}
                    className={`w-12 h-7 rounded-full p-1 flex items-center transition-all duration-300 hover:scale-105 cursor-pointer ${
                      fridge ? "bg-purple-500 justify-end" : "bg-gray-200 justify-start"
                    }`}
                  >
                    <div className="w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300"></div>
                  </button>
                </div>
              </div>
            </div>

            {/* Washer */}
            <div className="border border-gray-200 rounded-2xl p-4 hover:shadow-md transition">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-lg">Washer</h3>
                  <Waves className="text-purple-500 mt-4" size={26} />
                </div>
                <div className="text-right">
                  <p className={`text-sm mb-3 font-medium ${washer ? "text-green-600" : "text-gray-400"}`}>
                    {washer ? "ON" : "OFF"}
                  </p>
                  <button
                    onClick={() => setWasher(!washer)}
                    className={`w-12 h-7 rounded-full p-1 flex items-center transition-all duration-300 hover:scale-105 cursor-pointer ${
                      washer ? "bg-purple-500 justify-end" : "bg-gray-200 justify-start"
                    }`}
                  >
                    <div className="w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300"></div>
                  </button>
                </div>
              </div>
            </div>

            {/* Desktop PC */}
            <div className="border border-gray-200 rounded-2xl p-4 hover:shadow-md transition">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-lg">Desktop PC</h3>
                  <Monitor className="text-purple-500 mt-4" size={26} />
                </div>
                <div className="text-right">
                  <p className={`text-sm mb-3 font-medium ${desktop ? "text-green-600" : "text-gray-400"}`}>
                    {desktop ? "ON" : "OFF"}
                  </p>
                  <button
                    onClick={() => setDesktop(!desktop)}
                    className={`w-12 h-7 rounded-full p-1 flex items-center transition-all duration-300 hover:scale-105 cursor-pointer ${
                      desktop ? "bg-purple-500 justify-end" : "bg-gray-200 justify-start"
                    }`}
                  >
                    <div className="w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300"></div>
                  </button>
                </div>
              </div>
            </div>

            {/* Air Conditioning */}
            <div className="border border-gray-200 rounded-2xl p-4 hover:shadow-md transition">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-lg">Air Conditioning</h3>
                  <Wind className="text-purple-500 mt-4" size={26} />
                </div>
                <div className="text-right">
                  <p className={`text-sm mb-3 font-medium ${air ? "text-green-600" : "text-gray-400"}`}>
                    {air ? "ON" : "OFF"}
                  </p>
                  <button
                    onClick={() => setAir(!air)}
                    className={`w-12 h-7 rounded-full p-1 flex items-center transition-all duration-300 hover:scale-105 cursor-pointer ${
                      air ? "bg-purple-500 justify-end" : "bg-gray-200 justify-start"
                    }`}
                  >
                    <div className="w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300"></div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scene */}
        <div className="bg-white rounded-3xl border border-gray-200 p-5 shadow-sm">
          <h2 className="text-xl font-semibold mb-5">Scene</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-gray-200 rounded-2xl p-5 hover:shadow-md hover:border-purple-300 transition cursor-pointer">
              <div className="flex items-center gap-4">
                <Sunrise className="text-purple-500" size={28} />
                <div>
                  <h3 className="font-semibold text-xl">Good Morning</h3>
                  <p className="text-gray-500">Scene</p>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-2xl p-5 hover:shadow-md hover:border-purple-300 transition cursor-pointer">
              <div className="flex items-center gap-4">
                <Moon className="text-purple-500" size={28} />
                <div>
                  <h3 className="font-semibold text-xl">Good Night</h3>
                  <p className="text-gray-500">Scene</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom big card */}
      <div className="bg-white rounded-3xl border border-gray-200 p-5 md:p-7 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center justify-center gap-4 mb-8 flex-wrap">
              <div className="bg-gray-100 rounded-full px-4 py-2">09:30 PM</div>
              <span className="text-gray-500">to</span>
              <div className="bg-gray-100 rounded-full px-4 py-2">01:30 AM</div>
            </div>

            <div className="flex justify-center mb-8">
              <div className="relative w-52 h-52">
                <div className="absolute inset-0 rounded-full border-14 border-gray-100"></div>
                <div
                  className="absolute inset-0 rounded-full border-14 border-transparent border-t-purple-500 border-r-purple-500 rotate-310"
                  style={{ clipPath: "inset(0 0 35% 0)" }}
                ></div>
                <div className="absolute inset-0 flex items-center justify-center text-5xl font-bold">
                  65%
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm text-gray-500 mb-2">
                <span>Off</span>
                <span>100%</span>
              </div>

              <input
                type="range"
                value="65"
                readOnly
                className="w-full accent-purple-500"
              />

              <p className="text-center mt-3 text-gray-600 text-xl">65%</p>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-gray-500 mb-8">Last days</h3>

            <div className="flex items-end justify-between gap-3 sm:gap-4 h-48 mb-10">
              <div className="flex flex-col items-center gap-2">
                <div className="w-6 sm:w-8 h-14 bg-gray-500 rounded-lg"></div>
                <span className="text-gray-500">18</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-6 sm:w-8 h-12 bg-gray-500 rounded-lg"></div>
                <span className="text-gray-500">19</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-6 sm:w-8 h-20 bg-gray-500 rounded-lg"></div>
                <span className="text-gray-500">20</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-6 sm:w-8 h-10 bg-gray-500 rounded-lg"></div>
                <span className="text-gray-500">21</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-6 sm:w-8 h-32 bg-purple-500 rounded-lg"></div>
                <span className="text-gray-500">22</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-6 sm:w-8 bg-gray-500 rounded-lg" style={{ height: "60px" }}></div>
                <span className="text-gray-500">23</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-6 sm:w-8 bg-gray-500 rounded-lg" style={{ height: "90px" }}></div>
                <span className="text-gray-500">24</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-6 sm:w-8 h-14 bg-gray-500 rounded-lg"></div>
                <span className="text-gray-500">25</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button className="bg-gray-100 hover:bg-gray-200 transition rounded-2xl py-3">
                Devices
              </button>
              <button className="bg-gray-100 hover:bg-gray-200 transition rounded-2xl py-3">
                Schedule
              </button>
              <button className="bg-linear-to-r from-purple-500 to-violet-500 text-white rounded-2xl py-3 hover:opacity-90 transition">
                Boost
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Homepage1;