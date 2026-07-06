import Container from "../ui/Container";

const companies = [
  "Secure Infrastructure",
  "Institutional Security",
  "Global Payments",
  "Enterprise Cloud",
  "Compliance Ready",
];

export default function TrustedBy() {
  return (
    <section className="border-y border-white/10 bg-white/[0.02] py-12">
      <Container>
        <p className="text-center text-sm uppercase tracking-[0.3em] text-gray-400">
          Built with technologies trusted across modern finance
        </p>

        <div className="mt-10 grid grid-cols-2 gap-6 text-center md:grid-cols-5">
          {companies.map((company) => (
            <div
              key={company}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm font-semibold text-gray-300 transition hover:border-blue-500/40 hover:text-white"
            >
              {company}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
