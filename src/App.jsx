import React, { useEffect, useState } from "react";
import { supabase } from "./supabase";

const defaultLessons = [
  { id: 1, title: "Křižovatky a přednost v jízdě", duration: "32 min", progress: 80 },
  { id: 2, title: "Dopravní značky", duration: "41 min", progress: 45 },
  { id: 3, title: "Jízda ve městě", duration: "28 min", progress: 0 },
  { id: 4, title: "Závěrečná zkouška", duration: "36 min", progress: 0 }
];

const navItems = [
  { id: "home", label: "Domů", icon: "⌂" },
  { id: "rides", label: "Jízdy", icon: "▣" },
  { id: "videos", label: "Teorie", icon: "▶" },
  { id: "profile", label: "Profil", icon: "○" },
  { id: "admin", label: "Admin", icon: "+" }
];

function Icon({ children, className = "" }) {
  return <span className={"inline-flex items-center justify-center " + className}>{children}</span>;
}

function Card({ children, className = "" }) {
  return <div className={"bg-white " + className}>{children}</div>;
}

function AppButton({ children, onClick, variant = "primary", className = "" }) {
  const variantClass =
    variant === "outline"
      ? "bg-white text-slate-900 border border-blue-100 hover:bg-blue-50"
      : "bg-blue-700 text-white hover:bg-blue-800";

  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "inline-flex items-center justify-center font-semibold transition active:scale-[0.98] " +
        variantClass +
        " " +
        className
      }
    >
      {children}
    </button>
  );
}

function Input({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-semibold text-slate-600">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
      />
    </label>
  );
}

function ProgressBar({ value }) {
  return (
    <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
      <div className="h-full rounded-full bg-blue-600" style={{ width: String(value) + "%" }} />
    </div>
  );
}

function LoginScreen({ email, setEmail, password, setPassword, signIn, signUp, authError }) {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-[390px] bg-white rounded-[2rem] shadow-2xl p-6 space-y-4">
        <div>
          <p className="text-sm text-blue-700 font-semibold">Vaše Autoškola</p>
          <h1 className="text-2xl font-bold">Přihlášení studenta</h1>
        </div>

        <Input label="E-mail" value={email} onChange={setEmail} placeholder="student@email.cz" />
        <Input label="Heslo" value={password} onChange={setPassword} placeholder="Heslo" type="password" />

        {authError ? <p className="text-sm text-red-600">{authError}</p> : null}

        <AppButton onClick={signIn} className="w-full h-12 rounded-2xl">
          Přihlásit se
        </AppButton>

        <AppButton onClick={signUp} variant="outline" className="w-full h-12 rounded-2xl">
          Registrovat
        </AppButton>
      </div>
    </div>
  );
}

function Header({ profile, reservedSlot }) {
  const name = profile && profile.full_name ? profile.full_name : "studente";
  const nextRide = reservedSlot ? reservedSlot.day + " v " + reservedSlot.time : "Žádná rezervace";

  return (
    <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-700 text-white px-5 pt-8 pb-6 rounded-b-[2rem] shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-blue-100">Vaše Autoškola</p>
          <h1 className="text-2xl font-bold">Ahoj, {name}</h1>
        </div>

        <div className="h-11 w-11 rounded-2xl bg-white/20 flex items-center justify-center text-xl">
          👤
        </div>
      </div>

      <Card className="rounded-3xl shadow-sm mt-5 text-slate-900">
        <div className="p-4">
          <p className="text-sm text-slate-500">Další praktická jízda</p>
          <p className="font-bold">{nextRide}</p>
        </div>
      </Card>
    </div>
  );
}

function HomeScreen({ setTab, profile, reservedSlot }) {
  return (
    <div className="space-y-5 pb-24">
      <Header profile={profile} reservedSlot={reservedSlot} />

      <div className="px-5 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <AppButton onClick={() => setTab("rides")} className="h-24 rounded-3xl flex-col gap-2">
            📅
            Rezervovat jízdu
          </AppButton>

          <AppButton onClick={() => setTab("videos")} variant="outline" className="h-24 rounded-3xl flex-col gap-2">
            🎬
            Teorie video
          </AppButton>
        </div>
      </div>
    </div>
  );
}

function RidesScreen({ slots, reservedSlotId, reserveSlot }) {
  return (
    <div className="px-5 pt-8 pb-24 space-y-5">
      <h1 className="text-2xl font-bold">Volné termíny jízd</h1>

      {slots.length === 0 ? (
        <Card className="rounded-3xl shadow-sm">
          <div className="p-4 text-sm text-slate-500">
            Zatím nejsou vypsané žádné termíny jízd.
          </div>
        </Card>
      ) : null}

      <div className="space-y-3">
        {slots.map((slot) => {
          const isReserved = reservedSlotId === slot.id;

          return (
            <Card key={slot.id} className="rounded-3xl shadow-sm">
              <div className="p-4">
                <p className="font-bold">{slot.day} • {slot.time}</p>
                <p className="text-sm text-slate-500 mt-1">📍 {slot.place}</p>
                <p className="text-sm text-slate-500 mt-1">{slot.instructor}</p>

                <AppButton
                  onClick={() => reserveSlot(slot)}
                  className={"w-full h-11 rounded-2xl mt-4 " + (isReserved ? "bg-green-600 hover:bg-green-700" : "")}
                >
                  {isReserved ? "Rezervováno" : "Přihlásit se na jízdu"}
                </AppButton>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function VideosScreen({ lessons }) {
  return (
    <div className="px-5 pt-8 pb-24 space-y-5">
      <h1 className="text-2xl font-bold">Video lekce</h1>

      <div className="space-y-3">
        {lessons.map((lesson) => (
          <Card key={lesson.id} className="rounded-3xl shadow-sm">
            <div className="p-4">
              <p className="font-semibold">{lesson.title}</p>
              <p className="text-sm text-slate-500">{lesson.duration}</p>
              <div className="mt-2">
                <ProgressBar value={lesson.progress} />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ProfileScreen({ user, profile, setProfile, saveProfile }) {
  return (
    <div className="px-5 pt-8 pb-24 space-y-5">
      <h1 className="text-2xl font-bold">Profil studenta</h1>

      <Card className="rounded-3xl shadow-sm">
        <div className="p-4 space-y-3">
          <Input
            label="Jméno"
            value={profile.full_name || ""}
            onChange={(v) => setProfile({ ...profile, full_name: v })}
            placeholder="Adam Novák"
          />

          <Input
            label="Telefon"
            value={profile.phone || ""}
            onChange={(v) => setProfile({ ...profile, phone: v })}
            placeholder="777 123 456"
          />

          <Input
            label="Kurz"
            value={profile.course || ""}
            onChange={(v) => setProfile({ ...profile, course: v })}
            placeholder="Skupina B"
          />

          <p className="text-xs text-slate-500">{user.email}</p>

          <AppButton onClick={saveProfile} className="w-full h-12 rounded-2xl">
            Uložit profil
          </AppButton>
        </div>
      </Card>
    </div>
  );
}

function AdminScreen({ addRideSlot, ride, setRide, slots, reloadSlots }) {
  return (
    <div className="px-5 pt-8 pb-24 space-y-5">
      <h1 className="text-2xl font-bold">Administrace</h1>

      <Card className="rounded-3xl shadow-sm">
        <div className="p-4 space-y-3">
          <h2 className="font-bold">Přidat termín jízdy online</h2>

          <Input label="Den" value={ride.day} onChange={(v) => setRide({ ...ride, day: v })} placeholder="Např. Čt 16. 5." />
          <Input label="Čas" value={ride.time} onChange={(v) => setRide({ ...ride, time: v })} placeholder="15:00" />
          <Input label="Místo" value={ride.place} onChange={(v) => setRide({ ...ride, place: v })} placeholder="Ostrava-Poruba" />
          <Input label="Instruktor" value={ride.instructor} onChange={(v) => setRide({ ...ride, instructor: v })} placeholder="Instruktor Marek" />

          <AppButton onClick={addRideSlot} className="w-full h-12 rounded-2xl">
            Přidat termín do databáze
          </AppButton>

          <AppButton onClick={reloadSlots} variant="outline" className="w-full h-12 rounded-2xl">
            Načíst termíny znovu
          </AppButton>
        </div>
      </Card>

      <Card className="rounded-3xl shadow-sm">
        <div className="p-4">
          <h2 className="font-bold mb-3">Aktuální termíny v databázi</h2>

          {slots.length === 0 ? (
            <p className="text-sm text-slate-500">Zatím žádné termíny.</p>
          ) : null}

          <div className="space-y-2">
            {slots.map((slot) => (
              <div key={slot.id} className="text-sm border-b border-slate-100 pb-2">
                <strong>{slot.day} • {slot.time}</strong>
                <br />
                {slot.place} — {slot.instructor}
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

function BottomNav({ tab, setTab }) {
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-2 py-3 rounded-t-3xl">
      <div className="grid grid-cols-5 gap-1">
        {navItems.map((item) => {
          const activeClass = tab === item.id ? "text-blue-700 bg-blue-50" : "text-slate-500";

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={"flex flex-col items-center gap-1 py-2 rounded-2xl text-[11px] " + activeClass}
            >
              <Icon className="text-lg">{item.icon}</Icon>
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function AppPrototype() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [profile, setProfile] = useState({});
  const [tab, setTab] = useState("home");

  const [reservedSlotId, setReservedSlotId] = useState(null);
  const [slots, setSlots] = useState([]);
  const [lessons] = useState(defaultLessons);

  const [ride, setRide] = useState({
    day: "",
    time: "",
    place: "",
    instructor: ""
  });

  const reservedSlot = slots.find((slot) => slot.id === reservedSlotId) || null;

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setAuthLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session && session.user ? session.user : null);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (user) {
      loadProfile(user);
      loadReservation(user);
      loadRideSlots();
    }
  }, [user]);

  async function loadRideSlots() {
    const { data, error } = await supabase
      .from("ride_slots")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      alert(error.message);
      return;
    }

    setSlots(data || []);
  }

  async function addRideSlot() {
    if (!ride.day || !ride.time) {
      alert("Vyplň den a čas jízdy.");
      return;
    }

    const { error } = await supabase
      .from("ride_slots")
      .insert({
        day: ride.day,
        time: ride.time,
        place: ride.place,
        instructor: ride.instructor,
        is_available: true
      });

    if (error) {
      alert(error.message);
      return;
    }

    setRide({
      day: "",
      time: "",
      place: "",
      instructor: ""
    });

    await loadRideSlots();
    alert("Termín byl přidán.");
  }

  async function loadReservation(currentUser) {
    const { data, error } = await supabase
      .from("reservations")
      .select("*")
      .eq("user_id", currentUser.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      console.log(error);
      return;
    }

    if (data) {
      setReservedSlotId(Number(data.slot_id));
    }
  }

  async function reserveSlot(slot) {
    if (!user) return;

    await supabase
      .from("reservations")
      .delete()
      .eq("user_id", user.id);

    const { error } = await supabase
      .from("reservations")
      .insert({
        user_id: user.id,
        slot_id: String(slot.id),
        day: slot.day,
        time: slot.time,
        place: slot.place,
        instructor: slot.instructor
      });

    if (error) {
      alert(error.message);
      return;
    }

    setReservedSlotId(slot.id);
    await supabase.functions.invoke("send-reservation-email", {
  body: {
    studentEmail: user.email,
    studentName: profile.full_name || "Student",
    day: slot.day,
    time: slot.time,
    place: slot.place,
    instructor: slot.instructor,
  },
});
    alert("Jízda byla rezervována.");
  }

  async function loadProfile(currentUser) {
    const { data, error } = await supabase
      .from("students")
      .select("*")
      .eq("user_id", currentUser.id)
      .maybeSingle();

    if (error) {
      console.log(error);
      return;
    }

    if (data) {
      setProfile(data);
    } else {
      setProfile({
        user_id: currentUser.id,
        full_name: "",
        phone: "",
        course: "Skupina B"
      });
    }
  }

  async function saveProfile() {
    if (!user) return;

    if (profile.id) {
      const { error } = await supabase
        .from("students")
        .update({
          full_name: profile.full_name || "",
          phone: profile.phone || "",
          course: profile.course || ""
        })
        .eq("id", profile.id);

      if (error) {
        alert(error.message);
        return;
      }
    } else {
      const { data, error } = await supabase
        .from("students")
        .insert({
          user_id: user.id,
          full_name: profile.full_name || "",
          phone: profile.phone || "",
          course: profile.course || "Skupina B"
        })
        .select()
        .single();

      if (error) {
        alert(error.message);
        return;
      }

      setProfile(data);
    }

    alert("Profil uložen.");
  }

  async function signUp() {
    setAuthError("");

    const { error } = await supabase.auth.signUp({
      email: email,
      password: password
    });

    if (error) {
      setAuthError(error.message);
      return;
    }

    alert("Registrace proběhla.");
  }

  async function signIn() {
    setAuthError("");

    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password
    });

    if (error) {
      setAuthError(error.message);
    }
  }

  async function signOut() {
    await supabase.auth.signOut();
    setUser(null);
    setProfile({});
    setReservedSlotId(null);
  }

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Načítám...
      </div>
    );
  }

  if (!user) {
    return (
      <LoginScreen
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        signIn={signIn}
        signUp={signUp}
        authError={authError}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="relative w-full max-w-[390px] h-[820px] bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border-[10px] border-slate-900">
        <div className="absolute top-8 right-6 z-30">
          <button
            type="button"
            onClick={signOut}
            className="text-xs bg-white text-slate-700 px-3 py-2 rounded-full shadow"
          >
            Odhlásit
          </button>
        </div>

        <div className="h-full overflow-y-auto bg-slate-50">
          {tab === "home" && (
            <HomeScreen
              setTab={setTab}
              profile={profile}
              reservedSlot={reservedSlot}
            />
          )}

          {tab === "rides" && (
            <RidesScreen
              slots={slots}
              reservedSlotId={reservedSlotId}
              reserveSlot={reserveSlot}
            />
          )}

          {tab === "videos" && <VideosScreen lessons={lessons} />}

          {tab === "profile" && (
            <ProfileScreen
              user={user}
              profile={profile}
              setProfile={setProfile}
              saveProfile={saveProfile}
            />
          )}

          {tab === "admin" && (
            <AdminScreen
              addRideSlot={addRideSlot}
              ride={ride}
              setRide={setRide}
              slots={slots}
              reloadSlots={loadRideSlots}
            />
          )}
        </div>

        <BottomNav tab={tab} setTab={setTab} />
      </div>
    </div>
  );
}