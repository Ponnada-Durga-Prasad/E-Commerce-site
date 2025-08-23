import React, { useState } from "react";
import sha512 from "crypto-js/sha512";
import { useNavigate } from "react-router-dom";
const PayUCheckout = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    key: "gtKFFx",
    txnid: "txn1234567",
    amount: "100.00",
    productinfo: "Test Product",
    firstname: "Durga",
    email: "durga@example.com",
    phone: "9999999999",
    surl: "http://localhost:3000/success",
    furl: "http://localhost:3000/failure",
    udf1: "",
    udf2: "",
    udf3: "",
    udf4: "",
    udf5: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const clean = (str) => (str ? str.toString().trim() : "");

  const generateHash = (data) => {
    // ✅ Correct sequence
    const hashString = `${clean(data.key)}|${clean(data.txnid)}|${clean(
      data.amount
    )}|${clean(data.productinfo)}|${clean(data.firstname)}|${clean(
      data.email
    )}|${clean(data.udf1)}|${clean(data.udf2)}|${clean(data.udf3)}|${clean(
      data.udf4
    )}|${clean(data.udf5)}||||||eCwWELxi`;

    // console.log("Hash String →", hashString); // 🐞 Debug
    return sha512(hashString).toString();
  };
  function handleSubmit() {
    setTimeout(() => navigate("/"), 2000);
  }

  const hash = generateHash(formData);

  return (
    // <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
    //   <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md">
    //     <h2 className="text-2xl font-bold mb-6 text-center text-indigo-600">
    //       PayU Sandbox Checkout
    //     </h2>

    //     <form
    //       //   action="https://test.payu.in/_payment"
    //       onSubmit={handleSubmit}
    //       //   method="post"
    //       //   className="space-y-4"
    //     >
    //       {Object.keys(formData).map((field) => (
    //         <div key={field} className="flex flex-col">
    //           <label className="text-gray-700 capitalize">{field}</label>
    //           <input
    //             type="text"
    //             name={field}
    //             value={formData[field]}
    //             onChange={handleChange}
    //             className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
    //           />
    //         </div>
    //       ))}

    //       {/* Hidden hash */}
    //       <input type="hidden" name="hash" value={hash} />

    //       <button
    //         type="submit"
    //         className="w-full bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg shadow hover:bg-indigo-700 transition"
    //       >
    //         Pay with PayU
    //       </button>
    //     </form>
    //   </div>
    // </div>
    <div className="flex flex-col justify-center items-center">
      <p className="text-2xl">Working on payment integration</p>
      <p
        className="text-2xl text-orange-400 underline hover:cursor-pointer"
        onClick={() => navigate("/")}
      >
        Click here go back to home
      </p>
    </div>
  );
};

export default PayUCheckout;
