// Danh sách giả lập dữ liệu sinh viên từ Server
export const STUDENT_DATA = [
  {
    mssv: "240484",
    name: "Lương Công Hoàng Duy",
    gpa: 3.85,
    major: "Thiết kế Vi mạch & Bán dẫn"
  },
  {
    mssv: "240485",
    name: "Nguyễn Văn A",
    gpa: 3.10,
    major: "Quản trị kinh doanh"
  }
];

// Hàm logic để nhận diện và trả về xếp loại
export const getAwardStatus = (mssv: string) => {
  const student = STUDENT_DATA.find(s => s.mssv === mssv);
  
  if (!student) return null;

  let rankInfo = { rank: "KHÁ", color: "#707EAE", border: "#A3AED0" };
  
  if (student.gpa >= 3.6) {
    rankInfo = { rank: "XUẤT SẮC", color: "#1A5699", border: "#B45309" };
  } else if (student.gpa >= 3.2) {
    rankInfo = { rank: "GIỎI", color: "#1A5699", border: "#B45309" };
  }

  return { ...student, ...rankInfo };
};