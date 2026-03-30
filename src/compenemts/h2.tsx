import { useState } from "react";

function Homepage2() {
  const [activeMonth, setActiveMonth] = useState<string | null>(null);

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        
        {/* Chart card */}
        <div className="xl:col-span-2 bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-6">Consumption</h2>

          <div className="relative">
            {/* Y lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
              <div className="border-t border-dashed border-gray-200"></div>
              <div className="border-t border-dashed border-gray-200"></div>
              <div className="border-t border-dashed border-gray-200"></div>
              <div className="border-t border-dashed border-gray-200"></div>
            </div>

            <div className="flex items-end justify-between gap-3 h-64 relative">
              {/* Feb */}
              <div
                className="relative flex flex-col items-center justify-end w-full h-full hover:bg-gray-100 rounded-lg transition"
                onMouseEnter={() => setActiveMonth("Feb")}
                onMouseLeave={() => setActiveMonth(null)}
              >
                {activeMonth === "Feb" && (
                  <div className="absolute bottom-28 bg-white shadow-lg border rounded-lg p-3 text-sm z-10 w-32">
                    <p className="font-semibold mb-1">Feb</p>
                    <p className="text-yellow-500">electricity : 40</p>
                    <p className="text-teal-600">gas : 30</p>
                    <p className="text-orange-500">water : 50</p>
                  </div>
                )}
                <div className="flex items-end gap-1 h-full">
                  <div className="w-7 bg-yellow-400 rounded-t-md" style={{ height: "40%" }}></div>
                  <div className="w-7 bg-teal-600 rounded-t-md" style={{ height: "30%" }}></div>
                  <div className="w-7 bg-orange-500 rounded-t-md" style={{ height: "50%" }}></div>
                </div>
                <p className="mt-3 text-gray-600">Feb</p>
              </div>

              {/* Mar */}
              <div
                className="relative flex flex-col items-center justify-end w-full h-full hover:bg-gray-100 rounded-lg transition"
                onMouseEnter={() => setActiveMonth("Mar")}
                onMouseLeave={() => setActiveMonth(null)}
              >
                {activeMonth === "Mar" && (
                  <div className="absolute bottom-28 bg-white shadow-lg border rounded-lg p-3 text-sm z-10 w-32">
                    <p className="font-semibold mb-1">Mar</p>
                    <p className="text-yellow-500">electricity : 60</p>
                    <p className="text-teal-600">gas : 50</p>
                    <p className="text-orange-500">water : 70</p>
                  </div>
                )}
                <div className="flex items-end gap-1 h-full">
                  <div className="w-7 bg-yellow-400 rounded-t-md" style={{ height: "60%" }}></div>
                  <div className="w-7 bg-teal-600 rounded-t-md" style={{ height: "50%" }}></div>
                  <div className="w-7 bg-orange-500 rounded-t-md" style={{ height: "70%" }}></div>
                </div>
                <p className="mt-3 text-gray-600">Mar</p>
              </div>

              {/* Apr */}
              <div
                className="relative flex flex-col items-center justify-end w-full h-full hover:bg-gray-100 rounded-lg transition"
                onMouseEnter={() => setActiveMonth("Apr")}
                onMouseLeave={() => setActiveMonth(null)}
              >
                {activeMonth === "Apr" && (
                  <div className="absolute bottom-28 bg-white shadow-lg border rounded-lg p-3 text-sm z-10 w-32">
                    <p className="font-semibold mb-1">Apr</p>
                    <p className="text-yellow-500">electricity : 55</p>
                    <p className="text-teal-600">gas : 40</p>
                    <p className="text-orange-500">water : 60</p>
                  </div>
                )}
                <div className="flex items-end gap-1 h-full">
                  <div className="w-7 bg-yellow-400 rounded-t-md" style={{ height: "55%" }}></div>
                  <div className="w-7 bg-teal-600 rounded-t-md" style={{ height: "40%" }}></div>
                  <div className="w-7 bg-orange-500 rounded-t-md" style={{ height: "60%" }}></div>
                </div>
                <p className="mt-3 text-gray-600">Apr</p>
              </div>

              {/* May */}
              <div
                className="relative flex flex-col items-center justify-end w-full h-full hover:bg-gray-100 rounded-lg transition"
                onMouseEnter={() => setActiveMonth("May")}
                onMouseLeave={() => setActiveMonth(null)}
              >
                {activeMonth === "May" && (
                  <div className="absolute bottom-28 bg-white shadow-lg border rounded-lg p-3 text-sm z-10 w-32">
                    <p className="font-semibold mb-1">May</p>
                    <p className="text-yellow-500">electricity : 60</p>
                    <p className="text-teal-600">gas : 45</p>
                    <p className="text-orange-500">water : 65</p>
                  </div>
                )}
                <div className="flex items-end gap-1 h-full">
                  <div className="w-7 bg-yellow-400 rounded-t-md" style={{ height: "60%" }}></div>
                  <div className="w-7 bg-teal-600 rounded-t-md" style={{ height: "45%" }}></div>
                  <div className="w-7 bg-orange-500 rounded-t-md" style={{ height: "65%" }}></div>
                </div>
                <p className="mt-3 text-gray-600">May</p>
              </div>

              {/* Jun */}
              <div
                className="relative flex flex-col items-center justify-end w-full h-full hover:bg-gray-100 rounded-lg transition"
                onMouseEnter={() => setActiveMonth("Jun")}
                onMouseLeave={() => setActiveMonth(null)}
              >
                {activeMonth === "Jun" && (
                  <div className="absolute bottom-28 bg-white shadow-lg border rounded-lg p-3 text-sm z-10 w-32">
                    <p className="font-semibold mb-1">Jun</p>
                    <p className="text-yellow-500">electricity : 60</p>
                    <p className="text-teal-600">gas : 50</p>
                    <p className="text-orange-500">water : 70</p>
                  </div>
                )}
                <div className="flex items-end gap-1 h-full">
                  <div className="w-7 bg-yellow-400 rounded-t-md" style={{ height: "60%" }}></div>
                  <div className="w-7 bg-teal-600 rounded-t-md" style={{ height: "50%" }}></div>
                  <div className="w-7 bg-orange-500 rounded-t-md" style={{ height: "70%" }}></div>
                </div>
                <p className="mt-3 text-gray-600">Jun</p>
              </div>

              {/* Jul */}
              <div
                className="relative flex flex-col items-center justify-end w-full h-full hover:bg-gray-100 rounded-lg transition"
                onMouseEnter={() => setActiveMonth("Jul")}
                onMouseLeave={() => setActiveMonth(null)}
              >
                {activeMonth === "Jul" && (
                  <div className="absolute bottom-28 bg-white shadow-lg border rounded-lg p-3 text-sm z-10 w-36">
                    <p className="font-semibold mb-1">Jul</p>
                    <p className="text-yellow-500">electricity : 50</p>
                    <p className="text-teal-600">gas : 85</p>
                    <p className="text-orange-500">water : 75</p>
                  </div>
                )}
                <div className="flex items-end gap-1 h-full">
                  <div className="w-7 bg-yellow-400 rounded-t-md" style={{ height: "50%" }}></div>
                  <div className="w-7 bg-teal-600 rounded-t-md" style={{ height: "85%" }}></div>
                  <div className="w-7 bg-orange-500 rounded-t-md" style={{ height: "75%" }}></div>
                </div>
                <p className="mt-3 text-gray-600">Jul</p>
              </div>

              {/* Aug */}
              <div
                className="relative flex flex-col items-center justify-end w-full h-full hover:bg-gray-100 rounded-lg transition"
                onMouseEnter={() => setActiveMonth("Aug")}
                onMouseLeave={() => setActiveMonth(null)}
              >
                {activeMonth === "Aug" && (
                  <div className="absolute bottom-28 bg-white shadow-lg border rounded-lg p-3 text-sm z-10 w-36">
                    <p className="font-semibold mb-1">Aug</p>
                    <p className="text-yellow-500">electricity : 55</p>
                    <p className="text-teal-600">gas : 60</p>
                    <p className="text-orange-500">water : 68</p>
                  </div>
                )}
                <div className="flex items-end gap-1 h-full">
                  <div className="w-7 bg-yellow-400 rounded-t-md" style={{ height: "55%" }}></div>
                  <div className="w-7 bg-teal-600 rounded-t-md" style={{ height: "60%" }}></div>
                  <div className="w-7 bg-orange-500 rounded-t-md" style={{ height: "68%" }}></div>
                </div>
                <p className="mt-3 text-gray-600">Aug</p>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 mt-6 text-sm">
            <div className="flex items-center gap-2 text-yellow-500">
              <span className="w-3 h-3 bg-yellow-400 inline-block"></span>
              electricity
            </div>
            <div className="flex items-center gap-2 text-teal-600">
              <span className="w-3 h-3 bg-teal-600 inline-block"></span>
              gas
            </div>
            <div className="flex items-center gap-2 text-orange-500">
              <span className="w-3 h-3 bg-orange-500 inline-block"></span>
              water
            </div>
          </div>
        </div>

        {/* Right card */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-6">Shortcuts</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="border rounded-2xl p-4 text-center hover:shadow-md transition cursor-pointer">Lights</div>
            <div className="border rounded-2xl p-4 text-center hover:shadow-md transition cursor-pointer">Temp</div>
            <div className="border rounded-2xl p-4 text-center hover:shadow-md transition cursor-pointer">Wi‑Fi</div>
            <div className="border rounded-2xl p-4 text-center hover:shadow-md transition cursor-pointer">Add</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Homepage2;