import { useState } from "react";
import Modal from "./Modal";
import input from "daisyui/components/input";

export default function LoanForm() {
  const [errorMessage, setErrorMessage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loanInputs, setLoanInputs] = useState({
    name: "",
    phone: "",
    age: "",
    isEmployee: false,
    salaryRange: "",
  });

  const btnISDisabled =
    loanInputs.name == "" || loanInputs.phone == "" || loanInputs.age == "";

  const handleFormSubmit = (event) => {
    event.preventDefault();
    setErrorMessage(null);
    if (loanInputs.age < 10 || loanInputs.age > 100) {
      setErrorMessage("Invalid Age");
    } else if (loanInputs.phone.length < 5 || loanInputs.phone.length > 13) {
      setErrorMessage("Invalid Phone");
    }
    setShowModal(true);
  };

  const closeModal = () => {
    if (showModal) setShowModal(false);
  };

  return (
    <div
      className="h-dvh w-full flex justify-center items-center"
      onClick={closeModal}
    >
      <form className="w-[600px] p-5 bg-blue-800 rounded-2xl shadow">
        <h1 className="text-center text-2xl font-medium uppercase">
          Requesting a loan
        </h1>
        <hr className="my-4" />
        <div className="flex flex-col mb-3">
          <label className="mb-2">Name:</label>
          <input
            value={loanInputs.name}
            onChange={(event) => {
              setLoanInputs({ ...loanInputs, name: event.target.value });
            }}
            type="text"
            className="input w-full border-none bg-white text-black"
          />
        </div>
        <div className="flex flex-col mb-3">
          <label className="mb-2">Phone Number:</label>
          <input
            value={loanInputs.phone}
            onChange={(event) => {
              setLoanInputs({ ...loanInputs, phone: event.target.value });
            }}
            type="number"
            className="input w-full border-none bg-white text-black"
          />
        </div>
        <div className="flex flex-col mb-6">
          <label className="mb-2">Age:</label>
          <input
            value={loanInputs.age}
            onChange={(event) => {
              setLoanInputs({ ...loanInputs, age: event.target.value });
            }}
            type="number"
            className="input w-full border-none bg-white text-black"
          />
        </div>
        <div className="flex gap-4 mb-3">
          <label className="mb-2">Are you an employee?</label>
          <input
            checked={loanInputs.isEmployee}
            onChange={(event) => {
              setLoanInputs({
                ...loanInputs,
                isEmployee: event.target.checked,
              });
            }}
            type="checkbox"
            className="checkbox bg-white text-blue-600"
          />
        </div>
        <div className="flex flex-col mb-4">
          <label className="mb-2">Salary:</label>
          <select
            value={loanInputs.salaryRange}
            onChange={(event) => {
              setLoanInputs({ ...loanInputs, salaryRange: event.target.value });
            }}
            className="select w-full border-none bg-white text-black"
          >
            <option>less than 500$</option>
            <option>between 500$ and 2000$</option>
            <option>above 2000$</option>
          </select>
        </div>
        <div className="text-center">
          <button
            onClick={handleFormSubmit}
            disabled={btnISDisabled}
            className={`btn  border-none ${
              btnISDisabled ? "bg-gray-500" : "bg-pink-700"
            }`}
          >
            Submit
          </button>
        </div>
      </form>
      <Modal isvisible={showModal} errorMessage={errorMessage} />
    </div>
  );
}
