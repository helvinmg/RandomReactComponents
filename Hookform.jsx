import { useForm } from "react-hook-form";

function Hookform() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
     <label>firstName</label>
      <input
        {...register("firstName", { required: "First name is required", maxLength: 20 })}
      />
      {errors.firstName && <p>{errors.firstName.message}</p>}
        <br></br>
        <label>LastName</label>
      <input
        {...register("lastName", { pattern: { value: /^[A-Za-z]+$/i, message: "Invalid characters" } })}
      />
      {errors.lastName && <p>{errors.lastName.message}</p>}
      <br></br>
        <label>Age</label>
      <input
        type="number"
        {...register("age", { min: { value: 18, message: "Minimum age is 18" }, max: { value: 99, message: "Maximum age is 99" } })}
      />
      {errors.age && <p>{errors.age.message}</p>}

      <input type="submit" />
    </form>
  );
}

export default Hookform;

