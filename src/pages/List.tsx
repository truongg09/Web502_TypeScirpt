import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

type Movie = {
  id: number;
  title: string;
  poster: string;
  duration: number;
  category: string;
}

function ListPage() {
  const [movies, setMovies] = useState<Movie[]>([]);

  const getAllMovies = async ()=>{
    try {
      const {data} = await axios.get("http://localhost:3000/movies");
      console.log(data);
      setMovies(data);
    } catch (error) {
      console.log(error);
    }
  }
  getAllMovies();

  const handleDelete = async (id: number)=>{
    try {
      if(!confirm("Bạn có chắc chắn muốn xóa phim này không?")) return;
      await axios.delete(`http://localhost:3000/movies/${id}`);
      setMovies(movies.filter((movie)=>movie.id !==id));
      toast.success("Xóa thành công!");
    } catch (error) {
      toast.error("Xóa thất bại!")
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
                Title
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Poster
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
               Duration
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
               Category
              </th>
              <th className="px-4 py-2 border border-gray-300">
               Action
              </th>
            </tr>
          </thead>

          <tbody>
            {movies.map((item)=>(
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border border-gray-300">{item.id}</td>
                <td className="px-4 py-2 border border-gray-300 text-left">{item.title}</td>
                <td className="px-4 py-2 border border-gray-300 text-left"><img src={item.poster} alt={item.title}/></td>
                <td className="px-4 py-2 border border-gray-300 text-left">{item.duration}</td>
                <td className="px-4 py-2 border border-gray-300 text-left">{item.category}</td>
                <td className="px-4 py-2 border border-gray-300">
                  <Link to={`/edit/${item.id}`}
                  className="px-3 py-1 bg-blue-500 text-white rounded inline-block">
                    Eidt
                  </Link>
                  <button
                  className="px-3 py-1 ml-1 bg-red-500 text-white rounded inline-block"
                  onClick={()=> handleDelete(item.id)}>
                    DEL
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
