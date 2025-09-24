import React, { useEffect, useMemo, useState } from "react";

export default function BurgerLanding() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cart, setCart] = useState({}); // {id: qty}
  const [mode, setMode] = useState("pickup"); // pickup | delivery

  function SparkleIcon({ className = "h-4 w-4 text-amber-400" }) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6zm8 12l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3zM3 9l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z" />
      </svg>
    );
  }

  // ---- Datos del menú ----
  const menu = {
    burgers: [
      {
        id: "smash-classic",
        name: "Smash Classic",
        price: 8.9,
        img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop",
        desc: "Doble smash 100% vacuno, queso americano, pepinillo, salsa house.",
        tags: ["Top ventas", "Doble carne"],
      },
      {
        id: "cheese-fever",
        name: "Cheese Fever",
        price: 9.9,
        img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop",
        desc: "Triple queso, cebolla pochada, mostaza y pan brioche tostado.",
        tags: ["Extra queso"],
      },
      {
        id: "spicy-burner",
        name: "Spicy Burner",
        price: 10.5,
        img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=1200&auto=format&fit=crop",
        desc: "Jalapeños, salsa chipotle, doble smash y cheddar curado.",
        tags: ["Picante"],
      },
    ],
    sides: [
      {
        id: "skinny-fries",
        name: "Skinny Fries",
        price: 3.3,
        img: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=1200&auto=format&fit=crop",
        desc: "Corte fino, muy crujientes. Sal ahumada.",
      },
      {
        id: "loaded-fries",
        name: "Loaded Fries",
        price: 5.9,
        img: "https://images.pexels.com/photos/2498440/pexels-photo-2498440.jpeg?_gl=1*1loyv1p*_ga*MTYxMTM0NTU2My4xNzMyMDE5Mjk5*_ga_8JE65Q40S6*czE3NTg3NDk3ODAkbzEwJGcxJHQxNzU4NzUwMTU2JGo1JGwwJGgw",
        desc: "Queso fundido + bacon crujiente + cebollino.",
      },
      {
        id: "onion-rings",
        name: "Onion Rings",
        price: 4.2,
        img: "https://images.pexels.com/photos/263049/pexels-photo-263049.jpeg?_gl=1*1fnmjbg*_ga*MTYxMTM0NTU2My4xNzMyMDE5Mjk5*_ga_8JE65Q40S6*czE3NTg3NDk3ODAkbzEwJGcxJHQxNzU4NzUwMjAxJGo0OCRsMCRoMA..",
        desc: "Aro grueso, empanado dorado.",
      },
    ],
    drinks: [
      {
        id: "cola",
        name: "Cola 33cl",
        price: 2.2,
        img: "https://images.pexels.com/photos/29223754/pexels-photo-29223754.png?_gl=1*1bu0p85*_ga*MTYxMTM0NTU2My4xNzMyMDE5Mjk5*_ga_8JE65Q40S6*czE3NTg3NDk3ODAkbzEwJGcxJHQxNzU4NzUwMjU4JGo1OSRsMCRoMA..",
        desc: "Bien fría.",
      },
      {
        id: "ipa",
        name: "Cerveza IPA 33cl",
        price: 3.8,
        img: "https://images.pexels.com/photos/25311376/pexels-photo-25311376.jpeg?_gl=1*kglm3j*_ga*MTYxMTM0NTU2My4xNzMyMDE5Mjk5*_ga_8JE65Q40S6*czE3NTg3NDk3ODAkbzEwJGcxJHQxNzU4NzUwMzAxJGoxNiRsMCRoMA..",
        desc: "Artesana, notas cítricas.",
      },
      {
        id: "shake",
        name: "Vanilla Shake",
        price: 4.9,
        img: "https://images.pexels.com/photos/2128271/pexels-photo-2128271.jpeg?_gl=1*142khah*_ga*MTYxMTM0NTU2My4xNzMyMDE5Mjk5*_ga_8JE65Q40S6*czE3NTg3NDk3ODAkbzEwJGcxJHQxNzU4NzUwMzY4JGoyNCRsMCRoMA..",
        desc: "Helado real, muy cremoso.",
      },
    ],
  };

  const allItems = useMemo(() => [...menu.burgers, ...menu.sides, ...menu.drinks], []);
  const getItem = (id) => allItems.find((it) => it.id === id);

  // ---- Cart helpers ----
  const addToCart = (id, qty = 1) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + qty }));
  const setQty = (id, qty) =>
    setCart((c) => {
      const next = { ...c };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  const removeItem = (id) => setCart((c) => { const next = { ...c }; delete next[id]; return next; });

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const subtotal = Object.entries(cart).reduce((sum, [id, q]) => sum + getItem(id).price * q, 0);
  const tax = subtotal * 0.1; // 10% IVA ejemplo
  const total = subtotal + tax;
  const formatPrice = (n) => n.toLocaleString("es-ES", { style: "currency", currency: "EUR" });

  // Bloquea scroll cuando el drawer está abierto
  useEffect(() => {
    if (drawerOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => (document.body.style.overflow = "");
  }, [drawerOpen]);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 antialiased scroll-smooth">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <a href="#home" className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-black grid place-content-center">
                <FlameIcon />
              </div>
              <span className="text-lg font-semibold tracking-tight">SmashLab Burgers</span>
            </a>

            <nav className="hidden md:flex items-center gap-8 text-sm">
              <a href="#menu" className="hover:text-amber-600 transition">Menú</a>
              <a href="#locales" className="hover:text-amber-600 transition">Locales</a>
              <a href="#contacto" className="hover:text-amber-600 transition">Contacto</a>
            </nav>

            <button
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-white hover:bg-amber-700"
            >
              <CartIcon />
              <span>Pedir ahora</span>
              {cartCount > 0 && (
                <span className="ml-1 rounded-md bg-black/20 px-2 text-xs">{cartCount}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
<section id="home" className="relative isolate overflow-hidden">
  <div className="absolute inset-0 -z-10">
    <img
      src="https://images.pexels.com/photos/14469255/pexels-photo-14469255.jpeg"
      alt="Smash burger background"
      className="h-full w-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-tr from-black/70 via-black/40 to-amber-900/20" />
  </div>

  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-28">
    {/* Bloque glass del copy */}
    <div className="max-w-3xl rounded-3xl bg-black/40 backdrop-blur-sm border border-white/10 p-6 sm:p-8 text-white">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium">
        <SparkleIcon />
        Pide aquí — preparado al momento
      </span>

      <h1 className="mt-6 text-4xl sm:text-6xl font-extrabold tracking-tight">
        Smash burgers <br className="hidden sm:block" />
        <span className="text-amber-400">sin artificios</span>
      </h1>

      <p className="mt-5 text-white/90 text-lg leading-relaxed">
        Pide desde tu móvil u ordenador y elige <strong>recogida</strong> o <strong>entrega</strong>.
        Carne 100% vacuno, pan brioche tostado y plancha a 230º. Listo en minutos.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href="#menu"
          className="rounded-xl bg-amber-600 px-5 py-3 text-white shadow hover:bg-amber-700"
        >
          Ver menú y pedir
        </a>
        <button
          onClick={() => setDrawerOpen(true)}
          className="rounded-xl border border-white/50 bg-white/10 px-5 py-3 text-white hover:bg-white/20"
        >
          Abrir pedido
        </button>
      </div>

      <div className="mt-6 flex items-center gap-6 text-sm text-white/80">
        <div className="flex items-center gap-2">
          <StarIcon />
          <span>4.9/5 (2.1k reseñas)</span>
        </div>
        <div className="flex items-center gap-2">
          <ClockIcon />
          <span>Listo en ~10–12 min</span>
        </div>
      </div>
    </div>
  </div>
</section>



      {/* Features */}
      <section className="bg-white border-t border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid gap-6 sm:grid-cols-3">
          <Feature icon={<BeefIcon />} title="Carne 100% vacuno">
            Blend propio, smash fino y caramelizado.
          </Feature>
          <Feature icon={<BunIcon />} title="Pan brioche tostado">
            Mantequilla clarificada y sellado perfecto.
          </Feature>
          <Feature icon={<EyeIcon />} title="Cocina abierta">
            Transparencia total. Sin trucos.
          </Feature>
        </div>
      </section>

      {/* Menú */}
      <section id="menu" className="border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Menú</h2>
              <p className="mt-2 text-neutral-600">Elige, añade al pedido y paga en segundos.</p>
            </div>
            <button
              onClick={() => setDrawerOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-amber-300 text-amber-700 px-4 py-2 hover:bg-amber-50"
            >
              <CartIcon />
              Ver pedido ({cartCount})
            </button>
          </div>

          {/* Burgers */}
          <Category title="Burgers">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {menu.burgers.map((it) => (
                <MenuCard key={it.id} it={it} onAdd={() => addToCart(it.id)} />
              ))}
            </div>
          </Category>

          {/* Sides */}
          <Category title="Sides">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {menu.sides.map((it) => (
                <MenuCard key={it.id} it={it} onAdd={() => addToCart(it.id)} />
              ))}
            </div>
          </Category>

          {/* Drinks */}
          <Category title="Bebidas & Shakes">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {menu.drinks.map((it) => (
                <MenuCard key={it.id} it={it} onAdd={() => addToCart(it.id)} />
              ))}
            </div>
          </Category>
        </div>
      </section>


      {/* Contacto */}
<section id="locales" className="border-t border-neutral-200 bg-white">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
    <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Dónde estamos</h2>

    <div className="mt-6">
      <article className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        {/* Foto del local */}
        <div className="aspect-[16/9]">
          <img
            src="https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=1600&auto=format&fit=crop"
            alt="Interior del local SmashLab"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Meta: nombre, dirección, horario */}
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-semibold">SmashLab — Centro</h3>
              <p className="mt-1 text-sm text-neutral-600 flex items-center gap-2">
                {/* Pin inline */}
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm0 9.5A2.5 2.5 0 119.5 9 2.5 2.5 0 0112 11.5z" />
                </svg>
                C/ Gran Vía 123, Madrid
              </p>
              <p className="mt-1 text-sm text-neutral-600 flex items-center gap-2">
                {/* Reloj inline */}
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 11h5v-2h-4V7h-2v6z" />
                </svg>
                L–D 12:30–23:30
              </p>
            </div>
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
              Recogida & entrega
            </span>
          </div>
        </div>

        <div className="p-5 pt-4">
          <a
            href="#menu"
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 px-4 py-2 text-sm hover:bg-neutral-50"
          >
            Ver menú de este local
          </a>
        </div>
      </article>
    </div>
  </div>
</section>


      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-black grid place-content-center">
              <FlameIcon />
            </div>
            <span className="font-semibold tracking-tight">SmashLab Burgers</span>
          </div>
          <p className="text-xs text-neutral-500">© {new Date().getFullYear()} SmashLab. Todos los derechos reservados.</p>
        </div>
      </footer>

      {/* Drawer Pedido */}
      <OrderDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        cart={cart}
        getItem={getItem}
        setQty={setQty}
        removeItem={removeItem}
        subtotal={subtotal}
        tax={tax}
        total={total}
        formatPrice={formatPrice}
        mode={mode}
        setMode={setMode}
      />

      {/* Botón fijo móvil */}
      <div className="md:hidden fixed bottom-4 inset-x-4 z-40">
        <button
          onClick={() => setDrawerOpen(true)}
          className="w-full rounded-2xl bg-amber-600 py-3 text-white shadow-lg hover:bg-amber-700 flex items-center justify-center gap-2"
        >
          <CartIcon />
          Ver pedido ({cartCount})
          {subtotal > 0 && <span className="ml-2 text-white/90">{formatPrice(subtotal)}</span>}
        </button>
      </div>
    </div>
  );
}

/* ---------- Subcomponentes ---------- */
function Feature({ icon, title, children }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-amber-100 text-amber-700 grid place-content-center">{icon}</div>
        <h3 className="font-semibold">{title}</h3>
      </div>
      <p className="mt-2 text-neutral-600">{children}</p>
    </div>
  );
}

function Category({ title, children }) {
  return (
    <section className="mt-10">
      <h3 className="text-2xl font-semibold">{title}</h3>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function MenuCard({ it, onAdd }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={it.img}
          alt={it.name}
          className="h-full w-full object-cover transition group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h4 className="font-semibold">{it.name}</h4>
            <p className="mt-1 text-sm text-neutral-600">{it.desc}</p>
            {it.tags?.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {it.tags.map((t) => (
                  <span key={t} className="rounded-full bg-amber-100 text-amber-800 px-2 py-0.5 text-xs">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="min-w-[72px] text-right font-semibold text-neutral-900">€{it.price.toFixed(2)}</div>
        </div>
        <div className="mt-4">
          <button onClick={onAdd} className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-white hover:bg-amber-700">
            <PlusIcon />
            Añadir
          </button>
        </div>
      </div>
    </div>
  );
}

function LocationCard({ title, addr, time }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-neutral-900 text-white grid place-content-center">
          <MapPinIcon />
        </div>
        <div>
          <h4 className="font-semibold">{title}</h4>
          <p className="text-sm text-neutral-600">{addr}</p>
        </div>
      </div>
      <div className="mt-3 text-sm text-neutral-600 flex items-center gap-2">
        <ClockIcon /> {time}
      </div>
    </div>
  );
}

function OrderDrawer({
  open,
  onClose,
  cart,
  getItem,
  setQty,
  removeItem,
  subtotal,
  tax,
  total,
  formatPrice,
  mode,
  setMode,
}) {
  const [pickupName, setPickupName] = useState("");

  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      {/* Backdrop */}
      <div className={`absolute inset-0 bg-black/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} onClick={onClose} />
      {/* Panel */}
      <div className={`absolute right-0 top-0 h-full w-full sm:w-[420px] bg-white shadow-2xl transition-transform ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between border-b border-neutral-200 p-4">
          <div className="flex items-center gap-2">
            <CartIcon />
            <h3 className="font-semibold">Tu pedido</h3>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 hover:bg-neutral-100" aria-label="Cerrar pedido">
            <CloseIcon />
          </button>
        </div>

        {/* Modo */}
        <div className="p-4 border-b border-neutral-200">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setMode("pickup")}
              className={`rounded-xl px-3 py-2 ${mode === "pickup" ? "bg-amber-600 text-white" : "border border-neutral-300"}`}
            >
              Recogida
            </button>
            <button
              onClick={() => setMode("delivery")}
              className={`rounded-xl px-3 py-2 ${mode === "delivery" ? "bg-amber-600 text-white" : "border border-neutral-300"}`}
            >
              Entrega
            </button>
          </div>

          {mode === "delivery" && (
            <input
              placeholder="Dirección de entrega"
              className="mt-3 w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500"
            />
          )}

          {mode === "pickup" && (
            <div className="mt-3">
              <input
                value={pickupName}
                onChange={(e) => setPickupName(e.target.value)}
                placeholder="Nombre para recogida"
                className="w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500"
              />
              <p className="mt-2 text-xs text-neutral-500">
                Te <strong>llamaremos por tu nombre</strong> cuando tu pedido esté listo.
              </p>
            </div>
          )}
        </div>

        {/* Items */}
        <div className="max-h-[45vh] overflow-auto divide-y divide-neutral-200">
          {Object.keys(cart).length === 0 && (
            <div className="p-6 text-sm text-neutral-600">Tu pedido está vacío. Añade algo del menú 🍔</div>
          )}
          {Object.entries(cart).map(([id, qty]) => {
            const it = getItem(id);
            return (
              <div key={id} className="p-4 flex items-start gap-3">
                <img src={it.img} alt={it.name} className="h-14 w-14 rounded-lg object-cover" loading="lazy" />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-medium">{it.name}</div>
                      <div className="text-xs text-neutral-500">€{it.price.toFixed(2)}</div>
                    </div>
                    <button className="rounded-lg p-1 hover:bg-neutral-100" onClick={() => removeItem(id)} aria-label={`Eliminar ${it.name}`}>
                      <TrashIcon />
                    </button>
                  </div>
                  <div className="mt-2 inline-flex items-center rounded-lg border border-neutral-300">
                    <button className="p-2 hover:bg-neutral-100" onClick={() => setQty(id, qty - 1)} aria-label="Disminuir">
                      <MinusIcon />
                    </button>
                    <span className="px-3">{qty}</span>
                    <button className="p-2 hover:bg-neutral-100" onClick={() => setQty(id, qty + 1)} aria-label="Aumentar">
                      <PlusIcon />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Totales */}
        <div className="mt-auto border-t border-neutral-200 p-4 space-y-2">
          <div className="flex justify-between text-sm text-neutral-700">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm text-neutral-700">
            <span>Impuestos (10%)</span>
            <span>{formatPrice(tax)}</span>
          </div>
          <div className="flex justify-between text-base font-semibold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <button
            className="mt-3 w-full rounded-xl bg-amber-600 py-3 text-white hover:bg-amber-700 disabled:opacity-50"
            disabled={subtotal === 0}
            onClick={() => alert(`Demo: procesar pago. Nombre recogida: ${mode === "pickup" ? pickupName || "—" : "N/A"}`)}
          >
            Ir a pagar
          </button>
          <p className="text-xs text-neutral-500">* Demo sin pasarela. Integraremos Stripe/TPV en producción.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Iconos inline ---------- */
function CartIcon() { return (<svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM17 18c-1.1 0-1.99.9-1.99 2S15.9 22 17 22s2-.9 2-2-.9-2-2-2z"/><path d="M7.16 14h9.53c.75 0 1.41-.41 1.75-1.03L22 7H6.21l-.94-2H2v2h2l3.6 7.59L6.25 17c-.41.74-.16 1.68.58 2.09.24.14.51.21.77.21H20v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.09L7.16 14z"/></svg>); }
function PlusIcon() { return (<svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M11 11V5h2v6h6v2h-6v6h-2v-6H5v-2z"/></svg>); }
function MinusIcon() { return (<svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13H5v-2h14v2z"/></svg>); }
function CloseIcon() { return (<svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.3 5.71L12 12.01l-6.3-6.3-1.4 1.41 6.29 6.29-6.29 6.3 1.41 1.41 6.3-6.29 6.29 6.29 1.41-1.41-6.29-6.3 6.29-6.29z"/></svg>); }
function TrashIcon() { return (<svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19a2 2 0 002 2h8a2 2 0 002-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>); }
function StarIcon() { return (<svg className="h-4 w-4 text-amber-400" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>); }
function ClockIcon() { return (<svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 11h5v-2h-4V7h-2v6z"/></svg>); }
function MapPinIcon() { return (<svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm0 9.5A2.5 2.5 0 119.5 9 2.5 2.5 0 0112 11.5z"/></svg>); }
function FlameIcon() { return (<svg className="h-5 w-5 text-amber-400" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 5.5c0-1.38-.56-2.63-1.46-3.54C9.87 4.13 9 6.2 9 8c0 2.21 1.79 4 4 4 .55 0 1.08-.11 1.56-.31A4.5 4.5 0 0113.5 5.5z"/><path d="M12 2C7.58 6.64 7 9.76 7 12.5 7 16.09 9.91 19 13.5 19S20 16.09 20 12.5c0-2.3-1.03-4.35-2.69-6.35-.22 3.22-2.76 5.35-5.31 5.35-1.93 0-3.5-1.57-3.5-3.5C8.5 5.41 10.03 3.63 12 2z"/></svg>); }
function BeefIcon() { return (<svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M21 7h-2V5a1 1 0 00-1-1h-3V2h-2v2H7V2H5v2H4a1 1 0 00-1 1v2H1v2h2v6H1v2h2v2a1 1 0 001 1h2v-2h10v2h2a1 1 0 001-1v-2h2v-2h-2V9h2V7zM6 9h12v6H6V9z"/></svg>); }
function BunIcon() { return (<svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 5C7 5 3 7.24 3 10h18c0-2.76-4-5-9-5zM3 14h18v2H3zM5 18h14v2H5z"/></svg>); }
function EyeIcon() { return (<svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 6C7 6 2.73 9.11 1 12c1.73 2.89 6 6 11 6s9.27-3.11 11-6c-1.73-2.89-6-6-11-6zm0 10a4 4 0 114-4 4 4 0 01-4 4z"/></svg>); }
