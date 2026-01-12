const serviceContainer = document.getElementById("services");

const services = [
  {
    title: "SEO Service",
    description:
      "Improve Google rankings and gain consistent, long-term traffic.",
    image: "assets/seo.png",
    alt: "SEO Service Icon",
  },
  {
    title: "Web Design",
    description: "Create websites that convert visitors into customers.",
    image: "assets/web.png",
    alt: "Web Design Icon",
  },
  {
    title: "Facebook Ads",
    description:
      "Connect with your target audience on their preferred platforms.",
    image: "assets/fb.png",
    alt: "Facebook Ads Icon",
  },
  {
    title: "Google Ads",
    description: "Reach customers actively searching for your services.",
    image: "assets/google.png",
    alt: "Google Ads Icon",
  },
  {
    title: "Content Writing",
    description:
      "Build trust and improve Google rankings with compelling content.",
    image: "assets/content.png",
    alt: "Content Writing Icon",
  },
  {
    title: "Branding",
    description: "Differentiate your business and build customer loyalty.",
    image: "assets/brand.png",
    alt: "Branding Icon",
  },
  {
    title: "UI/UX Design",
    description: "Design user experiences that increase conversions.",
    image: "assets/ui.png",
    alt: "UI/UX Design Icon",
  },
  {
    title: "Graphic Design",
    description:
      "Develop professional visuals to enhance trust and credibility.",
    image: "assets/graphics.png",
    alt: "Graphic Design Icon",
  },
];

services.forEach((service) => {
  const serviceDiv = document.createElement("div");
  serviceDiv.className =
    "border rounded-2xl border-[#E8EAED] p-5 hover:bg-[#F0F7FF] hover:border-[#177DEA] transition-all duration-200";
  serviceDiv.innerHTML = `
    <img src="${service.image}" alt="${service.alt}" class="w-14 h-14" />
            <h1 class="text-2xl font-semibold pt-5 pb-2">${service.title}</h1>
            <p class="text-[#65758B]">
              ${service.description}
            </p>
    `;

  serviceContainer.appendChild(serviceDiv);
});
