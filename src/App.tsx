import device from "./assets/device.jpg";
import { useState } from "react";
import {
  FiHome,
  FiMessageCircle,
  FiBarChart2,
  FiShield,
  FiCpu,
  FiUser,
  FiLogIn,
  FiUserPlus,
  FiSearch,
  FiBell,
  FiSettings,
  FiDownload,
  FiMoreVertical,
  FiLock,
  FiCamera,
  FiAlertCircle,
  FiMonitor,
  FiThermometer,
  FiSun,
} from "react-icons/fi";
import Homepage1 from "./compenemts/h1";
import Homepage2 from "./compenemts/h2";

interface ToggleProps {
  enabled: boolean;
  onChange: () => void;
}

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

function Toggle({ enabled, onChange }: ToggleProps) {
  return (
    <button
      onClick={onChange}
      className={`w-11 h-6 rounded-full transition relative ${enabled ? "bg-purple-500" : "bg-gray-200"
        }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${enabled ? "left-5" : "left-0.5"
          }`}
      />
    </button>
  );
}

function Sidebar({ activePage, setActivePage }: SidebarProps) {
  const menu = [
    { name: "Home", icon: <FiHome size={20} /> },
    { name: "Messages", icon: <FiMessageCircle size={20} /> },
    { name: "Statistics", icon: <FiBarChart2 size={20} /> },
    { name: "Security", icon: <FiShield size={20} /> },
    { name: "Devices", icon: <FiCpu size={20} /> },
    { name: "Profile", icon: <FiUser size={20} /> },
    { name: "Signin", icon: <FiLogIn size={20} /> },
    { name: "Signup", icon: <FiUserPlus size={20} /> },
  ];

  return (
    <div className="w-64 min-h-screen bg-linear-to-b from-purple-600 to-purple-400 text-white flex flex-col rounded-r-[28px] p-4">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center font-bold text-lg">
            SH
          </div>
          <span className="font-bold text-xl">Smart Home</span>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-lg">
          K
        </div>
      </div>

      <div className="space-y-3">
        {menu.map((item) => (
          <button
            key={item.name}
            onClick={() => setActivePage(item.name)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition ${activePage === item.name
                ? "bg-white text-purple-600"
                : "hover:bg-white/10"
              }`}
          >
            {item.icon}
            <span className="text-lg">{item.name}</span>
          </button>
        ))}
      </div>

      <div className="mt-auto bg-white/10 rounded-2xl p-4 text-lg">
        <p>Control your home with ease.</p>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="h-20 bg-white rounded-t-[28px] border-b px-8 flex items-center justify-between">
      <div className="flex items-center gap-3 bg-white border rounded-full px-4 py-3 w-162.5 max-w-full">
        <FiSearch className="text-gray-500" />
        <input
          type="text"
          placeholder="Search rooms, devices, or users..."
          className="outline-none w-full text-lg"
        />
      </div>

      <div className="flex items-center gap-6">
        <div className="relative">
          <FiBell size={22} />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            3
          </span>
        </div>
        <FiSettings size={22} />
        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-xl">
          JR
        </div>
      </div>
    </div>
  );
}

function SectionCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-3xl shadow-card border ${className}`}>
      {children}
    </div>
  );
}

interface RoomCardProps {
  name: string;
  icon: React.ReactNode;
  active: boolean;
  onToggle: () => void;
}

function RoomCard({ name, icon, active, onToggle }: RoomCardProps) {
  return (
    <div className="border rounded-3xl p-5 bg-white shadow-sm">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-purple-500 text-white flex items-center justify-center">
            {icon}
          </div>
          <div>
            <h4 className="font-semibold text-lg">{name}</h4>
          </div>
        </div>
        <FiMoreVertical className="text-gray-500" />
      </div>

      <p className="text-gray-500 mt-4">Light</p>
      <div className="mt-3">
        <Toggle enabled={active} onChange={onToggle} />
      </div>
      <button className="text-purple-500 mt-5 text-sm">Devices</button>
    </div>
  );
}

function HomePage() {
  const [rooms, setRooms] = useState([
    { name: "Living Room", active: true, icon: <FiHome /> },
    { name: "Kitchen", active: true, icon: <FiCpu /> },
    { name: "Bed Room", active: true, icon: <FiHome /> },
    { name: "Bathroom", active: true, icon: <FiSun /> },
    { name: "Guest Room", active: true, icon: <FiHome /> },
    { name: "Office", active: true, icon: <FiMonitor /> },
  ]);

  const toggleRoom = (index: number) => {
    const updated = [...rooms];
    updated[index].active = !updated[index].active;
    setRooms(updated);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="bg-linear-to-r from-purple-500 to-purple-400 rounded-3xl p-6 lg:p-8 text-white grid lg:grid-cols-2 gap-6 items-center">
        <div>
          <h1 className="text-5xl font-bold mb-4">Welcome back, Jennifer</h1>
          <p className="text-lg opacity-90 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
          <div className="bg-white/10 rounded-2xl p-4 w-full max-w-xl">
            <div className="flex items-center gap-4">
              <div className="text-4xl font-semibold">28°</div>
              <div>
                <p className="font-semibold text-lg">Outdoor temperature</p>
                <p className="text-white/80">Thermal sensation 28°</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/30 backdrop-blur-sm rounded-3xl h-70 overflow-hidden">
          <img
            src={device}
            alt="Smart Home Device"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <SectionCard className="xl:col-span-2 p-5">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Rooms</h2>
            <span className="text-gray-500">Master bed room</span>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {rooms.map((room, index) => (
              <RoomCard
                key={room.name + index}
                name={room.name}
                icon={room.icon}
                active={room.active}
                onToggle={() => toggleRoom(index)}
              />
            ))}
          </div>
        </SectionCard>

        <div className="space-y-6">
          <SectionCard className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-semibold">Air Conditioning</h3>
                <p className="text-5xl font-bold text-purple-500 mt-3">17°C</p>
                <p className="text-gray-500">Celsius</p>
              </div>
              <Toggle enabled={true} onChange={() => { }} />
            </div>
            <div className="mt-6 h-28 w-2 bg-gray-100 rounded-full relative">
              <div className="absolute bottom-0 w-2 h-14 bg-purple-500 rounded-full"></div>
            </div>
          </SectionCard>

          <SectionCard className="p-5">
            <h3 className="text-2xl font-semibold mb-4">Users</h3>
            <div className="flex items-center gap-3">
              {["U1", "U2", "U3"].map((u) => (
                <div
                  key={u}
                  className="w-12 h-12 rounded-full border-2 border-gray-700 flex items-center justify-center"
                >
                  {u}
                </div>
              ))}
              <button className="text-purple-500 text-2xl px-2">+</button>
            </div>
          </SectionCard>
        </div>
      </div>

      <Homepage1 />
      <Homepage2 />
    </div>
  );
}

function MessagesPage() {
  const items = [
    ["Washer", "Cycle completed", "2m", "Device"],
    ["Front Door", "Door locked", "12m", "Security"],
    ["HVAC", "Filter reminder due in 7 days", "1h", "System"],
    ["Kitchen Lights", "Turned on via scene", "3h", "Lighting"],
  ];

  return (
    <div className="p-8">
      <SectionCard className="p-8">
        <h1 className="text-5xl font-bold mb-3">Messages</h1>
        <p className="text-gray-500 text-2xl mb-8">
          Your latest conversations and system alerts.
        </p>

        <div className="space-y-6">
          {items.map(([title, desc, time, tag]) => (
            <div
              key={title}
              className="flex items-center justify-between border-b pb-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-xl">
                  {title.charAt(0)}
                </div>
                <div>
                  <h3 className="text-3xl">{title}</h3>
                  <p className="text-gray-500 text-xl">{desc}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-gray-500 text-xl">{time}</p>
                <span className="inline-block mt-2 bg-gray-100 rounded-full px-4 py-1 text-lg">
                  {tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

function StatisticsPage() {
  const data = [
    { month: "Feb", water: 60, gas: 40, electricity: 30 },
    { month: "Mar", water: 75, gas: 55, electricity: 35 },
    { month: "Apr", water: 68, gas: 60, electricity: 32 },
    { month: "May", water: 80, gas: 65, electricity: 40 },
    { month: "Jun", water: 70, gas: 90, electricity: 45 },
    { month: "Jul", water: 72, gas: 95, electricity: 50 },
    { month: "Aug", water: 65, gas: 70, electricity: 42 },
    { month: "Sep", water: 66, gas: 65, electricity: 40 },
  ];

  return (
    <div className="p-8">
      <SectionCard className="p-8">
        <h1 className="text-5xl font-bold mb-3">Statistics</h1>
        <p className="text-gray-500 text-2xl mb-8">
          Monthly consumption by utility.
        </p>

        <div className="border rounded-3xl p-6">
          <div className="grid grid-cols-8 gap-4 items-end h-80">
            {data.map((item) => (
              <div key={item.month} className="flex flex-col items-center gap-3">
                <div className="flex items-end gap-2 h-full">
                  <div
                    className="w-10 bg-pink-500 rounded-t-lg"
                    style={{ height: `${item.electricity * 2}px` }}
                  />
                  <div
                    className="w-10 bg-orange-500 rounded-t-lg"
                    style={{ height: `${item.gas * 2}px` }}
                  />
                  <div
                    className="w-10 bg-indigo-500 rounded-t-lg"
                    style={{ height: `${item.water * 2}px` }}
                  />
                </div>
                <span className="text-lg text-gray-600">{item.month}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-6 mt-6 text-lg">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 bg-pink-500 inline-block" />
              electricity
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 bg-orange-500 inline-block" />
              gas
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 bg-indigo-500 inline-block" />
              water
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

function SecurityPage() {
  const [door, setDoor] = useState(true);
  const [camera, setCamera] = useState(true);
  const [alarm, setAlarm] = useState(false);

  return (
    <div className="p-8">
      <SectionCard className="p-8">
        <h1 className="text-5xl font-bold mb-3">Security</h1>
        <p className="text-gray-500 text-2xl mb-8">
          Cameras, sensors, and alerts management.
        </p>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="border rounded-3xl p-5 flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <FiLock size={24} />
                <h3 className="text-3xl">Door Lock</h3>
              </div>
              <p className="text-gray-500 text-xl">Front door is locked.</p>
            </div>
            <Toggle enabled={door} onChange={() => setDoor(!door)} />
          </div>

          <div className="border rounded-3xl p-5 flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <FiCamera size={24} />
                <h3 className="text-3xl">Cameras</h3>
              </div>
              <p className="text-gray-500 text-xl">All cameras recording.</p>
            </div>
            <Toggle enabled={camera} onChange={() => setCamera(!camera)} />
          </div>

          <div className="border rounded-3xl p-5 flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <FiAlertCircle size={24} />
                <h3 className="text-3xl">Alarm</h3>
              </div>
              <p className="text-gray-500 text-xl">System disarmed.</p>
            </div>
            <Toggle enabled={alarm} onChange={() => setAlarm(!alarm)} />
          </div>
        </div>

        <div className="border rounded-3xl p-5">
          <h3 className="text-3xl font-semibold mb-4">Recent activity</h3>
          <div className="space-y-4 text-xl">
            <div className="flex justify-between">
              <span>Front door locked</span>
              <span className="text-gray-500">08:32</span>
            </div>
            <div className="flex justify-between">
              <span>Backyard camera detected motion</span>
              <span className="text-gray-500">07:15</span>
            </div>
            <div className="flex justify-between">
              <span>Alarm disarmed by Jennifer</span>
              <span className="text-gray-500">Yesterday</span>
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

function DevicesPage() {
  const [devices, setDevices] = useState([
    { name: "Living Room Light", room: "Living Room", on: true, icon: <FiSun /> },
    { name: "Kitchen Fridge", room: "Kitchen", on: true, icon: <FiCpu /> },
    { name: "Desktop PC", room: "Studio", on: false, icon: <FiMonitor /> },
    { name: "Air Conditioning", room: "Bedroom", on: true, icon: <FiThermometer /> },
  ]);

  const toggleDevice = (index: number) => {
    const updated = [...devices];
    updated[index].on = !updated[index].on;
    setDevices(updated);
  };

  return (
    <div className="p-8">
      <SectionCard className="p-8">
        <h1 className="text-5xl font-bold mb-3">Devices</h1>
        <p className="text-gray-500 text-2xl mb-8">All connected devices.</p>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {devices.map((device, index) => (
            <div
              key={device.name}
              className="border rounded-3xl p-5 flex justify-between items-start"
            >
              <div className="flex items-start gap-3">
                <div className="mt-1 text-2xl">{device.icon}</div>
                <div>
                  <h3 className="text-3xl">{device.name}</h3>
                  <p className="text-gray-500 text-xl">{device.room}</p>
                </div>
              </div>
              <Toggle
                enabled={device.on}
                onChange={() => toggleDevice(index)}
              />
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

function ProfilePage() {
  const [notifications, setNotifications] = useState(true);
  const [energySave, setEnergySave] = useState(false);

  return (
    <div className="p-8">
      <SectionCard className="p-8">
        <h1 className="text-5xl font-bold mb-3">Profile</h1>
        <p className="text-gray-500 text-2xl mb-8">
          Manage your profile, preferences, and account.
        </p>

        <div className="grid lg:grid-cols-3 gap-4">
          <div className="border rounded-3xl p-5">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-3xl">
                JR
              </div>
              <div>
                <h3 className="text-3xl font-semibold">Jennifer Rhodes</h3>
                <p className="text-gray-500 text-xl">jennifer@example.com</p>
              </div>
            </div>
          </div>

          <div className="border rounded-3xl p-5 space-y-5">
            <h3 className="text-3xl font-semibold">Preferences</h3>
            <div className="flex justify-between items-center">
              <span className="text-xl">Notifications</span>
              <Toggle
                enabled={notifications}
                onChange={() => setNotifications(!notifications)}
              />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xl">Energy-saving mode</span>
              <Toggle
                enabled={energySave}
                onChange={() => setEnergySave(!energySave)}
              />
            </div>
          </div>

          <div className="border rounded-3xl p-5">
            <h3 className="text-3xl font-semibold mb-4">Shortcuts</h3>
            <div className="grid grid-cols-2 gap-3">
              {["Good Morning", "Good Night", "Away", "Movie Time"].map(
                (item) => (
                  <button
                    key={item}
                    className="bg-gray-100 rounded-2xl px-4 py-4 text-left text-xl"
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

interface PageProps {
  setActivePage: (page: string) => void;
}

function SigninPage({ setActivePage }: PageProps) {
  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-6">
      <div className="w-full max-w-md border rounded-3xl bg-white shadow-card p-8">
        <h1 className="text-5xl font-bold mb-3">Sign in</h1>
        <p className="text-gray-500 text-xl mb-8">
          Welcome back. Enter your credentials.
        </p>

        <div className="space-y-5">
          <div>
            <label className="block mb-2 text-lg">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full border rounded-2xl px-4 py-4 text-xl outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 text-lg">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full border rounded-2xl px-4 py-4 text-xl outline-none"
            />
          </div>

          <button
            onClick={() => setActivePage("Home")}
            className="w-full bg-linear-to-r from-purple-500 to-purple-400 text-white py-4 rounded-2xl text-2xl font-semibold"
          >
            Sign in
          </button>
        </div>

        <p className="mt-5 text-lg text-gray-600">
          Don’t have an account?{" "}
          <button
            onClick={() => setActivePage("Signup")}
            className="text-purple-500"
          >
            Sign up
          </button>
        </p>

        <button
          onClick={() => setActivePage("Home")}
          className="mt-4 text-purple-500 text-lg"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

function SignupPage({ setActivePage }: PageProps) {
  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-6">
      <div className="w-full max-w-md border rounded-3xl bg-white shadow-card p-8">
        <h1 className="text-5xl font-bold mb-3">Create account </h1>
        <p className="text-gray-500 text-xl mb-8">
          Create a new smart home account.
        </p>

        <div className="space-y-5">
          <div>
            <label className="block mb-2 text-lg">Full Name</label>
            <input
              type="text"
              placeholder="Jennifer Rhodes"
              className="w-full border rounded-2xl px-4 py-4 text-xl outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 text-lg">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full border rounded-2xl px-4 py-4 text-xl outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 text-lg">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full border rounded-2xl px-4 py-4 text-xl outline-none"
            />
          </div>

          <button
            onClick={() => setActivePage("Signin")}
            className="w-full bg-linear-to-r from-purple-500 to-purple-400 text-white py-4 rounded-2xl text-2xl font-semibold"
          >
            Sign up
          </button>
        </div>

        <p className="mt-5 text-lg text-gray-600">
          Already have an account?{" "}
          <button
            onClick={() => setActivePage("Signin")}
            className="text-purple-500"
          >
            Sign in
          </button>
        </p>

        <button
          onClick={() => setActivePage("Home")}
          className="mt-4 text-purple-500 text-lg"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

function FooterButton() {
  return (
    <div className="fixed bottom-10 right-10">
      <button className="bg-linear-to-r from-purple-500 to-purple-400 text-white px-6 py-4 rounded-2xl flex items-center gap-2 text-2xl shadow-lg">
        <FiDownload />
        Download
      </button>
    </div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState("Home");

  const renderPage = () => {
    switch (activePage) {
      case "Home":
        return <HomePage />;
      case "Messages":
        return <MessagesPage />;
      case "Statistics":
        return <StatisticsPage />;
      case "Security":
        return <SecurityPage />;
      case "Devices":
        return <DevicesPage />;
      case "Profile":
        return <ProfilePage />;
      case "Signin":
        return <SigninPage setActivePage={setActivePage} />;
      case "Signup":
        return <SignupPage setActivePage={setActivePage} />;
      default:
        return <HomePage />;
    }
  };

  const authPage = activePage === "Signin" || activePage === "Signup";

  return (
    <div className="bg-[#f5f5f5] min-h-screen p-4">
      <div className="bg-[#f7f7f7] border rounded-4xl overflow-hidden shadow-sm">
        <div className="flex">
          {!authPage && (
            <Sidebar activePage={activePage} setActivePage={setActivePage} />
          )}

          <div className="flex-1 min-h-screen">
            {!authPage && <Header />}
            {renderPage()}
          </div>
        </div>
      </div>

      <FooterButton />
    </div>
  );
}