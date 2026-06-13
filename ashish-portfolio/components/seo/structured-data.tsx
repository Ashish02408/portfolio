export default function StructuredData() {
  const schema = {
    "@context":
      "https://schema.org",

    "@type": "Person",

    name: "Ashish Ranjan",

    jobTitle:
      "Software Engineer II",

    worksFor: {
      "@type": "Organization",
      name: "UKG",
    },

    email:
      "ashish.ranjan02@ukg.com",

    address: {
      "@type": "PostalAddress",
      addressLocality: "Noida",
      addressCountry: "India",
    },

    alumniOf:
      "DIT University",

    knowsAbout: [
      "Distributed Systems",
      "Kafka",
      "Spring Boot",
      "Platform Engineering",
      "Cloud Infrastructure",
      "Kubernetes",
      "AWS",
      "GCP",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html:
          JSON.stringify(schema),
      }}
    />
  );
}