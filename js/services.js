const services = [

  {
    title: "Company Registration",
    image: "images/hc1.png",
    desc: "Start your private limited, LLP, OPC, or partnership firm with legal compliance and expert CA guidance."
  },

  {
    title: "FSSAI License",
    image: "images/hc2.png",
    desc: "Get your FSSAI Basic, State, or Central license for your food business to ensure safety and trust."
  },

  {
    title: "Trademark Registration",
    image: "images/hc3.jpg",
    desc: "Protect your brand identity, logo, or slogan legally with our complete trademark services."
  },

  {
    title: "MSME / Udyam Registration",
    image: "images/hc4.jpg",
    desc: "Gain government benefits by registering under Micro, Small & Medium Enterprises (MSME) online."
  },

  {
    title: "Trade License",
    image: "images/hc5.jpg",
    desc: "Legally operate your business with state-specific trade license services and compliance support."
  },

  {
    title: "GST Registration",
    image: "images/hc6.png",
    desc: "Quick and seamless GST registration with filing support, returns, and compliance assistance."
  },

  {
    title: "Bar Code Registration",
    image: "images/hc7.jpg",
    desc: "A barcode is a machine-readable code in the form of numbers and parallel lines used to identify a product. The most common format is EAN-13 (used internationally) and UPC (used in the USA)."
  },

  {
    title: "Halal Certification",
    image: "images/hc8.jpeg",
    desc: "is a process that ensures the food, products, or services being offered are permissible under Islamic law (Shariah). It's essential for businesses looking to sell to Muslim consumers, both in India and globally."
  },
  {
    title: "ISO Certification",
    image: "images/hc9.png",
    desc: "is an international standard that confirms your company’s processes, products, or services meet globally recognized quality and efficiency benchmarks. It is issued by the International Organization for Standardization (ISO) via accredited certification bodies."
  },
  {
    title: "Spice Board Registration",
    image: "images/hc10.jpg",
    desc: "Export spices legally and expand your food business internationally with spice board certification."
  },
  {
    title: "Labour license",
    image: "images/hc11.jpeg",
    desc: "Labour license compliance audit in Hyderabad, individuals can formally enter the workforce and be granted numerous legal protections, privileges, and rights."
  },
  {
    title: "Import/ Export Code (IEC)",
    image: "images/hc12.jpg",
    desc: "IEC is the first registration required for the business entities who are dealing in Importing or exporting of goods and services from India."
  },
  {
    title: "Packing License",
    image: "images/hc13.png",
    desc: "Packing license registration, also known as packed commodity registration, is a requirement for businesses that manufacture, import, or sell pre-packaged goods in India. This"
  },
  {
    title: "Drug License",
    image: "images/hc14.jpg",
    desc: "A Drug License is an official permit issued by the Central Drugs Standard Control Organization (CDSCO) or the State Drug Control Authority that allows individuals or entities to legally manufacture, distribute, or sell pharmaceutical products and medicines in India. It is mandatory under the Drugs and Cosmetics Act, 1940 to ensure the safe handling, quality, and regulated distribution of drugs."
  },
  {
    title: "Fire License",
    image: "images/hc15.jpg",
    desc: "A Fire License, also known as a Fire Safety Certificate, is an official document issued by the Fire Department or Municipal Fire Authority that certifies a building or premises has adequate fire prevention and safety measures in place as per the National Building Code and local fire safety regulations."
  },
  {
    title: "Esi Pf Registration",
    image: "images/hc16.png",
    desc: "ESI is managed by the Employees’ State Insurance Corporation (ESIC) under the Ministry of Labour and Employment. It provides medical, sickness, maternity, and disability benefits to employees earning a monthly wage of ₹21,000 or less."
  },
  {
    title: "Passport Apply",
    image: "images/hc17.png",
    desc: "The prescribed passport application duly filled in should be with all prescribed documents and fees. Merely submission of an application, however, does not constitute a claim for issue of a passport. It remains a request/requisition for a passport, which may be rejected due to deficiency in the supporting documents, not following the prescribed procedures or any other reason."
  },
  {
    title: "Home loans",
    image: "images/hc18.jpg",
    desc: "A Home Loan is a secured loan offered by banks and financial institutions to help individuals purchase, construct, or renovate residential properties. It enables borrowers to own a home by paying the property's cost over time through monthly installments (EMIs), rather than making a full payment upfront."
  },
  {
    title: "Personal Loans",
    image: "images/hc19.jpg",
    desc: "A Personal Loan is an unsecured loan offered by banks and financial institutions to help individuals meet their urgent financial needs without requiring any collateral. It can be used for a variety of purposes such as medical expenses, weddings, travel, home renovation, debt consolidation, or any personal requirement."
  },
  {
    title: "General Insurance",
    image: "images/hc20.jpg",
    desc: "All types of insurance policies that provide coverage other than life insurance. It is designed to protect individuals, businesses, and assets from financial losses due to unforeseen events such as accidents, natural disasters, theft, fire, or liability claims."
  },
  {
    title: "Life Insurance",
    image: "images/hc21.png",
    desc: "Life Insurance is a financial product designed to provide financial security to your loved ones in the event of your death. By paying regular premiums to an insurance provider, the policyholder ensures that a designated beneficiary will receive a lump sum payment (death benefit) if the insured person passes away during the term of the policy."
  },
  {
    title: "Google mapping​",
    image: "images/hc22.jpg",
    desc: "Google Maps technology to visualize geographic data, locate places, and navigate routes in real-time. It allows users to interact with detailed maps, satellite imagery, street views, and location-based services. Businesses, developers, and individuals can utilize Google Mapping for a variety of purposes"
  },
  {
    title: "Cctv cameras",
    image: "images/hc23.jpg",
    desc: "CCTV Cameras are meant for round-the-clock, high-quality surveillance to keep you, your loved ones, and your assets safe. Choose Trueview and keep your house, office, or business safe from intruders all the time."
  }

];


// TARGET GRID

const serviceGrid = document.getElementById("serviceGrid");


// GENERATE CARDS

services.forEach((service)=>{

  serviceGrid.innerHTML += `

    <div class="service-card">

      <h3>${service.title}</h3>

      <img src="${service.image}" alt="${service.title}">

      <p>${service.desc}</p>
      <div class="card-buttons">

  <a href="contact.html" class="contact-btn">
    Contact Us
  </a>

  <a
    href="https://wa.me/919299990929"
    target="_blank"
    class="whatsapp-btn"
  >
    WhatsApp Now
  </a>

</div>

    </div>

  `;

});