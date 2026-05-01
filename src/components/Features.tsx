export default function Features() {
  const features = [
    "Fast Performance",
    "Modern UI",
    "Responsive Design",
    "Easy Integration",
  ];

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold text-center mb-6">
        Features
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
        {features.map((feature) => (
          <div
            key={feature}
            className="bg-white p-4 rounded shadow text-center"
          >
            {feature}
          </div>
        ))}
      </div>
    </section>
  );
}