import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

type Course = {
  id: number;
  title: string;
  price: number;
  category: string;
  year: number;
}

function ListPage() {
  const [course, setCourse] = useState<Course[]>([]);

  const getAllCourse = async ()=>{
    try {
      const {data} = await axios.get('http://localhost:3000/course');
      console.log(data);
      setCourse(data);
    } catch (error) {
      console.log(error);
    }
  }
  getAllCourse();

  const handleDelete = async (id:number)=>{
    try {
      if(!confirm("Bạn có chắc chắn muốn xóa khóa học này không?")) return;
      await axios.delete(`http://localhost:3000/course/${id}`);
      setCourse(course.filter((course)=>course.id !==id));
      toast.success("Xóa thành công!");
    } catch (error) {
      toast.error("Xóa thất bại!");
    }
  }
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Danh sách</h1>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border border-gray-300">ID</th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Tên khóa học
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Giá
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Danh mục
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Năm
              </th>
              <th className="px-4 py-2 border border-gray-300">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {course.map((item)=>(
              <tr key={item.id} className="hover:bg-gray-50">
              <td className="px-4 py-2 border border-gray-300">{item.id}</td>
              <td className="px-4 py-2 border border-gray-300 text-left">{item.title}</td>
              <td className="px-4 py-2 border border-gray-300 text-left">{item.price}</td>
              <td className="px-4 py-2 border border-gray-300 text-left">{item.category}</td>
              <td className="px-4 py-2 border border-gray-300 text-left">{item.year}</td>
              <td className="px-4 py-2 border border-gray-300">
                <Link to={`/edit/${item.id}`}
                className="px-3 py-1 bg-blue-500 text-white rounded inline-block">
                  Sửa
                </Link>
                <button
                onClick={()=>handleDelete(item.id)}
                className="px-3 py-1 ml-1 bg-red-500 text-white rounded inline-block">
                  Xóa
                </button>
              </td>
            </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ListPage;
