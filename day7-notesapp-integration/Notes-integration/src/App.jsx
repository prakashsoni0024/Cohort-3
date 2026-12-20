import { useState } from "react";

const App = () => {
  const [formValues, setFormValues] = useState({
  title: "",
  description: "",
});

  const handleChange = (e) => {
    setFormValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
   
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formValues)

    setFormValues({
      title:"",
      description:""
    })
  }

  return (
    <div className="h-screen p-5 flex flex-col gap-5">
      <h1 className="text-3xl font-semibold">Notes app</h1>

      <form onSubmit={handleSubmit} className="w-70 flex flex-col border gap-2 border-black p-4 rounded-sm ">
        <input
          onChange={handleChange}
          name="title"
          value={formValues.title}
          type="text"
          className="p-2 outline-none border border-black text-xl rounded-sm"
          placeholder="Title.."
        />
        <input
          onChange={handleChange}
          name="description"
          value={formValues.description}
          type="text"
          className="p-2 outline-none border border-black text-xl rounded-sm"
          placeholder="Description.."
        />
        <button className="border p-2 cursor-pointer bg-amber-200 rounded-sm">
          Add Note
        </button>
      </form>
    </div>
  );
};

export default App;
