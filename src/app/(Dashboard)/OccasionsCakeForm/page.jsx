
// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import OccasionCakeFormComponent from "../../components/Dashboard/OccasionCakesForm/OccasionCakeFormComponent";
// import LiveOccasionCardPreview from "../../components/Dashboard/OccasionCakesForm/LiveOccasionCardPreview";

// const occasions = [
//   "Birthday",
//   "Anniversary",
//   "Wedding",
//   "Baby Shower",
//   "Graduation",
//   "Corporate",
// ];

// const weights = [
//   "1.0 lbs",
//   "1.5 lbs",
//   "2.0 lbs",
//   "3.0 lbs",
//   "4.0 lbs",
//   "5.0 lbs",
//   "6.0 lbs",
// ];

// const freeCakeOptions = [
//   {
//     label: "Free Bento Cake (0.5 lb)",
//     value: "Free Bento Cake (0.5 lb)",
//     minPrice: 2000,
//     code: "FREEBENTO",
//   },
//   {
//     label: "Free 4-Cupcake Tasting Box",
//     value: "Free 4-Cupcake Tasting Box",
//     minPrice: 2500,
//     code: "PARTYBOX4",
//   },
//   {
//     label: "Free Mini Chocolate Cake (0.5 lb)",
//     value: "Free Mini Chocolate Cake (0.5 lb)",
//     minPrice: 1800,
//     code: "MINICHOCO",
//   },
//   {
//     label: "Free Celebration Cupcake Duo",
//     value: "Free Celebration Cupcake Duo",
//     minPrice: 1500,
//     code: "SWEETDUO",
//   },
// ];

// const initialFormState = {
//   name: "",
//   occasion: "Birthday",
//   price: "",
//   weight: "2.0 lbs",
//   freePerk: "Free Sparkler Candle + Custom Name Topper",
//   image: "",
//   description: "",
//   includeFreeCake: true,
//   freeCakeType: freeCakeOptions[0].value,
//   minOrderAmount: "2000",
//   promoCode: "FREEBENTO",
//   freeDelivery: true,
// };

// const OccasionsCakeForm = () => {
//   const [formData, setFormData] = useState(initialFormState);
//   const [submitted, setSubmitted] = useState(false);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     if (name === "freeCakeType") {
//       const matchedOption = freeCakeOptions.find((opt) => opt.value === value);
//       setFormData((prev) => ({
//         ...prev,
//         freeCakeType: value,
//         minOrderAmount: matchedOption
//           ? String(matchedOption.minPrice)
//           : prev.minOrderAmount,
//         promoCode: matchedOption ? matchedOption.code : prev.promoCode,
//       }));
//       return;
//     }

//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setSubmitted(false);
//     setError("");

//     const payload = {
//       name: formData.name.trim(),
//       occasion: formData.occasion,
//       price: Number(formData.price),
//       weight: formData.weight,
//       freePerk: formData.freePerk.trim(),
//       image: formData.image.trim(),
//       description: formData.description.trim(),
//       freeCakeOffer: formData.includeFreeCake
//         ? {
//             enabled: true,
//             freeCake: formData.freeCakeType,
//             minOrderAmount: Number(formData.minOrderAmount) || 0,
//             promoCode: formData.promoCode.trim().toUpperCase() || null,
//             freeDelivery: Boolean(formData.freeDelivery),
//           }
//         : {
//             enabled: false,
//             freeCake: "",
//             minOrderAmount: 0,
//             promoCode: null,
//             freeDelivery: false,
//           },
//     };

//     try {
//       const apiURL = process.env.NEXT_PUBLIC_API_URL;
//       const res = await fetch(`${apiURL}/api/occasioncakes`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.message || "Failed to save occasion cake.");
//       }

//       setSubmitted(true);
//     } catch (err) {
//       setError(err.message || "Something went wrong while saving.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleReset = () => {
//     setFormData(initialFormState);
//     setSubmitted(false);
//     setError("");
//   };

//   return (
//     <div className="space-y-6">
//       {/* Page Header */}
//       <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div>
//           <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
//             Occasions & Freebies
//           </span>
//           <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
//             Add <span className="text-pink-600">Occasion Cake</span> & Free Offer
//           </h1>
//           <p className="text-sm text-gray-500 mt-1">
//             Create celebration cakes and attach a complimentary free cake or bonus box offer.
//           </p>
//         </div>

//         <Link
//           href="/OccasionsCake"
//           className="self-start sm:self-center px-5 py-2.5 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
//         >
//           ← View Occasion Cakes
//         </Link>
//       </div>

//       {/* Error Banner */}
//       {error && (
//         <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 flex items-center justify-between text-sm">
//           <div className="flex items-center gap-2 font-medium">
//             <span>⚠️</span>
//             <span>{error}</span>
//           </div>
//           <button
//             type="button"
//             onClick={() => setError("")}
//             className="text-xs font-bold underline"
//           >
//             Dismiss
//           </button>
//         </div>
//       )}

//       {/* Success Banner */}
//       {submitted && (
//         <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between text-sm">
//           <div className="flex items-center gap-2 font-medium">
//             <span>🎁</span>
//             <span>
//               <strong>{formData.name || "Occasion Cake"}</strong> saved
//               {formData.includeFreeCake ? ` with ${formData.freeCakeType}` : ""}!
//             </span>
//           </div>
//           <button
//             type="button"
//             onClick={handleReset}
//             className="text-xs font-bold text-emerald-700 underline hover:text-emerald-900"
//           >
//             Add Another
//           </button>
//         </div>
//       )}

//       {/* Main Content Split: Form (Left 2/3) + Live Card Preview (Right 1/3) */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         <OccasionCakeFormComponent
//           formData={formData}
//           loading={loading}
//           occasions={occasions}
//           weights={weights}
//           freeCakeOptions={freeCakeOptions}
//           onChange={handleChange}
//           onSubmit={handleSubmit}
//           onReset={handleReset}
//         />

//         <LiveOccasionCardPreview formData={formData} />
//       </div>
//     </div>
//   );
// };

// export default OccasionsCakeForm;

"use client";

import React, { useState } from "react";
import Link from "next/link";
import OccasionCakeFormComponent from "../../components/Dashboard/OccasionCakesForm/OccasionCakeFormComponent";
import LiveOccasionCardPreview from "../../components/Dashboard/OccasionCakesForm/LiveOccasionCardPreview";

const occasions = [
  "Birthday",
  "Anniversary",
  "Wedding",
  "Baby Shower",
  "Graduation",
  "Corporate",
];

const weights = [
  "1.0 lbs",
  "1.5 lbs",
  "2.0 lbs",
  "3.0 lbs",
  "4.0 lbs",
  "5.0 lbs",
  "6.0 lbs",
];

const freeCakeOptions = [
  {
    label: "Free Bento Cake (0.5 lb)",
    value: "Free Bento Cake (0.5 lb)",
    minPrice: 2000,
    code: "FREEBENTO",
  },
  {
    label: "Free 4-Cupcake Tasting Box",
    value: "Free 4-Cupcake Tasting Box",
    minPrice: 2500,
    code: "PARTYBOX4",
  },
  {
    label: "Free Mini Chocolate Cake (0.5 lb)",
    value: "Free Mini Chocolate Cake (0.5 lb)",
    minPrice: 1800,
    code: "MINICHOCO",
  },
  {
    label: "Free Celebration Cupcake Duo",
    value: "Free Celebration Cupcake Duo",
    minPrice: 1500,
    code: "SWEETDUO",
  },
];

const initialFormState = {
  name: "",
  occasion: "Birthday",
  price: "",
  weight: "2.0 lbs",
  freePerk: "Free Sparkler Candle + Custom Name Topper",
  image: "",
  description: "",
  includeFreeCake: true,
  freeCakeType: freeCakeOptions[0].value,
  minOrderAmount: "2000",
  promoCode: "FREEBENTO",
  freeDelivery: true,
  status: "pending",
};

const OccasionsCakeForm = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "freeCakeType") {
      const matchedOption = freeCakeOptions.find((opt) => opt.value === value);
      setFormData((prev) => ({
        ...prev,
        freeCakeType: value,
        minOrderAmount: matchedOption
          ? String(matchedOption.minPrice)
          : prev.minOrderAmount,
        promoCode: matchedOption ? matchedOption.code : prev.promoCode,
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(false);
    setError("");

    const payload = {
      name: formData.name.trim(),
      occasion: formData.occasion,
      price: Number(formData.price),
      weight: formData.weight,
      freePerk: formData.freePerk.trim(),
      image: formData.image.trim(),
      altText: formData.name.trim(),
      description: formData.description.trim(),
      enabled: Boolean(formData.includeFreeCake),
      freeCake: formData.includeFreeCake ? formData.freeCakeType : "",
      minOrderAmount: formData.includeFreeCake
        ? Number(formData.minOrderAmount) || 0
        : 0,
      promoCode:
        formData.includeFreeCake && formData.promoCode.trim()
          ? formData.promoCode.trim().toUpperCase()
          : null,
      freeDelivery: formData.includeFreeCake
        ? Boolean(formData.freeDelivery)
        : false,
      status: "pending",
    };

    try {
      const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const res = await fetch(`${apiURL}/api/occasioncakes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to save occasion cake.");
      }

      setSubmitted(true);
    } catch (err) {
      setError(err.message || "Something went wrong while saving.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setSubmitted(false);
    setError("");
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-3xl border border-pink-100 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 bg-pink-50 rounded-full">
            Occasions & Freebies
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
            Add <span className="text-pink-600">Occasion Cake</span> & Free Offer
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            New occasion cakes are saved as <strong>Pending</strong> until published from the management page.
          </p>
        </div>

        <Link
          href="/OccasionsCake"
          className="self-start sm:self-center px-5 py-2.5 text-xs font-semibold text-pink-600 border border-pink-200 rounded-full hover:bg-pink-50 transition"
        >
          ← View Occasion Cakes
        </Link>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 font-medium">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={() => setError("")}
            className="text-xs font-bold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Success Banner */}
      {submitted && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 font-medium">
            <span>✅</span>
            <span>
              <strong>{formData.name || "Occasion Cake"}</strong> has been saved as{" "}
              <strong>Pending</strong>
              {formData.includeFreeCake ? ` with ${formData.freeCakeType}` : ""}!
            </span>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-bold text-emerald-700 underline hover:text-emerald-900"
          >
            Add Another
          </button>
        </div>
      )}

      {/* Main Content Split: Form (Left 2/3) + Live Card Preview (Right 1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <OccasionCakeFormComponent
          formData={formData}
          loading={loading}
          occasions={occasions}
          weights={weights}
          freeCakeOptions={freeCakeOptions}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />

        <LiveOccasionCardPreview formData={formData} />
      </div>
    </div>
  );
};

export default OccasionsCakeForm;



