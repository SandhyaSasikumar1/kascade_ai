import landingBg from "../assets/landing-bg.png";

export default function LandingPage() {
  return (
    <main
      className="min-h-screen bg-cover bg-center bg-no-repeat text-white"
      style={{ backgroundImage: `url(${landingBg})` }}
    >
	<div className="px-12  py-6 text-3xl font-semibold">
		Kascade
	</div>

      <section className="flex min-h-[calc(100vh-88px)] items-center justify-center px-6 text-center">
        <div className="max-w-4xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
				AI Powered Product Launches
          </p>

          <h1 className="text-5xl font-semibold leading-tight tracking-tight">
            Launch Without
            <br />
            the Chaos.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Kascade helps teams manage high-demand product launches
            with intelligent queues, real-time inventory, and seamless
            customer experiences.
          </p>

          <div className="mt-8 flex justify-center gap-4">
			<button className="rounded-lg bg-white px-6 py-3 font-semibold text-black">
				Sign in
			</button>

            <button className="rounded-lg bg-white px-6 py-3 font-semibold text-black">
              	Get started
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}