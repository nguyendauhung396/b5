import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:8828/doctors";

const Doctor = () => {
  const [doctors, setDoctors] = useState([]);
  
  // 5 TRƯỜNG DỮ LIỆU CHÍNH ĐỂ THÊM, XÓA, SỬA
  const [id, setId] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState(""); 
  const [specialty, setSpecialty] = useState("");
  const [phone, setPhone] = useState("");
  
  // Mật khẩu (Chỉ bắt buộc khi THÊM, còn khi SỬA thì để trống nếu không muốn đổi)
  const [password, setPassword] = useState(""); 
  const [keyword, setKeyword] = useState("")

  // 1. XEM (GET ALL DOCTORS)
  const load = async () => {
    try {
      const res = await axios.get(API);
      setDoctors(res.data.data || res.data);
    } catch (error) {
      console.error("Lỗi khi tải danh sách bác sĩ:", error);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // RESET FORM
  const resetForm = () => {
    setId(null);
    setName("");
    setEmail("");
    setSpecialty("");
    setPhone("");
    setPassword("");
  };

  const searchDoctor = async () => {
  try {

    const res = await axios.get(`${API}/search`, {
      params: {
        keyword: keyword
      }
    });

    console.log(res.data);

    setDoctors(res.data.data);

  } catch (err) {

    console.log(err);

  }
};

  // 2. THÊM BÁC SĨ (ADD)
  const addDoctor = async () => {
    if (!name || !email || !password) {
      alert("Vui lòng điền đầy đủ Tên, Email và Mật khẩu khi tạo tài khoản mới!");
      return;
    }
    try {
      await axios.post(API, {
        FullName: name,
        Email: email,
        PasswordHash: password, // Gửi mật khẩu lên để tạo mới
        PhoneNumber: phone,
        Specialty: specialty,
      });
      alert("Thêm bác sĩ thành công!");
      load();
      resetForm();
    } catch (error) {
      alert("Lỗi khi thêm: " + (error.response?.data?.message || error.message));
    }
  };

  // 3. ĐỔ DỮ LIỆU LÊN FORM ĐỂ CHUẨN BỊ SỬA
  const editDoctor = (doctor) => {
    setId(doctor.DoctorID);       // 1. Lưu ID vào state để biết đang sửa tài khoản nào
    setName(doctor.FullName);     // 2. Đổ Tên lên input
    setEmail(doctor.Email || ""); // 3. Đổ Email lên input
    setSpecialty(doctor.Specialty || ""); // 4. Đổ Chuyên khoa lên input
    setPhone(doctor.PhoneNumber || "");   // 5. Đổ SĐT lên input
    setPassword(""); // Luôn để trống ô mật khẩu vì lý do bảo mật (không lấy từ DB về)
  };

  // 4. CẬP NHẬT (UPDATE)
  const updateDoctor = async () => {
    if (!name || !email) {
      alert("Không được để trống Tên và Email!");
      return;
    }
    try {
      // Tạo một object chứa các thông tin thay đổi của 5 trường dữ liệu
      const updateData = {
        FullName: name,
        Email: email,
        Specialty: specialty,
        PhoneNumber: phone,
      };
      
      // Nếu ô mật khẩu có chữ (người dùng muốn ĐỔI mật khẩu), mới bỏ vào object gửi đi
      if (password.trim() !== "") {
        updateData.PasswordHash = password;
      }

      await axios.put(`${API}/${id}`, updateData);
      alert("Cập nhật thông tin bác sĩ thành công!");
      load();
      resetForm(); // Quay về trạng thái Thêm mới
    } catch (error) {
      alert("Lỗi khi cập nhật: " + (error.response?.data?.message || error.message));
    }
  };

  // 5. XÓA (DELETE)
  const deleteDoctor = async (doctorId) => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa bác sĩ có ID: ${doctorId}?`)) {
      try {
        await axios.delete(`${API}/${doctorId}`);
        alert("Đã xóa thành công!");
        load();
        if (id === doctorId) resetForm(); // Nếu đang sửa đúng dòng bị xóa thì clear form
      } catch (error) {
        alert("Lỗi khi xóa: " + (error.response?.data?.message || error.message));
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">Quản lý Bác sĩ</h1>

        {/* GIAO DIỆN FORM NHẬP / SỬA */}
        <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">
            {id ? `Đang chỉnh sửa Bác sĩ (ID: ${id})` : "Thêm bác sĩ mới"}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Tên bác sĩ"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <input
              type="password"
              placeholder={id ? "Nhập mật khẩu MỚI nếu muốn đổi" : "Mật khẩu"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <input
              type="text"
              placeholder="Chuyên khoa"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <input
              type="tel"
              placeholder="Số điện thoại"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <input
              type="text"
              placeholder="Tìm kiếm"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div className="mt-5 space-x-3">
            <button onClick={searchDoctor} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition">
                tìm kiếm 
              </button>
            {id ? (
              <>
                <button onClick={updateDoctor} className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg font-medium transition">
                  Lưu thay đổi
                </button>
                <button onClick={resetForm} className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-2 rounded-lg font-medium transition">
                  Hủy bỏ (Quay lại Thêm mới)
                </button>
              </>
            ) : (
              <button onClick={addDoctor} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition">
                Thêm bác sĩ
              </button>
              
            )}
          </div>
        </div>

        {/* GIAO DIỆN BẢNG DANH SÁCH BÁC SĨ */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-4 text-left">ID</th>
                <th className="p-4 text-left">Tên bác sĩ</th>
                <th className="p-4 text-left">Chuyên khoa</th>
                <th className="p-4 text-left">Số điện thoại</th>
                <th className="p-4 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {doctors.length === 0 ? (
                <tr>
                  <td colSpan="5" className="p-4 text-center text-gray-500">Chưa có dữ liệu bác sĩ.</td>
                </tr>
              ) : (
                doctors.map((doctor) => (
                  <tr key={doctor.DoctorID} className="border-b hover:bg-gray-50">
                    <td className="p-4">{doctor.DoctorID}</td>
                    <td className="p-4 font-medium text-gray-800">{doctor.FullName}</td>
                    <td className="p-4">{doctor.Specialty || "Chưa cập nhật"}</td>
                    <td className="p-4">{doctor.PhoneNumber || "N/A"}</td>
                    <td className="p-4 text-center space-x-2">
                      <button onClick={() => editDoctor(doctor)} className="bg-green-500 hover:bg-green-600 text-white px-4 py-1.5 rounded-lg text-sm transition">
                        Sửa
                      </button>
                      <button onClick={() => deleteDoctor(doctor.DoctorID)} className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-lg text-sm transition">
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Doctor;