const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Student = require('./Student'); 

const app = express();
app.use(cors()); 
app.use(express.json());

// Kết nối MongoDB 
mongoose.connect('mongodb://localhost:27017/student_db')
  .then(() => console.log("Đã kết nối MongoDB thành công"))
  .catch(err => console.error("Lỗi kết nối MongoDB:", err));



//API Lấy danh sách học sinh
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//API Thêm học sinh mới (ĐƯA LÊN TRÊN APP.LISTEN)
app.post('/api/students', async (req, res) => {
  try {
    const newStudent = await Student.create(req.body);
    res.status(201).json(newStudent);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

//API Cập nhật học sinh (Sửa thông tin)
app.put('/api/students/:id', async (req, res) => {
  try {
    const updatedStu = await Student.findByIdAndUpdate(
      req.params.id, // Lấy ID từ đường dẫn
      req.body,      // Lấy dữ liệu mới từ người dùng gửi
      { new: true }  // Trả về dữ liệu sau khi đã sửa xong
    );
    res.json(updatedStu);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

//API Xóa học sinh
app.delete('/api/students/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await Student.findByIdAndDelete(id);
    
    if (!deleted) {
      return res.status(404).json({ error: "Không tìm thấy học sinh để xóa" });
    }
    
    res.json({ message: "Đã xóa thành công", id: deleted._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Lệnh khởi động server nằm cuối cùng
const PORT = 5001;
app.listen(PORT, () => console.log(`Server backend đang chạy tại http://localhost:${PORT}`));