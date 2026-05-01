import Image from "next/image";

export default function Preview() {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold text-center mb-6">
        Product Preview
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <Image
          src="/product1.jpg"
          alt="Product 1"
          width={500}
          height={300}
          className="rounded"
        />

        <Image
          src="/product2.jpg"
          alt="Product 2"
          width={500}
          height={300}
          className="rounded"
        />
      </div>
    </section>
  );
}