import React, { useState, useEffect } from "react";
import Api from "../../helper/api";
import AuthApi from "../../helper/authApi";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const EditProfile = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<any | null>(null);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    companyName: "",
    gstNo: "",
    profile_type: ""
  });

  // Fetch profile data from API
  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await AuthApi.get(`${Api.profile}`);
      const data = response.data[0];
      setProfile(data);

      setFormData({
        name: data?.name || "",
        email: data?.email || "",
        phone: data?.phone || "",
        address: data?.address || "",
        companyName: data?.company_name || "",
        gstNo: data?.gst_number || "",
        profile_type: data?.profile_type || ""
      });
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // Handle text/select/textarea changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedImages(Array.from(e.target.files));
    }
  };

  // Submit updated profile with images
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("phone", formData.phone);
      formDataToSend.append("address", formData.address);
      formDataToSend.append("company_name", formData.companyName);
      formDataToSend.append("gst_number", formData.gstNo);
      formDataToSend.append("profile_type", formData.profile_type);

      // Append all selected images
      selectedImages.forEach((file) => {
        formDataToSend.append("image_file[]", file);
      });

      await AuthApi.post(`${Api.updateProfile}`, formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      toast.success("Profile updated successfully!");
      navigate(`/constructor-dashboard`);
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-3xl">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Edit Profile
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personal Info */}
          <div>
            <label className="block text-sm font-medium mb-1">Name<span className="text-danger">*</span></label>
            <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full border rounded-lg px-3 py-2 mb-3" />

            <label className="block text-sm font-medium mb-1">Email<span className="text-danger">*</span></label>
            <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full border rounded-lg px-3 py-2 mb-3" />

            <label className="block text-sm font-medium mb-1">Phone<span className="text-danger">*</span></label>
            <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full border rounded-lg px-3 py-2 mb-3" />

            <label className="block text-sm font-medium mb-1">Address<span className="text-danger">*</span></label>
            <textarea name="address" required value={formData.address} onChange={handleChange} rows={3} className="w-full border rounded-lg px-3 py-2" />
          </div>

          {/* Professional Info */}
          <div>
            <label className="block text-sm font-medium mb-1">Company Name<span className="text-danger">*</span></label>
            <input type="text" name="companyName" required value={formData.companyName} onChange={handleChange} className="w-full border rounded-lg px-3 py-2 mb-3" />

            <label className="block text-sm font-medium mb-1">GST No<span className="text-danger">*</span></label>
            <input type="text" name="gstNo" required value={formData.gstNo} onChange={handleChange} className="w-full border rounded-lg px-3 py-2 mb-3" />

            <label className="block text-sm font-medium mb-1">Profile Type<span className="text-danger">*</span></label>
            <select name="profile_type" required value={formData.profile_type} onChange={handleChange} className="w-full border rounded-lg px-3 py-2 mb-3">
              <option value="">Select Profile Type</option>
              <option value="Civil Engineering">Civil Engineering</option>
              <option value="Land Surveying">Land Surveying</option>
              <option value="Structural design">Structural design</option>
              <option value="RCC Construction">RCC Construction</option>
              <option value="Electrical Work">Electrical Work</option>
              <option value="Plumbing Services">Plumbing Services</option>
              <option value="Painting & Finishing">Painting & Finishing</option>
              <option value="Landscaping">Landscaping</option>
              <option value="Architech Consultation">Architech Consultation</option>
              <option value="General Contractors">General Contractors</option>
              <option value="Solar Solutions">Solar Solutions</option>
              <option value="Structural Engineering">Structural Engineering</option>
            </select>

            {/* Multiple Image Upload */}
            <label className="block text-sm font-medium mb-1">Profile Images<span className="text-danger">*</span></label>
            <input type="file" required onChange={handleFileChange} className="w-full border rounded-lg px-3 py-2 mb-3" />
          </div>

          {/* Buttons */}
          <div className="md:col-span-2 flex justify-end space-x-4 mt-4">
            <button type="button" onClick={() => window.history.back()} className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50">
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
