export default function Modal({ isvisible, errorMessage }) {
  return (
    <>
      {isvisible && (
        <div className="fixed inset-0 bg-black/80 flex justify-center items-center">
          <div className="bg-white text-center w-[800px] p-3">
            <h1
              className={`ext-green-700 text-2xl font-bold ${
                errorMessage ? "text-red-500" : "text-green-500"
              }`}
            >
              {errorMessage != null
                ? errorMessage
                : "The Form Has Been Submited Successfully"}
            </h1>
          </div>
        </div>
      )}
    </>
  );
}
