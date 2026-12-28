import React, { useState } from "react";
import { createUser } from "../api/userApi";
import { toast } from "react-toastify";

const initialFormState = {
  name: "",
  age: "",
  email: "",
  phone: "",
  gender: "",
  hobbies: [],
  address: "",
};
const User = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleHobbies = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      setFormData({
        ...formData,
        hobbies: [...formData.hobbies, value],
      });
    } else {
      setFormData({
        ...formData,
        hobbies: formData.hobbies.filter((item) => item !== value),
      });
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (formData.age === "" || Number(formData.age) < 0) {
      newErrors.age = "Valid age is required";
    }
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.gender) newErrors.gender = "Gender is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      const payload = {
        ...formData,
        name: formData.name.trim(),
        age: Number(formData.age),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
      };

      const res = await createUser(payload);
      toast.success(res.data.message || "User added successfully");
      setFormData(initialFormState);
      setErrors({});
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Failed to add user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-1/2 bg-blue-100 p-10">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <h2 className="flex text-xl text-blue-600">Add User</h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="">Name</label>
            <input
              name="name"
              value={formData.name}
              placeholder="Name"
              onChange={handleChange}
              className="rounded-md border border-blue-400 px-3 py-2"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="flex">Age</label>
            <input
              name="age"
              value={formData.age}
              placeholder="Age"
              onChange={handleChange}
              className="rounded-md border border-blue-400 px-3 py-2"
            />
          </div>

          <div>
            <label className="flex">Email</label>
            <input
              name="email"
              value={formData.email}
              placeholder="Email"
              onChange={handleChange}
              className="rounded-md border border-blue-400 px-3 py-2"
            />
          </div>

          <div>
            <label className="flex">Phone Number</label>
            <input
              name="phone"
              value={formData.phone}
              placeholder="Phone Number"
              onChange={handleChange}
              className="rounded-md border border-blue-400 px-3 py-2"
            />
          </div>

          <div className="col-span-2 flex items-center gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="gender"
                value="male"
                checked={formData.gender === "male"}
                onChange={handleChange}
              />
              Male
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="gender"
                value="female"
                checked={formData.gender === "female"}
                onChange={handleChange}
              />
              Female
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="gender"
                value="other"
                checked={formData.gender === "other"}
                onChange={handleChange}
              />
              Other
            </label>
          </div>

          <div className="col-span-2 flex flex-col gap-2">
            <label className="flex">Hobbies</label>

            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="reading"
                  value="reading"
                  checked={formData.hobbies.includes("reading")}
                  onChange={handleHobbies}
                />
                Reading
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="gaming"
                  value="gaming"
                  checked={formData.hobbies.includes("gaming")}
                  onChange={handleHobbies}
                />
                Gaming
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="sports"
                  value="sports"
                  checked={formData.hobbies.includes("sports")}
                  onChange={handleHobbies}
                />
                Sports
              </label>
            </div>
          </div>

          <div className="col-span-2 flex flex-col gap-2">
            <label className="flex">Address</label>

            <textarea
              value={formData.address}
              name="address"
              placeholder="Address"
              onChange={handleChange}
              className="rounded-md border border-blue-200 px-3 py-2"
            ></textarea>
          </div>
        </div>
        <button type="submit" className="rounded-md bg-blue-600 px-3 py-2">
          Submit
        </button>
      </form>
    </div>
  );
};

export default User;
