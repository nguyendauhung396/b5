import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:8828/patients";

const Patient = () => {
  const [patients, setPatients] = useState([]); 
  const [id, setId] = useState(null);           
  const [name, setName] = useState("");         
  const [email, setEmail] = useState("");       
  const [phone, setPhone] = useState("");        

  // ==========================================
  // HÀM 1: LẤY DANH SÁCH BỆNH NHÂN (GET)
  // ==========================================
  const load = async () => {
    try {
      const res = await axios.get(API);
      // SỬA: Bọc lót lấy dữ liệu an toàn giống file Doctor
      setPatients(res.data.data || res.data);
    } catch (err) { 
      console.error(err); 
    }
  };

  useEffect(() => { load(); }, []);

  // ==========================================
  // HÀM TIỆN ÍCH: RESET XOÁ SẠCH FORM
  // ==========================================
  const resetForm = () => { 
    setId(null);     
    setName("");     
    setEmail("");    
    setPhone("");    
  };

  // ==========================================
  // HÀM 2: THÊM MỚI BỆNH NHÂN (POST)
  // ==========================================
  const addPatient = async () => {
    if (!name.trim() || !email.trim()) return alert("Nhập tên và email!");
    
    try {
      // SỬA: Đổi tên trường (FullName, Email, PhoneNumber) gửi lên đúng chuẩn Backend
      await axios.post(API, { 
        FullName: name, 
        Email: email, 
        PhoneNumber: phone,
        PasswordHash: "123456"  
      });
      alert("Thêm bệnh nhân thành công!");
      load();      
      resetForm(); 
    } catch (err) { 
      alert("Lỗi khi thêm: " + (err.response?.data?.message || err.message)); 
    }
  };

  // ==========================================
  // HÀM 3: ĐẨY DỮ LIỆU TỪ BẢNG LÊN FORM ĐỂ SỬA
  // ==========================================
  const editPatient = (p) => {
    setId(p.PatientID);        
    setName(p.FullName);    
    setEmail(p.Email || "");      
    setPhone(p.PhoneNumber || "");
  };

  // ==========================================
  // HÀM 4: CẬP NHẬT DỮ LIỆU ĐÃ SỬA (PUT)
  // ==========================================
  const updatePatient = async () => {
    if (!name.trim() || !email.trim()) return alert("Không được để trống Tên và Email!");
    try {
      // SỬA: Đổi tên trường gửi lên đúng chuẩn Backend giống hàm POST
      await axios.put(`${API}/${id}`, { 
        FullName: name, 
        Email: email, 
        PhoneNumber: phone 
      });
      alert("Cập nhật thành công!");
      load();      
      resetForm(); 
    } catch (err) { 
      alert("Lỗi cập nhật: " + (err.response?.data?.message || err.message)); 
    }
  };

  // ==========================================
  // HÀM 5: XÓA BỆNH NHÂN KHỎI HỆ THỐNG (DELETE)
  // ==========================================
  const deletePatient = async (PatientID) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa bệnh nhân này không?")) {
      try {
        await axios.delete(`${API}/${PatientI}`);
        alert("Xóa thành công!");
        load(); 
        if (id === userId) resetForm(); // Nếu đang sửa đúng dòng bị xóa thì clear form
      } catch (err) { 
        alert("Lỗi khi xóa!"); 
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">Quản lý Bệnh nhân</h1>
        
        {/* --- KHỐI 1: FORM NHẬP LIỆU --- */}
        <div className="bg-white p-6 rounded-xl shadow mb-6">
          <h2 className="text-lg font-semibold mb-3 text-gray-700">
            {id ? `Chỉnh sửa Bệnh nhân (ID: ${id})` : "Thêm bệnh nhân mới"}
          </h2>
          <div className="grid grid-cols-3 gap-4">
            <input type="text" placeholder="Họ và tên" value={name} onChange={e => setName(e.target.value)} className="border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none" />
            <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none" />
            <input type="tel" placeholder="Số điện thoại" value={phone} onChange={e => setPhone(e.target.value)} className="border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          
          <div className="mt-4 space-x-2">
            {id ? (
              <>
                <button onClick={updatePatient} className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded font-medium transition">Cập nhật</button>
                {/* SỬA: Thêm nút Hủy sửa để nâng cao trải nghiệm UI/UX */}
                <button onClick={resetForm} className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded font-medium transition">Hủy sửa</button>
              </>
            ) : (
              <button onClick={addPatient} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-medium transition">Thêm bệnh nhân</button>
            )}
          </div>
        </div>

        {/* --- KHỐI 2: BẢNG HIỂN THỊ DANH SÁCH BỆNH NHÂN --- */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Họ và tên</th>
                <th className="p-3">Email</th>
                <th className="p-3">SĐT</th>
                <th className="p-3 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {patients.length === 0 ? (
                <tr>
                  <td colSpan="5" className="p-4 text-center text-gray-500">Chưa có dữ liệu bệnh nhân.</td>
                </tr>
              ) : (
                patients.map(p => (
                  <tr key={p.UserID} className="border-b hover:bg-gray-50">
                    <td className="p-3">{p.UserID}</td>
                    <td className="p-3 font-medium text-gray-800">{p.FullName}</td>
                    <td className="p-3">{p.Email || "N/A"}</td>
                    <td className="p-3">{p.PhoneNumber || "N/A"}</td>
                    <td className="p-3 text-center space-x-2">
                      <button onClick={() => editPatient(p)} className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm transition">Sửa</button>
                      <button onClick={() => deletePatient(p.PatientID)} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition">Xóa</button>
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

export default Patient;